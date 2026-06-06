@echo off
cd /d "%~dp0server"
echo Installing server dependencies...
npm install
echo Starting WatchStore backend server on http://localhost:5000
npm run dev
pause
