#!/bin/bash
set -e
_APPDIR="/usr/lib/pocket-casts-desktop"
_RUNNAME="${_APPDIR}/app"

export ELECTRON_IS_DEV=0
export ELECTRON_FORCE_IS_PACKAGED=true
export ELECTRON_DISABLE_SECURITY_WARNINGS=true
export NODE_ENV=production
export ELECTRON_OZONE_PLATFORM_HINT="${ELECTRON_OZONE_PLATFORM_HINT:-auto}"
export CHROME_DESKTOP="pocket-casts.desktop"

_electron_bin="${ELECTRON_BIN:-}"
if [[ -z "${_electron_bin}" ]]; then
    if [[ -x "${_APPDIR}/electron/electron" ]]; then
        # Bundled runtime (Electron 45).
        _electron_bin="${_APPDIR}/electron/electron"
    else
        # System fallback (e.g. developer setups without the bundle).
        _ver="$(for d in /usr/lib/electron[0-9]*; do
            [[ -d "$d" ]] && basename "$d" | sed 's/^electron//'
        done | sort -n | tail -1)"
        _electron_bin="electron${_ver}"
    fi
fi

cd "${_APPDIR}"
exec "${_electron_bin}" "${_RUNNAME}" "$@"
