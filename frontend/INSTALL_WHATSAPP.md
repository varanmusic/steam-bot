# نصب socket.io-client برای واتساپ

برای استفاده از قابلیت‌های real-time واتساپ، باید `socket.io-client` را نصب کنید.

## روش نصب

### Windows (PowerShell یا Command Prompt):

```bash
cd frontend
npm install socket.io-client
```

یا اگر npm در PATH نیست:

1. Node.js را از https://nodejs.org دانلود و نصب کنید
2. Terminal را بسته و دوباره باز کنید
3. دستور بالا را اجرا کنید

### پس از نصب:

سرور React را restart کنید:
- Terminal را ببندید (Ctrl+C)
- دوباره `npm start` را اجرا کنید

## بدون socket.io-client

اگر نمی‌خواهید socket.io-client را نصب کنید، سیستم به صورت خودکار از polling استفاده می‌کند (بررسی وضعیت هر 5 ثانیه).

اما برای بهترین تجربه، توصیه می‌شود socket.io-client را نصب کنید.

