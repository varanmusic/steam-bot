# راهنمای راه‌اندازی سرویس واتساپ

## مشکل: "سرویس واتساپ در دسترس نیست"

این خطا زمانی رخ می‌دهد که سرویس Node.js واتساپ در حال اجرا نیست.

## مراحل راه‌اندازی

### مرحله 1: بررسی نصب Node.js

ابتدا مطمئن شوید Node.js نصب است:

```powershell
node --version
npm --version
```

اگر خطا داد، Node.js را نصب کنید:
- دانلود از: https://nodejs.org/
- نسخه LTS را دانلود و نصب کنید

### مرحله 2: نصب وابستگی‌های سرویس واتساپ

```cmd
cd whatsapp-service
npm install
```

یا از فایل batch:
```
whatsapp-service\install.bat
```

### مرحله 3: راه‌اندازی سرویس واتساپ

**روش 1: استفاده از اسکریپت (پیشنهادی)**
```
whatsapp-service\check_and_start.bat
```

**روش 2: دستی**
```cmd
cd whatsapp-service
npm start
```

**روش 3: استفاده از فایل batch موجود**
```
whatsapp-service\start.bat
```

### مرحله 4: بررسی اجرای سرویس

بعد از راه‌اندازی، باید پیام زیر را ببینید:
```
WhatsApp Service running on port 3001
```

برای تست، در مرورگر به آدرس زیر بروید:
```
http://localhost:3001/api/status
```

باید پاسخ JSON دریافت کنید.

## معماری سیستم

```
Frontend (React) :3000
    ↓
Django Backend :8000
    ↓
WhatsApp Service (Node.js) :3001
```

**مهم:** هر سه سرویس باید همزمان در حال اجرا باشند:
1. ✅ Frontend (React) - پورت 3000
2. ✅ Django Backend - پورت 8000  
3. ✅ WhatsApp Service (Node.js) - پورت 3001

## حل مشکلات

### مشکل: "npm: command not found"
**حل:** Node.js را نصب کنید از https://nodejs.org/

### مشکل: "Port 3001 already in use"
**حل:** 
- ممکن است سرویس قبلاً در حال اجرا باشد
- یا برنامه دیگری از پورت 3001 استفاده می‌کند
- پورت را تغییر دهید یا برنامه دیگر را ببندید

### مشکل: "Cannot find module 'whatsapp-web.js'"
**حل:**
```cmd
cd whatsapp-service
npm install
```

### مشکل: سرویس راه‌اندازی می‌شود اما خطا می‌دهد
**حل:**
- مطمئن شوید Chromium نصب است (برای whatsapp-web.js)
- لاگ‌های خطا را بررسی کنید
- فایل `whatsapp-service/server.js` را بررسی کنید

## نکات مهم

1. **سرویس واتساپ باید همیشه در حال اجرا باشد** تا قابلیت‌های واتساپ کار کنند
2. برای استفاده از واتساپ، باید QR Code را با موبایل اسکن کنید
3. سرویس روی پورت 3001 اجرا می‌شود (تغییر ندهید مگر در settings.py)
4. Django backend به طور خودکار به این سرویس متصل می‌شود

## دستورات سریع

```cmd
REM نصب وابستگی‌ها
cd whatsapp-service
npm install

REM راه‌اندازی سرویس
npm start

REM یا استفاده از batch file
whatsapp-service\check_and_start.bat
```

## بعد از راه‌اندازی

1. سرویس واتساپ را در یک پنجره Terminal باز نگه دارید
2. به صفحه تنظیمات در Frontend بروید
3. روی "ایجاد QR Code" کلیک کنید
4. QR Code را با واتساپ موبایل خود اسکن کنید
5. اتصال برقرار می‌شود!

---

**نیاز به کمک بیشتر؟** فایل `whatsapp-service/README.md` را مطالعه کنید.

