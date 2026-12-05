#!/bin/sh
# Segel-Simulationen für die Wenden-/Dreher-Erkennung (verrauschtes GPS).
#   tests/sim/run.sh s1.js        auch s2.js, s3.js, s4.js
#   tests/sim/run.sh s5.js:g      Abschnitte: g f r c t (ohne Angabe: Läufe vor dem Wind)
# Zum Vergleichen vor und nach einer Änderung an der Erkennung laufen lassen.
cd "$(dirname "$0")/../.." || exit 1
T=$(mktemp -d); PORT=${PORT:-8766}
python3 -I -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 & P=$!
trap 'kill $P; rm -rf "$T"' EXIT
sleep 1
timeout 600 google-chrome --headless=new --user-data-dir="$T" --virtual-time-budget=30000 \
  --dump-dom "http://127.0.0.1:$PORT/tests/sim/sim.html#${1:-s1.js}" 2>/dev/null |
  sed -n '/<pre id="out">/,/<\/pre>/p' | sed 's/<[^>]*>//g'
