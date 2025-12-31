# سیستم مدیریت ارتباط با مشتریان - دستورالعمل راه‌اندازی

## پیش‌نیازها

- Python 3.9+
- Node.js 16+
- PostgreSQL 13+
- pip و npm

## نصب و راه‌اندازی (روش معمول)

### 1. نصب Backend

```bash
cd backend

# ایجاد محیط مجازی
python -m venv venv

# فعال کردن محیط (Windows)
venv\Scripts\activate

# فعال کردن محیط (Mac/Linux)
source venv/bin/activate

# نصب dependencies
pip install -r requirements.txt

# راه‌اندازی پایگاه داده
python manage.py migrate

# ایجاد superuser
python manage.py createsuperuser

# شروع سرور
python manage.py runserver
```

### 2. نصب Frontend

```bash
cd frontend

# نصب dependencies
npm install

# شروع سرور توسعه
npm start
```

## نصب و راه‌اندازی (Docker)

### 1. ساخت و اجرا با Docker Compose

```bash
cd config

docker-compose up -d
```

### 2. راه‌اندازی پایگاه داده

```bash
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser
```

## دسترسی به سیستم

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/v1
- **Admin Panel**: http://localhost:8000/admin

## ساختار پایگاه داده

### جداول اصلی:
- **CustomUser**: کاربران سیستم
- **Customer**: مشتریان
- **Order**: سفارشات
- **Message**: پیام‌ها
- **MessageTemplate**: الگوهای پیام
- **Report**: گزارشات

## API Endpoints

### Authentication
- POST `/auth/register/` - ثبت‌نام کاربر جدید
- POST `/auth/login/` - ورود کاربر
- POST `/auth/logout/` - خروج کاربر
- GET `/users/me/` - اطلاعات کاربر جاری

### Customers
- GET `/customers/` - لیست مشتریان
- POST `/customers/` - ایجاد مشتری جدید
- PUT `/customers/{id}/` - به‌روزرسانی مشتری
- DELETE `/customers/{id}/` - حذف مشتری
- GET `/customers/{id}/` - جزئیات مشتری
- PATCH `/customers/{id}/update_status/` - تغییر وضعیت

### Orders
- GET `/orders/` - لیست سفارشات
- POST `/orders/` - ایجاد سفارش جدید
- PUT `/orders/{id}/` - به‌روزرسانی سفارش
- DELETE `/orders/{id}/` - حذف سفارش
- GET `/orders/{id}/` - جزئیات سفارش
- PATCH `/orders/{id}/update_status/` - تغییر وضعیت

### Reports
- GET `/reports/` - لیست گزارشات
- POST `/reports/` - ایجاد گزارش جدید
- GET `/reports/customer_summary/` - خلاصه مشتریان
- GET `/reports/order_summary/` - خلاصه سفارشات

### Messages
- GET `/messages/` - لیست پیام‌ها
- POST `/messages/` - ایجاد پیام جدید
- POST `/messages/{id}/send/` - ارسال پیام

## تنظیمات امنیتی

1. **JWT Token**: تمامی درخواست‌های API از JWT استفاده می‌کنند
2. **CORS**: فقط localhost‌های مجاز می‌توانند درخواست ارسال کنند
3. **SSL/TLS**: در محیط production لازماً از SSL استفاده کنید
4. **Password Hashing**: کلمات عبور با Bcrypt رمزگذاری می‌شوند

## مجوز

این پروژه تحت مجوز MIT منتشر شده است.

---

**نسخه**: 1.0.0  
**آخرین به‌روزرسانی**: 31 دسامبر 1404
