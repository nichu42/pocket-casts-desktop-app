![Pocket Casts for Desktop banner](./banner.png)

# Pocket Casts Desktop App (Fork) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

A fork of [FelicianoTech/pocket-casts-desktop-app](https://github.com/FelicianoTech/pocket-casts-desktop-app) (originally created by [Ricardo N Feliciano](https://github.com/FelicianoTech))—a community Electron wrapper around the official [Pocket Casts](https://pocketcasts.com/) web app for the Linux desktop.

> This is an unofficial community project and is not affiliated with Pocket Casts. A Pocket Casts account is required to use the app.

## Changes Over Upstream

Built on top of upstream `v0.14.0`:

### App improvements (`fix/tray` branch)
- **Close & minimize to tray**: Persistent *Close to tray* (default on) and *Minimize to tray* (default off) checkboxes in the tray menu, a dynamic *Show* / *Hide* toggle, and left-click on the tray icon to restore and focus the window.
  - *Wayland note*: Wayland compositors do not expose minimize events to Electron, so *Minimize to tray* is disabled on native Wayland sessions. It remains enabled on X11, XWayland (when forced via `--ozone-platform=x11` or `ELECTRON_OZONE_PLATFORM_HINT=x11`), macOS, and Windows, and the saved preference is preserved.
- **Restore on second instance**: Re-launching the app while it is hidden in the tray restores and focuses the running window.
- **MPRIS media keys**: Removes global `MediaPlayPause` / `MediaPreviousTrack` / `MediaNextTrack` grabs so Chromium's built-in MPRIS handles media keys and desktop media widgets without stealing keys while idle in the tray.
- **Canonical URL & origin-based navigation**: Loads `https://pocketcasts.com/podcasts` directly and compares URL origins in `will-navigate`, opening only external `http`/`https` links in the system browser.
- **Full-bleed tray icon & Flatpak desktop ID**: Uses a full-bleed tray icon and sets `app.setDesktopName` from `FLATPAK_ID` when running inside Flatpak.
- **Electron 45.6.2 & desktop metadata**: Bumps Electron to `^45.6.2` in `package.json` and sets `GenericName=Podcast Player` for `.deb` and `.rpm` packages.

### Arch Linux packaging (`packaging` branch)
- Adds `packaging/PKGBUILD`, launcher script (`packaging/pocket-casts-desktop.sh`), desktop entry (`packaging/pocket-casts.desktop`), and hicolor icons (`packaging/icons/`).
- Bundles official Electron `45.6.2` (`x86_64` and `aarch64`) with pinned SHA-256 checksums so no system `electron` package is required (`ELECTRON_BIN` still overrides the runtime if set).
- Defaults `ELECTRON_OZONE_PLATFORM_HINT=auto` for native Wayland support.

## Installation

### Arch Linux (this fork)

```bash
git clone -b packaging https://github.com/nichu42/pocket-casts-desktop-app.git
cd pocket-casts-desktop-app/packaging
makepkg -si
```

### Debian / Ubuntu (`.deb`), Fedora / RHEL (`.rpm`), or `.zip` (build from this fork)

You can build `.deb`, `.rpm`, and `.zip` packages directly from this fork with Electron Forge (requires Node.js, plus `dpkg`/`fakeroot` for `.deb` and `rpm` for `.rpm`):

```bash
git clone -b fix/tray https://github.com/nichu42/pocket-casts-desktop-app.git
cd pocket-casts-desktop-app
npm ci
npx electron-forge make
```

Built packages are written to `out/make/`.

### Prebuilt Flatpak / Snap / `.deb` (upstream)

Prebuilt Flatpak, Snap, and `.deb` releases are published by the upstream project (they will not include this fork's changes until merged upstream):
- [Upstream repository & GitHub Releases](https://github.com/FelicianoTech/pocket-casts-desktop-app/releases)
- [Flathub (`tech.feliciano.pocket-casts`)](https://flathub.org/apps/details/tech.feliciano.pocket-casts)

## Branches

- `trunk` — tracks upstream (`FelicianoTech/pocket-casts-desktop-app`).
- `fix/tray` — upstreamable app changes (`main.js` and `tray-icon.png`).
- `packaging` — `fix/tray` plus Arch Linux packaging assets and fork documentation.

## Usage

![Pocket Casts for Desktop screenshot](./screenshot.png)

Launch **Pocket Casts** from your desktop application menu or run `pocket-casts-desktop`.

## Development

```bash
npm install
npx electron-forge make
```

## Credits & License

- Original project by [Ricardo N Feliciano (@FelicianoTech)](https://github.com/FelicianoTech/pocket-casts-desktop-app).
- The wrapper code in this repository is licensed under the MIT License—see [LICENSE](./LICENSE).
- Pocket Casts itself is proprietary software owned by its respective rights holders. This fork has no affiliation with Pocket Casts.
