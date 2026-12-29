#!/usr/bin/env bash
# World Machine's own window under Xvfb, in English and Chinese: the harbour with a
# thing about to be put down (where), the album (album) and one day's run from start to
# finish (scene: a picture at 2x and the recording), and its key art for Home (keyart).
#   APP_REPO=../world-machine OUT=/tmp/wm scripts/captures/world-machine.sh [en|zh ...]
# Needs xvfb, xdotool, ImageMagick, ffmpeg, GPUI's Linux libraries (its
# .github/workflows/release-shots.yml) and a Vulkan software driver. That driver paints
# about five frames a second, so the build made here can slow the game's clock
# (WM_SLOW) and the recording is sped up by as much: every frame is the game's own.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REPO="$(cd "${APP_REPO:-../world-machine}" && pwd)"
OUT="${OUT:-/tmp/world-machine}"
BIN="$REPO/target/release"
WORK="$(mktemp -d)"
mkdir -p "$OUT"
APP="" XVFB=""
trap 'kill $APP $XVFB 2>/dev/null || true; rm -rf "$WORK"' EXIT

if [ -z "${SKIP_BUILD:-}" ]; then
  clock="$REPO/apps/world-machine-desktop/src/window.rs"
  cp "$clock" "$WORK/window.rs"
  sed -i 's/let seconds = now.duration_since(self.last).as_secs_f32().min(0.1);/let slow = std::env::var("WM_SLOW").ok().and_then(|n| n.parse::<f32>().ok()).unwrap_or(1.0); let seconds = (now.duration_since(self.last).as_secs_f32() \/ slow).min(0.1);/' "$clock"
  cmp -s "$clock" "$WORK/window.rs" && { echo "the clock has moved in window.rs" >&2; exit 1; }
  (cd "$REPO" && cargo build --locked --release -p world-machine-desktop --features linux-window --bins --examples) || built=no
  cp "$WORK/window.rs" "$clock"
  [ -z "${built:-}" ] || exit 1
  cp "$HERE/world-machine-keyart.rs" "$REPO/worlds/harbour-art/examples/keyart.rs"
  (cd "$REPO" && cargo run --locked --release -p harbour-art --example keyart -- "$OUT")
  rm "$REPO/worlds/harbour-art/examples/keyart.rs"
fi

open() { # save, scale, window size in pixels, how slowly time goes
  WM_SLOW="$4" WORLD_MACHINE_NO_UPDATE_CHECK=1 GPUI_X11_SCALE_FACTOR="$2" WORLD_MACHINE_FOLDER="$1" \
    "$BIN/world-machine-desktop" >"$WORK/app.log" 2>&1 &
  APP=$!
  sleep 6
  WINDOW="$(xdotool search --onlyvisible --name '^World Machine$' | head -n 1)"
  # shellcheck disable=SC2086
  xdotool windowmove "$WINDOW" 0 0 windowsize "$WINDOW" $3 windowfocus "$WINDOW" mousemove 2879 1799
  sleep 8
}
close() {
  kill "$APP"
  wait "$APP" 2>/dev/null || true
}
to_the_lighthouse() { # the kite, along to the last place; seconds for each step
  xdotool key 2
  for _ in 1 2 3 4 5 6; do
    sleep "$1"
    xdotool key Right
  done
  sleep "$1"
}
shot() { import -window "$WINDOW" "$OUT/$1-$LOCALE.png"; }

SCREEN="${SHOTS_DISPLAY:-94}"
Xvfb ":$SCREEN" -noreset -screen 0 2880x1800x24 >/dev/null 2>&1 &
XVFB=$!
export DISPLAY=":$SCREEN"
sleep 2

for LOCALE in "${@:-en}"; do
  LANGUAGE_ID=$([ "$LOCALE" = zh ] && echo zh-Hans || echo en)
  # The number is how many days have gone by; what the tide brings follows from it.
  "$BIN/examples/harbour" "$WORK/spring-$LOCALE" 95 "$LANGUAGE_ID"
  open "$WORK/spring-$LOCALE" 2 "2880 1800" 1
  xdotool key a
  sleep 14 # its photographs are painted one by one
  shot album
  close

  "$BIN/examples/harbour" "$WORK/autumn-$LOCALE" 25 "$LANGUAGE_ID"
  open "$WORK/autumn-$LOCALE" 2 "2880 1800" 1
  xdotool key 1 # the goat, first over the pier
  for _ in 1 2 3; do
    sleep 1
    xdotool key Right # the roof
  done
  sleep 4
  shot where
  close

  "$BIN/examples/harbour" "$WORK/summer-$LOCALE" 7 "$LANGUAGE_ID"
  cp -r "$WORK/summer-$LOCALE" "$WORK/again-$LOCALE"
  open "$WORK/again-$LOCALE" 2 "2880 1800" 4
  to_the_lighthouse 2
  xdotool key Return
  sleep "${BUBBLE:-20}"
  for n in 1 2 3; do
    shot "scene$n"
    sleep 3
  done
  close

  open "$WORK/summer-$LOCALE" 1.25 "1500 938" 10
  sleep 6
  ffmpeg -v error -y -f x11grab -draw_mouse 0 -framerate 30 -video_size 1500x938 -i ":$SCREEN" -t "${SECONDS_SLOW:-400}" \
    -c:v libx264 -preset ultrafast -qp 0 "$WORK/$LOCALE.mkv" &
  RECORDER=$!
  sleep 8
  to_the_lighthouse 4
  sleep 5
  xdotool key Return
  wait "$RECORDER"
  close
  ffmpeg -v error -y -i "$WORK/$LOCALE.mkv" -vf "setpts=PTS/10,fps=30" -an -c:v libx264 -preset slow -crf 24 \
    -pix_fmt yuv420p -movflags +faststart "$OUT/scene-$LOCALE.mp4"
done
