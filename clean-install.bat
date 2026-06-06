@echo off
echo Cleaning old installs and forcing public npm registry...
npm config set registry https://registry.npmjs.org/

if exist server\node_modules rmdir /s /q server\node_modules
if exist server\package-lock.json del /f /q server\package-lock.json
if exist client\node_modules rmdir /s /q client\node_modules
if exist client\package-lock.json del /f /q client\package-lock.json

echo Installing server packages...
cd server
npm install
if errorlevel 1 pause && exit /b 1

echo Installing client packages...
cd ..\client
npm install
if errorlevel 1 pause && exit /b 1

echo Done. Open two terminals: npm run server and npm run client from root folder.
pause
