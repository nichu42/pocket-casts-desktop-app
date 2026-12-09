![Pocket Casts for Desktop banner](./banner.png)

# Pocket Casts Desktop App [![CircleCI Build Status](https://circleci.com/gh/felicianotech/pocket-casts-desktop-app.svg?style=shield)](https://circleci.com/gh/felicianotech/pocket-casts-desktop-app) [![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)](https://raw.githubusercontent.com/felicianotech/pocket-casts-desktop-app/trunk/LICENSE)

Pocket Casts is the world's most powerful podcast player.
It's a great app to discover and listen to your favorite podcasts.
Many blogs have deemed Pocket Casts the best podcatcher around.

This app/repository isn't a new, native app built by the official Pocket Casts team.
Instead, this is a community-built app by me ([@FelicianoTech](https://twitter.com/FelicianoTech)) that takes the official Pocket Casts webapp, and packages for the Linux desktop using Electron (yuck I know, but it actually worked very well).

You need to have a pre-existing Pocket Casts account (it's cheap and worth the money) to use this app.
You can purchase Pocket Casts on their [official website](https://www.pocketcasts.com/).


## About This Fork

This fork of [FelicianoTech/pocket-casts-desktop-app](https://github.com/FelicianoTech/pocket-casts-desktop-app) adds Linux desktop / tray improvements and Arch Linux packaging on top of upstream `v0.14.0`:

### App changes (`fix/tray` branch)
- **Close & minimize to tray**: Adds persistent *Close to tray* (default on) and *Minimize to tray* (default off) checkboxes to the tray menu, plus a dynamic *Show* / *Hide* toggle and left-click on the tray icon to restore and focus the window.
  - *Wayland note*: Wayland compositors do not report minimize events to Electron, so *Minimize to tray* is disabled on native Wayland sessions (it remains available on X11, XWayland when forced via `--ozone-platform=x11` / `ELECTRON_OZONE_PLATFORM_HINT=x11`, macOS, and Windows, and the saved preference is preserved).
- **Restore on second instance**: Re-launching the app while it is hidden in the tray restores and focuses the running window.
- **MPRIS media keys**: Drops global `MediaPlayPause` / `MediaPreviousTrack` / `MediaNextTrack` grabs so Chromium's built-in MPRIS handles media keys and desktop media widgets properly without holding keys while idle in the tray.
- **Canonical URL & origin-based navigation**: Loads `https://pocketcasts.com/podcasts` directly and compares URL origins in `will-navigate` (only opening external `http`/`https` URLs in the system browser).
- **Full-bleed tray icon & Flatpak desktop ID**: Replaces the padded tray icon with a full-bleed icon and sets `app.setDesktopName` from `FLATPAK_ID` when running inside Flatpak.

### Arch Linux packaging (`packaging` branch)
- Adds `packaging/PKGBUILD`, launcher script (`packaging/pocket-casts-desktop.sh`), desktop entry (`packaging/pocket-casts.desktop`), and hicolor icons (`packaging/icons/`).
- Bundles official Electron `45.6.2` (`x86_64` and `aarch64`) with pinned SHA-256 checksums so no system `electron` package is required (`ELECTRON_BIN` still overrides the runtime if set).
- Defaults `ELECTRON_OZONE_PLATFORM_HINT=auto` for native Wayland support.

```bash
# Build and install on Arch Linux
git clone -b packaging https://github.com/nichu42/pocket-casts-desktop-app.git
cd pocket-casts-desktop-app/packaging
makepkg -si
```

### Branches
- `trunk` — tracks upstream (`FelicianoTech/pocket-casts-desktop-app`).
- `fix/tray` — upstreamable app changes (`main.js` and `tray-icon.png`).
- `packaging` — `fix/tray` plus Arch Linux packaging assets and this fork documentation.


## Installation

### Flatpak Package - For Debian, Fedora, elementary OS, and more

[![Download on Flathub](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Flathub-badge-en.svg/240px-Flathub-badge-en.svg.png)](https://flathub.org/apps/details/tech.feliciano.pocket-casts)

### Snap Package - For Ubuntu and most Ubuntu flavors

The Pocket Casts desktop app can be installed via snap on Ubuntu 16.04, Ubuntu 18.04+, elementary OS 5, and many Linux distros with `snapd` installed  by running:

```
sudo snap install pocket-casts
```

If you don't have the `snap` command available, you might be able to find instructions for your distro [here](https://docs.snapcraft.io/core/install).

### Ubuntu Software app

Pocket Casts is available within the Ubuntu Software app on your Ubuntu machine.
Just open the store up and search for "Pocket Casts".

### .deb

We publish a `.deb` file for each release in GitHub Releases.
Check out the [releases page](https://github.com/felicianotech/pocket-casts-desktop-app/releases) to find them.

### macOS

I don't currently publish any packages for macOS.
If you want one, request it in a GitHub Issue (check for an existing issue first) or open a PR.
Since this is built with Electron, it shouldn't be too much extra work to build for macOS if the desire is there.

### Windows

Pocket Casts makes an [official desktop app for Windows](https://www.microsoft.com/en-us/p/pocket-casts-desktop/9pcdbqx582bz?activetab=pivot:overviewtab).
I suggest you use that one.


## Usage

![Pocket Casts for Desktop screenshot](./screenshot.png)

This is a desktop app.
Open whatever app launcher you normally use and search for Pocket Casts.


## Development

This app is built with Electron.
I'm new to using Electron so I'll add more information here as I figure it out.
The snap package itself is built with `electron-builder` so make sure to use that to build your own snap.

```bash
npx electron-forge make
```


## License

The code for this snap is licensed under the MIT license.
This repo's license can be found [here](./LICENSE).
The code for Pocket Casts itself is proprietary and belongs to the Pocket Casts team/NPR.
I do not own that code nor have any affiliation for Pocket Casts.
I'm just a fan of the app and of Linux.
