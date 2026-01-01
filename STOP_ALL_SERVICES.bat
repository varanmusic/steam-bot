@echo off
chcp 65001 >nul
title CRM System - Stopping All Services
color 0C

echo.
echo ================================================================
echo           CRM System - Stopping All Services
echo ================================================================
echo.

REM Kill processes on port 8000 (Django)
echo [->] Stopping Backend Django (Port 8000)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo [OK] Backend Django stopped.

REM Kill processes on port 3000 (React)
echo [->] Stopping Frontend React (Port 3000)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo [OK] Frontend React stopped.

REM Kill processes on port 3001 (WhatsApp Service)
echo [->] Stopping WhatsApp Service (Port 3001)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3001" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)
echo [OK] WhatsApp Service stopped.

REM Kill Node.js processes (in case they're still running)
echo [->] Checking for remaining Node.js processes...
taskkill /F /IM node.exe >nul 2>&1
echo [OK] Node.js processes checked.

echo.
echo ================================================================
echo           All services stopped successfully!
echo ================================================================
echo.
pause

