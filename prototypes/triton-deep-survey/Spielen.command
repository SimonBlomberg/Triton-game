#!/bin/bash
# PROTOTYPE - NOT FOR PRODUCTION
# Doppelklick startet Triton – Deep Survey im Browser (das Spiel braucht einen lokalen Server).
cd "$(dirname "$0")"
PORT=8000
python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null' EXIT
sleep 1
open "http://127.0.0.1:$PORT/index.html"
echo "Triton – Deep Survey läuft auf http://127.0.0.1:$PORT"
echo "Dieses Fenster schließen oder Ctrl+C zum Beenden."
wait $PID


