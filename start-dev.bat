@echo off
cd /d "%~dp0"
if not exist "node_modules\" (
  echo Installing dependencies...
  call npm.cmd install
)
echo Starting portfolio at http://localhost:5173/
echo Press Ctrl+C to stop.
node node_modules\vite\bin\vite.js
pause
