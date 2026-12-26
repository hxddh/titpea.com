#!/usr/bin/env bash
# Lenslet's two pictures, from the release's own Linux window at 2x.
#
#   LENSLET=<unpacked release>/bin/lenslet OUT=<dir> scripts/captures/lenslet/shoot.sh [en|zh]
#
# Needs Xvfb, openbox, xdotool, ImageMagick, GTK 4.14, and a scratch home of its
# own (HOME_DIR, /home/you by default) with a Python that has boto3 and pytest
# in .venv. shop/ is the project under test: two of its three tests fail with
# the same KeyError, one because a role may not write, one because of a typo in
# a key. Order numbers are fixed on purpose: a key made up for each run reads as
# "fails for another reason now".
set -euo pipefail
cd "$(dirname "$0")"
: "${LENSLET:?the lenslet binary}" "${OUT:?where the pictures go}"
HOME_DIR=${HOME_DIR:-/home/you}
LOCALE=${1:-en}
[ "$LOCALE" = zh ] && LANG_IS=zh_CN.UTF-8 || LANG_IS=C.UTF-8
export DISPLAY=:${SHOTS_DISPLAY:-81}
mkdir -p "$OUT" "$HOME_DIR/shop"
cp shop/* "$HOME_DIR/shop/"
printf 'PS1="~/shop \\$ "\nexport PATH=%s/.venv/bin:$PATH PYTHONDONTWRITEBYTECODE=1\n' "$HOME_DIR" >"$HOME_DIR/.bashrc"

pids=()
trap 'for ((i = ${#pids[@]} - 1; i >= 0; i--)); do kill "${pids[i]}" 2>/dev/null || true; done' EXIT
Xvfb "$DISPLAY" -screen 0 2700x1800x24 >/dev/null 2>&1 &
pids+=($!)
sleep 1
openbox >/dev/null 2>&1 &
pids+=($!)
sleep 1
DATA=$(mktemp -d)
(cd "$HOME_DIR/shop" && exec env -i DISPLAY="$DISPLAY" HOME="$HOME_DIR" USER=you SHELL=/bin/bash \
  PATH="$HOME_DIR/.venv/bin:/usr/bin:/bin" XDG_DATA_HOME="$DATA" ${FONTCONFIG_FILE:+FONTCONFIG_FILE="$FONTCONFIG_FILE"} \
  GDK_SCALE=2 GDK_BACKEND=x11 LANG="$LANG_IS" LC_ALL="$LANG_IS" LANGUAGE="${LANG_IS%%.*}" LIBGL_ALWAYS_SOFTWARE=1 LENSLET_PORT=4543 \
  dbus-run-session "$LENSLET" >/dev/null 2>&1) &
pids+=($!)
sleep 13

shoot() { # the window, without the desktop around it
  xdotool mousemove 1300 1790
  sleep 1
  import -window root -crop 2636x1676+32+62 +repage "$OUT/$1-$LOCALE.png"
}
xdotool mousemove 1400 1500 click 1
xdotool type --delay 30 pytest
xdotool key Return
sleep 17
shoot lenslet-tests
xdotool mousemove 757 754 click 1 # Allow and Run Again
sleep 18
xdotool mousemove 690 760 click 1 # the line of code
sleep 3
shoot lenslet-line
