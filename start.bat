@echo off
REM ============================================================================
REM KNOWLEDGE SHARING COMMUNITY FORUM - STARTUP SCRIPT
REM ============================================================================
REM 
REM This script starts the Knowledge Sharing Community Forum application.
REM It will install dependencies if needed and launch the development server.
REM
REM Requirements:
REM - Node.js (v14 or higher) must be installed
REM - npm must be available in PATH
REM
REM Usage:
REM Simply double-click this file or run "start.bat" in the command prompt
REM ============================================================================

echo.
echo ============================================
echo   Knowledge Sharing Community Forum
echo   Starting Application...
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo [INFO] Node.js version:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed or not in PATH.
    echo Please reinstall Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if node_modules exists, if not install dependencies
if not exist "node_modules\" (
    echo [INFO] Installing dependencies... This may take a few minutes.
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Failed to install dependencies.
        echo Please check your internet connection and try again.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo [INFO] Dependencies installed successfully!
    echo.
)

REM Start the development server
echo [INFO] Starting development server...
echo [INFO] The application will open in your default browser shortly.
echo [INFO] If it doesn't open automatically, navigate to: http://localhost:3001
echo.
echo [INFO] Press Ctrl+C to stop the server.
echo.

REM Set browser to open automatically and port to 3001
set BROWSER=true
set PORT=3001
call npm start

REM If npm start fails
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Failed to start the application.
    echo Please check the error messages above.
    echo.
    pause
    exit /b 1
)
