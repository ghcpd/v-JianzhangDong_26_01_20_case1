@echo off
setlocal

REM Simple launcher for the Knowledge Forum UI
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo Node.js is required but was not found on PATH.
  echo Install from https://nodejs.org and re-run start.bat
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing dependencies...
  npm install
  if %errorlevel% neq 0 (
    echo Dependency installation failed. Check the logs above.
    pause
    exit /b 1
  )
)

echo Starting the dev server and opening your browser...
npm run dev -- --open
endlocal
