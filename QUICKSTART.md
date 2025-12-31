# دستورالعمل شروع سریع

## نصب و راه‌اندازی سریع

### Windows

#### 1. نصب Backend

```cmd
# باز کردن Command Prompt یا PowerShell

# رفتن به پوشه backend
cd backend

# ایجاد محیط مجازی
python -m venv venv

# فعال کردن محیط
venv\Scripts\activate

# نصب dependencies
pip install -r requirements.txt

# ایجاد فایل .env
copy .env.example .env

# راه‌اندازی پایگاه داده
python manage.py migrate

# ایجاد حساب مدیر (admin)
python manage.py createsuperuser

# شروع سرور Django
python manage.py runserver
```

#### 2. نصب Frontend

```cmd
# باز کردن Command Prompt یا PowerShell جدید

# رفتن به پوشه frontend
cd frontend

# نصب dependencies
npm install

# ایجاد فایل .env
copy .env.example .env

# شروع سرور React
npm start
```

### Mac/Linux

#### 1. نصب Backend

```bash
# رفتن به پوشه backend
cd backend

# ایجاد محیط مجازی
python3 -m venv venv

# فعال کردن محیط
source venv/bin/activate

# نصب dependencies
pip install -r requirements.txt

# ایجاد فایل .env
cp .env.example .env

# راه‌اندازی پایگاه داده
python manage.py migrate

# ایجاد حساب مدیر
python manage.py createsuperuser

# شروع سرور
python manage.py runserver
```

#### 2. نصب Frontend

```bash
# باز کردن Terminal جدید

# رفتن به پوشه frontend
cd frontend

# نصب dependencies
npm install

# ایجاد فایل .env
cp .env.example .env

# شروع سرور React
npm start
```

## دسترسی به برنامه

بعد از شروع هر دو سرور:

- **Frontend**: http://localhost:3000
- **Backend Admin**: http://localhost:8000/admin
- **API**: http://localhost:8000/api/v1

## اطلاعات ورود پیش‌فرض

برای مرحله اول، از حسابی که در مرحله `createsuperuser` ایجاد کردید استفاده کنید.

## حل مشکلات

### مشکل: "ModuleNotFoundError: No module named 'django'"

**حل:**
```bash
# اطمینان از فعال بودن محیط مجازی
# سپس دوباره dependencies را نصب کنید:
pip install -r requirements.txt
```

### مشکل: "PostgreSQL connection refused"

**حل:**
1. PostgreSQL را نصب کنید
2. یک database جدید به نام `crm_system` ایجاد کنید
3. اطلاعات database را در فایل `.env` بروزرسانی کنید

### مشکل: "npm: command not found"

**حل:**
- Node.js را از https://nodejs.org دانلود و نصب کنید

## استفاده از Docker (اختیاری)

اگر Docker نصب دارید:

```bash
cd config
docker-compose up -d
```

سپس:
```bash
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser
```

## مراحل بعدی

1. **ورود به سیستم**: با حسابی که ایجاد کردید وارد شوید
2. **مشتریان**: برای شروع، چند مشتری اضافه کنید
3. **سفارشات**: سفارش‌های جدید را ایجاد کنید
4. **گزارشات**: آمار و تحلیل‌ها را مشاهده کنید

---

**نیاز به کمک؟** مستندات کامل را در [INSTALLATION.md](../INSTALLATION.md) بخوانید.
