# سیستم مدیریت ارتباط با مشتریان (CRM)

## معرفی سیستم

سیستم مدیریت ارتباط با مشتریان یک وب‌اپلیکیشن جامع برای مدیریت اطلاعات مشتریان، طلبات، گزارش‌ها و ارسال پیام‌های خودکار است.

### ویژگی‌های اصلی

- ✅ مدیریت مشتریان و طلبات
- ✅ گزارش‌های رسومی و تحلیل‌های داده‌ای
- ✅ سیستم ارسال پیام‌های خودکار
- ✅ رابط کاربری فارسی و راست‌چین
- ✅ تاریخ و زمان فارسی (شمسی)
- ✅ سیستم احراز هویت ایمن (JWT)
- ✅ رمزگذاری SSL/TLS

## معمولی‌سازی فناوری

### Backend
- **فریم‌ورک**: Django 4.x + Django REST Framework
- **پایگاه داده**: PostgreSQL
- **احراز هویت**: JWT (PyJWT)
- **Async Tasks**: Celery + Redis

### Frontend
- **فریم‌ورک**: React 18.x
- **مدیریت وضعیت**: Redux Toolkit
- **HTTP Client**: Axios
- **مسیریابی**: React Router v6
- **نمودارها**: Chart.js
- **تاریخ فارسی**: Jalali.js / Moment-Jalali

### پایگاه داده
- **سرور**: PostgreSQL 13+
- **ORM**: Django ORM
- **مهاجرت**: Django Migrations

## ساختار پروژه

```
crm-system/
├── backend/                 # پوشه Django Backend
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── apps/
│   │   ├── users/          # مدیریت کاربران
│   │   ├── customers/      # مدیریت مشتریان
│   │   ├── orders/         # مدیریت طلبات
│   │   ├── reports/        # سیستم گزارش‌ها
│   │   └── messages/       # مدیریت پیام‌های خودکار
│   └── utils/
│
├── frontend/               # پوشه React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # کامپوننت‌های React
│   │   ├── pages/          # صفحات اصلی
│   │   ├── api/            # فایل‌های API
│   │   ├── styles/         # فایل‌های CSS/RTL
│   │   ├── utils/          # توابع کمکی
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── .env.example
│
├── config/                 # فایل‌های پیکربندی
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── ssl-setup.sh
│
└── README.md
```

## مراحل نصب و راه‌اندازی

### 1. نیازمندی‌ها

- Python 3.9+
- Node.js 16+
- PostgreSQL 13+
- Docker (اختیاری)

### 2. نصب Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### 3. نصب Frontend

```bash
cd frontend
npm install
npm start
```

### 4. پیکربندی PostgreSQL

```bash
createdb crm_system
```

## مستندات API

API documentation در `/api/docs/` موجود است.

## مجوز

این پروژه تحت مجوز MIT منتشر شده است.

---

**نسخه**: 1.0.0  
**تاریخ آپدیت**: 31 دسامبر 1404 (میلادی: 2025-12-31)
