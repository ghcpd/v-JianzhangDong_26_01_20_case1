@echo off
REM ========================================
REM Knowledge Sharing Forum - Startup Script
REM ========================================
REM This script installs dependencies and starts the development server
REM It will automatically open the application in your default browser

echo.
echo ========================================
echo   Knowledge Sharing Forum
echo   Starting Application...
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [1/3] Installing dependencies...
    echo This may take a few minutes on first run...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install dependencies
        echo Please ensure Node.js and npm are installed
        echo Download from: https://nodejs.org/
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
) else (
    echo [1/3] Dependencies already installed
    echo.
)

echo [2/3] Starting development server...
echo.
echo The application will open automatically in your browser
echo If it doesn't open, navigate to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ========================================
echo.

REM Start the React development server
REM This will automatically open the browser
call npm start
