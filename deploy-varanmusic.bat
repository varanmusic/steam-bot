@echo off
setlocal enabledelayedexpansion

chcp 65001 > nul

echo.
echo ╔════════════════════════════════════════════════════╗
echo ║   AUTOMATED GITHUB DEPLOYMENT - varanmusic        ║
echo ║   Repository: steam-bot                           ║
echo ╚════════════════════════════════════════════════════╝
echo.

REM Run PowerShell script as Administrator if needed
powershell -NoProfile -ExecutionPolicy Bypass -Command "Start-Process powershell -Verb RunAs -ArgumentList '-NoProfile -ExecutionPolicy Bypass -File \"%~dp0deploy-varanmusic.ps1\"'"

if errorlevel 1 (
    echo.
    echo If elevated permissions were denied, running in current shell...
    echo.
    powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0deploy-varanmusic.ps1"
)

pause
