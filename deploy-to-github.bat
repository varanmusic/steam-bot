@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo GitHub Deployment Setup - steam-bot
echo ========================================
echo.

REM Check if Git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo [ERROR] Git is not installed
    echo.
    echo Please install Git first from:
    echo   https://git-scm.com/download/win
    echo.
    echo Or run this command in PowerShell (as Administrator):
    echo   winget install Git.Git
    echo.
    pause
    exit /b 1
)

echo [OK] Git is installed
echo.

REM Check if GitHub CLI is installed
gh --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] GitHub CLI (gh) is not installed
    echo.
    echo Please install GitHub CLI from:
    echo   https://cli.github.com/
    echo.
    echo Or run this command in PowerShell (as Administrator):
    echo   winget install GitHub.cli
    echo.
    echo Alternatively, you can manually push using:
    echo   git remote add origin https://github.com/USERNAME/steam-bot.git
    echo   git push -u origin main
    echo.
    pause
)

REM Run the PowerShell deployment script
echo.
echo Starting automated deployment...
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "deploy-to-github.ps1"

pause
