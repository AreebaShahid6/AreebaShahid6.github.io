@echo off
cd /d "%~dp0"
echo Starting your portfolio at http://localhost:8000
echo Keep this window open. Press Ctrl+C to stop.
start "" http://localhost:8000
python -m http.server 8000
