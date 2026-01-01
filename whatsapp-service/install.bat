@echo off
chcp 65001 >nul
title WhatsApp Service - Installing Dependencies
echo.
echo ================================================================
echo           WhatsApp Service - Installing Dependencies
echo ================================================================
echo.

cd /d "%~dp0"

echo [1/3] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo [OK] Node.js is installed.
echo.

echo [2/3] Installing dependencies...
echo This may take a few minutes...
echo.

REM Try standard installation first
set PUPPETEER_SKIP_DOWNLOAD=false
set PUPPETEER_CACHE_DIR=%TEMP%\puppeteer_cache
call npm install --legacy-peer-deps --no-audit
if errorlevel 1 (
    echo.
    echo [WARNING] Standard installation failed (likely Chromium download issue).
    echo Trying installation without Chromium download...
    echo The service will use system Chrome if available.
    echo.
    set PUPPETEER_SKIP_DOWNLOAD=true
    call npm install --legacy-peer-deps --no-audit
    if errorlevel 1 (
        echo.
        echo [ERROR] Installation failed!
        echo.
        echo Troubleshooting:
        echo 1. Check your internet connection
        echo 2. Try: npm install --legacy-peer-deps
        echo 3. If you have Chrome, set PUPPETEER_EXECUTABLE_PATH environment variable
        echo 4. See INSTALL_FIX.md for detailed instructions
        echo.
        pause
        exit /b 1
    ) else (
        echo.
        echo [OK] Installation completed without Chromium download.
        echo The service will use system Chrome/Chromium if available.
    )
) else (
    echo.
    echo [OK] Installation completed successfully!
)

echo.
echo [3/3] Installation summary:
if exist "node_modules" (
    echo [OK] Dependencies installed
) else (
    echo [ERROR] Dependencies not found
    pause
    exit /b 1
)
echo.

echo ================================================================
echo           Installation completed!
echo ================================================================
echo.
echo To start the service, run: npm start
echo Or use: START_ALL_SERVICES.bat (from root directory)
echo.
pause

