# Fixing Puppeteer Installation Issues

## Problem
Puppeteer fails to download Chromium with error 403 or download issues.

## Solutions

### Solution 1: Skip Chromium Download (Recommended if you have Chrome installed)

1. Set environment variable before installation:
```cmd
set PUPPETEER_SKIP_DOWNLOAD=true
cd whatsapp-service
npm install
```

2. Set Chrome executable path in environment:
```cmd
set PUPPETEER_EXECUTABLE_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe
```

Or add to system environment variables:
- Variable: `PUPPETEER_EXECUTABLE_PATH`
- Value: Path to your Chrome/Chromium executable

### Solution 2: Use Legacy Peer Dependencies

```cmd
cd whatsapp-service
npm install --legacy-peer-deps
```

### Solution 3: Manual Chromium Installation

1. Download Chromium manually from: https://download-chromium.appspot.com/
2. Extract to a folder (e.g., `C:\chromium`)
3. Set environment variable:
```cmd
set PUPPETEER_EXECUTABLE_PATH=C:\chromium\chrome-win\chrome.exe
```

### Solution 4: Use System Chrome

If you have Google Chrome installed, the service will try to use it automatically.
Make sure Chrome is in your PATH or set `PUPPETEER_EXECUTABLE_PATH`.

## After Installation

The service will automatically detect and use:
1. `PUPPETEER_EXECUTABLE_PATH` environment variable (if set)
2. System Chrome installation
3. Downloaded Chromium (if available)

## Testing

After installation, test the service:
```cmd
cd whatsapp-service
npm start
```

If you see "WhatsApp Service running on port 3001", installation was successful!

