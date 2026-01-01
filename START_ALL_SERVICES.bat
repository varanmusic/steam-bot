@echo off
chcp 65001 >nul
title CRM System - Starting All Services
color 0A

echo.
echo ================================================================
echo           CRM System - Starting All Services
echo ================================================================
echo.
echo This script will start all required services:
echo   - Backend Django (Port 8000)
echo   - Frontend React (Port 3000)
echo   - WhatsApp Service (Port 3001)
echo.
echo ================================================================
echo.

REM Get the directory where this script is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

REM Check Python
echo [1/6] Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed!
    echo Please install Python from https://www.python.org/
    pause
    exit /b 1
)
python --version
echo [OK] Python is installed.
echo.

REM Check Node.js
echo [2/6] Checking Node.js installation...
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

REM Check Backend dependencies
echo [3/6] Checking Backend dependencies...
if not exist "backend\venv" (
    echo [WARNING] Python virtual environment not found!
    echo Creating virtual environment...
    cd backend
    python -m venv venv
    cd ..
)
if not exist "backend\venv\Scripts\activate.bat" (
    echo [ERROR] Backend virtual environment was not created properly!
    pause
    exit /b 1
)
echo [OK] Backend virtual environment exists.
echo.

REM Check Frontend dependencies
echo [4/6] Checking Frontend dependencies...
if not exist "frontend\node_modules" (
    echo [WARNING] Frontend dependencies are not installed!
    echo Installing Frontend dependencies...
    cd frontend
    call npm install
    if errorlevel 1 (
        echo [ERROR] Frontend dependencies installation failed!
        cd ..
        pause
        exit /b 1
    )
    cd ..
)
echo [OK] Frontend dependencies exist.
echo.

REM Check WhatsApp Service dependencies
echo [5/6] Checking WhatsApp Service dependencies...
if not exist "whatsapp-service\node_modules" (
    echo [WARNING] WhatsApp Service dependencies are not installed!
    echo Installing WhatsApp Service dependencies...
    echo Note: This may take a few minutes. If Chromium download fails, we will skip it.
    cd whatsapp-service
    
    REM Try standard installation first
    set PUPPETEER_SKIP_DOWNLOAD=false
    set PUPPETEER_CACHE_DIR=%TEMP%\puppeteer_cache
    call npm install --legacy-peer-deps --no-audit
    if errorlevel 1 (
        echo [WARNING] Standard installation failed, trying without Chromium download...
        echo This will use system Chrome if available.
        set PUPPETEER_SKIP_DOWNLOAD=true
        call npm install --legacy-peer-deps --no-audit
        if errorlevel 1 (
            echo [ERROR] WhatsApp Service dependencies installation failed!
            echo.
            echo Troubleshooting options:
            echo 1. Check your internet connection
            echo 2. Try manual installation: cd whatsapp-service ^&^& npm install --legacy-peer-deps
            echo 3. If you have Chrome installed, set PUPPETEER_EXECUTABLE_PATH environment variable
            echo 4. See whatsapp-service/INSTALL_FIX.md for detailed instructions
            echo.
            cd ..
            pause
            exit /b 1
        ) else (
            echo [OK] Installation completed without Chromium download.
            echo The service will use system Chrome if available.
        )
    ) else (
        echo [OK] Installation completed successfully.
    )
    cd ..
)
echo [OK] WhatsApp Service dependencies exist.
echo.

REM Check if ports are available
echo [6/6] Checking ports availability...
netstat -an | findstr ":8000" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo [WARNING] Port 8000 is already in use! Backend may already be running.
)
netstat -an | findstr ":3000" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo [WARNING] Port 3000 is already in use! Frontend may already be running.
)
netstat -an | findstr ":3001" | findstr "LISTENING" >nul
if not errorlevel 1 (
    echo [WARNING] Port 3001 is already in use! WhatsApp Service may already be running.
)
echo [OK] Port check completed.
echo.

echo ================================================================
echo           Starting all services...
echo ================================================================
echo.
echo Note: Each service will open in a separate window.
echo To stop services, close the respective window.
echo.
timeout /t 3 /nobreak >nul

REM Start Backend Django Server
echo [->] Starting Backend Django (Port 8000)...
start "CRM Backend - Django (Port 8000)" cmd /k "cd /d %SCRIPT_DIR%backend && call venv\Scripts\activate.bat && python manage.py runserver 0.0.0.0:8000"
timeout /t 2 /nobreak >nul

REM Start Frontend React Server
echo [->] Starting Frontend React (Port 3000)...
start "CRM Frontend - React (Port 3000)" cmd /k "cd /d %SCRIPT_DIR%frontend && npm start"
timeout /t 2 /nobreak >nul

REM Start WhatsApp Service
echo [->] Starting WhatsApp Service (Port 3001)...
start "CRM WhatsApp Service - Node.js (Port 3001)" cmd /k "cd /d %SCRIPT_DIR%whatsapp-service && npm start"
timeout /t 2 /nobreak >nul

echo.
echo ================================================================
echo           All services started successfully!
echo ================================================================
echo.
echo Running services:
echo   [OK] Backend Django    - http://localhost:8000
echo   [OK] Frontend React    - http://localhost:3000
echo   [OK] WhatsApp Service - http://localhost:3001
echo.
echo Access points:
echo   -> Frontend:    http://localhost:3000
echo   -> Backend API: http://localhost:8000/api/v1
echo   -> Admin Panel: http://localhost:8000/admin
echo.
echo Note: To stop services, close the respective windows.
echo.
echo You can close this window. Services are running in separate windows.
echo.
pause

