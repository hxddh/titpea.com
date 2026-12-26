#!/usr/bin/env bash
# World Machine's own window at 2x under Xvfb, in English and Chinese, driven the
# way its scripts/release-shots.sh drives it (that script shoots at 1x only).
#   (in the checkout) SKIP_BUILD= scripts/release-shots.sh /tmp/x first   builds it
#   APP_REPO=../world-machine OUT=/tmp/wm scripts/captures/world-machine.sh [en|zh ...]
# Needs xvfb, xdotool, x11-utils, x11-apps, ImageMagick and a Vulkan software driver.
set -euo pipefail
REPO="$(cd "${APP_REPO:-../world-machine}" && pwd)"
BIN="${BIN:-$REPO/target/release}"
OUT="${OUT:-/tmp/world-machine}"
mkdir -p "$OUT"
SCREEN="${SHOTS_DISPLAY:-93}"
WORK="$(mktemp -d)"
Xvfb ":$SCREEN" -noreset -screen 0 2600x2000x24 >/dev/null 2>&1 &
XVFB=$!
APP=""
trap 'kill $APP $XVFB 2>/dev/null || true; rm -rf "$WORK"' EXIT
export DISPLAY=":$SCREEN"
sleep 2

# The app's windows are told apart by size: Home 760x760, a World 1100x900.
window() {
  timeout 5 xwininfo -root -tree | awk -v s="$1" 'index($0, " " s "+") {print $1; exit}'
}
wait_window() {
  for _ in $(seq 1 300); do
    [ -n "$(window "$1")" ] && return 0
    sleep 0.2
  done
  echo "no $1 window" >&2
  tail -5 "$WORK/app.log" >&2
  return 1
}
press() {
  local w
  w=$(window 2200x1800)
  xdotool windowfocus "$w"
  xdotool key --window "$w" "$1"
  sleep "$2"
}
# Every look painted for the hour: the last frame in the app's own frame log says so.
settle() {
  for _ in $(seq 1 90); do
    sleep 2
    [ "$(tail -n 1 "$WORK/frames.log" | awk '{print $5}')" = 1 ] && break
  done
  sleep 3
}
shot() {
  settle
  xwd -id "$(window 2200x1800)" -silent | convert xwd:- -alpha off "$OUT/$1-$LOCALE.png"
  echo "$1-$LOCALE.png"
}
open_world() { # days lived, hour of the day, hours away
  mkdir -p "$WORK/$LOCALE/home" "$WORK/$LOCALE/Worlds" "$WORK/$LOCALE/packs"
  rm -f "$WORK/$LOCALE/Worlds/"*
  "$BIN/examples/harness_world" "$WORK/$LOCALE/Worlds" "harbour-$1" "$1" >/dev/null
  [ -z "${3:-}" ] || "$BIN/examples/pretend_away" "$WORK/$LOCALE/Worlds" "$3" >/dev/null
  xdotool mousemove 2590 1990
  : >"$WORK/frames.log"
  HOME="$WORK/$LOCALE/home" WORLD_MACHINE_LIBRARY_DIR="$WORK/$LOCALE/Worlds" \
    WORLD_MACHINE_INCLUDED_PACKS_DIR="$WORK/$LOCALE/packs" WORLD_MACHINE_NO_UPDATE_CHECK=1 \
    WORLD_MACHINE_APPEARANCE=light WORLD_MACHINE_HOUR="$2" WORLD_MACHINE_LANGUAGE="$LOCALE_ID" \
    GPUI_X11_SCALE_FACTOR=2 WORLD_GPUI_FRAME_LOG="$WORK/frames.log" "$BIN/world-machine-desktop" >"$WORK/app.log" 2>&1 &
  APP=$!
  wait_window 1520x1520
  sleep 4
  local home
  home=$(window 1520x1520)
  xdotool windowfocus "$home"
  xdotool key --window "$home" Return
  wait_window 2200x1800
  sleep 12
}
close_world() {
  kill "$APP"
  wait "$APP" 2>/dev/null || true
  APP=""
}

for LOCALE in "${@:-en}"; do
  LOCALE_ID=$([ "$LOCALE" = zh ] && echo zh-Hans || echo en)
  open_world 34 12 # day 35: chapter 3 ends
  press Return 8
  shot chapter
  close_world
  open_world 20 19 # dusk, with the day begun
  press Return 8
  shot dusk
  close_world
  open_world 1001 12 # the third year, from further out
  press Return 6
  for _ in 1 2 3 4; do press minus 5; done
  xdotool mousemove --window "$(window 2200x1800)" 1815 167 click 1 # the first-use hint, closed
  sleep 1
  xdotool mousemove 2590 1990
  shot years
  close_world
done
