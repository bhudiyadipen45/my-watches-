@echo off
cd /d "%~dp0client"
echo Installing client dependencies...
npm install
echo Starting WatchStore frontend on http://localhost:5173
npm run dev
pause
