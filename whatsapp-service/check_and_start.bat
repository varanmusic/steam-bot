@echo off
chcp 65001 >nul
echo ========================================
echo بررسی و راه‌اندازی سرویس واتساپ
echo ========================================
echo.

cd /d "%~dp0"

REM Check if node_modules exists
if not exist "node_modules" (
    echo [خطا] وابستگی‌های Node.js نصب نشده است!
    echo.
    echo در حال نصب وابستگی‌ها...
    call install.bat
    if errorlevel 1 (
        echo.
        echo [خطا] نصب وابستگی‌ها ناموفق بود!
        pause
        exit /b 1
    )
    echo.
)

REM Check if port 3001 is in use
echo در حال بررسی پورت 3001...
netstat -an | findstr ":3001" | findstr "LISTENING" >nul
if errorlevel 1 (
    echo پورت 3001 آزاد است.
    echo.
    echo در حال راه‌اندازی سرویس واتساپ...
    echo.
    npm start
) else (
    echo.
    echo [هشدار] پورت 3001 در حال استفاده است!
    echo ممکن است سرویس واتساپ قبلاً در حال اجرا باشد.
    echo.
    echo برای بررسی، مرورگر را باز کنید و به آدرس زیر بروید:
    echo http://localhost:3001/api/status
    echo.
    pause
)

