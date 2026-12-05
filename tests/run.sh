#!/bin/sh
# Führt tests/test.html in Chrome ohne Fenster aus. Exit 0 = alles bestanden.
cd "$(dirname "$0")/.." || exit 1
T=$(mktemp -d); PORT=${PORT:-8765}
python3 -I -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 & P=$!
trap 'kill $P; rm -rf "$T"' EXIT
sleep 1
timeout 120 google-chrome --headless=new --user-data-dir="$T" --virtual-time-budget=30000 \
  --dump-dom "http://127.0.0.1:$PORT/tests/test.html" > "$T/dom.html" 2>/dev/null
title=$(grep -o '<title>[^<]*' "$T/dom.html" | sed 's/<title>//')
echo "$title"
grep -o '<div class="bad">[^<]*' "$T/dom.html" | sed 's/<div class="bad">//'
case $title in */*) [ "${title%/*}" = "${title#*/}" ] ;; *) exit 1 ;; esac
