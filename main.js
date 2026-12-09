const electron = require( "electron" );
const path = require('path');
const { shell, app, Tray, Menu, BrowserWindow, globalShortcut } = electron;
const HOMEPAGE = "https://play.pocketcasts.com/podcasts"
const fs = require('fs');

let iconPath = path.join(__dirname, 'tray-icon.png');
let mainWindow;
let appIcon = null;
let isQuitting = false;

class Store {
  constructor(opts) {
      this.defaults = opts.defaults;
      const userDataPath = (electron.app || electron.remote.app).getPath('userData');
      this.path = path.join(userDataPath, opts.configName + '.json');

      this.data = parseDataFile(this.path, {});
  }

  get(key) {
      if (Object.prototype.hasOwnProperty.call(this.data, key)) {
          return this.data[key];
      }
      return this.defaults[key];
  }

  set(key, val) {
      this.data[key] = val;
      fs.writeFileSync(this.path, JSON.stringify(this.data));
  }
}

function parseDataFile(filePath, defaults) {
  try {
      return JSON.parse(fs.readFileSync(filePath));
  } catch (error) {
      return defaults;
  }
}

function getValidatedWindowDimension(dimen) {
  if (dimen <= 0) return 1
  else return dimen
}

// Avoid Multiple Instances
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) { app.quit(); }

app.on('second-instance', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
});

app.on('before-quit', () => {
  isQuitting = true;
});

app.on( "ready", () => {
  const userPrefs = new Store({
    configName: 'prefs',
    defaults: {
      windowWidth: 1200,
      windowHeight: 900,
      windowMaximized: false,
      closeToTray: true,
      minimizeToTray: false
    }
  });

	mainWindow = new BrowserWindow({
		width: getValidatedWindowDimension(userPrefs.get('windowWidth')),
		height: getValidatedWindowDimension(userPrefs.get('windowHeight')),
		webPreferences: {
			nodeIntegration: false
    },
    show: false
  });

  if (userPrefs.get("windowMaximized") == true){
    // if the user starts the app maximized, set the unmaximized size to the default window size
    mainWindow.setSize(1200, 900)
    mainWindow.maximize()
  }

  mainWindow.show()

  function tap(selector) {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.webContents.executeJavaScript( "document.querySelector( '" + selector + "' ).click()");
  }

  function toggleWindow() {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  }

  function buildTrayMenu() {
    const visible = mainWindow && !mainWindow.isDestroyed() && mainWindow.isVisible();
    return Menu.buildFromTemplate([
      {
        label: visible ? 'Hide' : 'Show',
        click: toggleWindow
      },
      {
        type: 'separator'
      },
      {
        label: 'Play / Pause',
        click: function(){
          tap('.play_pause_button');
        }
      },
      {
        label: 'Skip forward 30 sec',
        click: function(){
          tap('.skip_forward_button');
        }
      },
      {
        label: 'Skip back 15 sec',
        click: function(){
          tap('.skip_back_button');
        }
      },
      {
        type: 'separator'
      },
      {
        label: 'Close to tray',
        type: 'checkbox',
        checked: userPrefs.get('closeToTray') === true,
        click: function(item){
          userPrefs.set('closeToTray', item.checked);
        }
      },
      {
        label: 'Minimize to tray',
        type: 'checkbox',
        checked: userPrefs.get('minimizeToTray') === true,
        click: function(item){
          userPrefs.set('minimizeToTray', item.checked);
        }
      },
      {
        type: 'separator'
      },
      {
        label: 'Quit',
        accelerator: 'Alt+F4',
        click: function(){
          isQuitting = true;
          app.quit();
        }
      }
    ]);
  }

  function refreshTrayMenu() {
    if (appIcon) {
      appIcon.setContextMenu(buildTrayMenu());
    }
  }

  if (iconPath.includes('/app.asar/')){
		iconPath = iconPath.replace('/app.asar/', '/')
  }
  appIcon = new Tray(iconPath);
  appIcon.setToolTip('Pocket Casts');
  appIcon.setContextMenu(buildTrayMenu());

	mainWindow.setMenuBarVisibility( false );
	mainWindow.loadURL( HOMEPAGE );

	mainWindow.webContents.on( "will-navigate", ( ev, url ) => {
		parts = url.split( '/' );

		if( parts[0] + "//" + parts[2] != HOMEPAGE ){
			ev.preventDefault();
			shell.openExternal( url );
		}
	});

	// Register media controls
	globalShortcut.register( 'MediaPlayPause', () => {
		mainWindow.webContents.executeJavaScript( "document.querySelector( '.play_pause_button' ).click()");
	});
	globalShortcut.register( 'MediaPreviousTrack', () => {
		mainWindow.webContents.executeJavaScript( "document.querySelector( '.skip_back_button' ).click()");
	});
	globalShortcut.register( 'MediaNextTrack', () => {
		mainWindow.webContents.executeJavaScript( "document.querySelector( '.skip_forward_button' ).click()");
  });

  mainWindow.on('close', (event) => {
    if (!isQuitting && userPrefs.get('closeToTray')) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on('minimize', (event) => {
    if (userPrefs.get('minimizeToTray')) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on('show', refreshTrayMenu);
  mainWindow.on('hide', refreshTrayMenu);

  mainWindow.on( "resize", () => {
    let { width, height } = mainWindow.getBounds();

    userPrefs.set('windowWidth', width);
    userPrefs.set('windowHeight', height);
  });

  mainWindow.on( "maximize", () => {
    userPrefs.set('windowMaximized', true);
  });

  mainWindow.on( "unmaximize", () => {
    userPrefs.set('windowMaximized', false);
  });

  mainWindow.on( "closed", () => {
      mainWindow = null;
  });
});

app.on( "window-all-closed", () => {
	if( process.platform !== "darwin" ){
		app.quit()
	}
});
