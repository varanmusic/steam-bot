# WhatsApp Service

سرویس Node.js برای اتصال واقعی به واتساپ وب

## نصب

```bash
cd whatsapp-service
npm install
```

## اجرا

```bash
npm start
```

یا برای development:

```bash
npm run dev
```

سرویس روی پورت 3001 اجرا می‌شود.

## API Endpoints

- `GET /api/status` - وضعیت اتصال
- `POST /api/initialize` - ایجاد QR Code
- `GET /api/qr-code` - دریافت QR Code
- `POST /api/connect` - اتصال
- `POST /api/disconnect` - قطع اتصال
- `POST /api/test` - تست اتصال
- `GET /api/chats` - دریافت چت‌ها
- `POST /api/send-message` - ارسال پیام

## WebSocket

سرویس از Socket.io برای بروزرسانی‌های real-time استفاده می‌کند.

Events:
- `status` - وضعیت اتصال
- `qr_code` - QR Code جدید
- `message_received` - پیام دریافت شده

