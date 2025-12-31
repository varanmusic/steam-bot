# سیستم مدیریت ارتباط با مشتریان (CRM)

یک سیستم وب‌اپلیکیشن حرفه‌ای برای مدیریت ارتباط با مشتریان، سفارشات و گزارشات با رابط کاربری فارسی و راست‌چین.

## ویژگی‌های اصلی

✅ **مدیریت مشتریان**
- ثبت و مدیریت اطلاعات مشتریان
- تتبع وضعیت و سابقه تماس
- فیلتر و جستجوی پیشرفته

✅ **مدیریت سفارشات**
- ایجاد و پیگیری سفارشات
- تعیین اولویت و مسئولین
- تاریخ سررسید و وضعیت رصدی

✅ **سیستم گزارش‌ها**
- گزارش‌های رسومی و تحلیلی
- نمودارهای داده‌ای
- خلاصه عملکرد

✅ **سیستم پیام‌های خودکار**
- ارسال پیام‌های ایمیل و پیامک
- الگوهای قابل تنظیم
- زمان‌بندی خودکار

✅ **رابط کاربری حرفه‌ای**
- طراحی فارسی و راست‌چین
- فونت وزیر
- ریسپانسیو و کاملاً کاربردی

✅ **امنیت بالا**
- احراز هویت JWT
- رمزگذاری داده‌ها
- SSL/TLS support

## تکنولوژی‌های استفاده‌شده

**Backend:**
- Django 4.2
- Django REST Framework
- PostgreSQL
- Celery + Redis
- JWT Authentication

**Frontend:**
- React 18
- Redux Toolkit
- Ant Design
- Chart.js
- Moment-Jalali

**DevOps:**
- Docker & Docker Compose
- Gunicorn
- Nginx

## ساختار پروژه

```
crm-system/
├── backend/              # Django Backend
│   ├── apps/
│   │   ├── users/
│   │   ├── customers/
│   │   ├── orders/
│   │   ├── reports/
│   │   └── messages/
│   └── crm_project/
├── frontend/             # React Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── redux/
│   │   └── utils/
│   └── public/
├── config/              # Configuration files
└── README.md
```

## شروع سریع

### با استفاده از Docker

```bash
cd config
docker-compose up -d
```

### بدون Docker

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

## دسترسی

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000
- **Admin**: http://localhost:8000/admin

## مستندات

برای اطلاعات کامل، [INSTALLATION.md](./INSTALLATION.md) را مطالعه کنید.

## مشارکت

برای مشارکت در این پروژه، یک Pull Request ارسال کنید.

## مجوز

MIT License - برای جزئیات [LICENSE](./LICENSE) را ببینید.

---

**نسخه**: 1.0.0  
**توسط**: Salman AI Team  
**تاریخ**: 31 دسامبر 1404
