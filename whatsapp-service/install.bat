@echo off
echo Installing WhatsApp Service Dependencies...
cd /d "%~dp0"
npm install
echo.
echo Installation completed!
echo.
echo To start the service, run: npm start
pause

