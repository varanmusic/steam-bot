#!/bin/bash

# نصب ابزارهای مورد نیاز برای سیستم
echo "شروع نصب ابزارهای مورد نیاز..."

# بررسی نصب Python
if ! command -v python3 &> /dev/null; then
    echo "Python3 نصب نشده است. لطفا Python3 را نصب کنید."
    exit 1
fi

# بررسی نصب Node.js
if ! command -v node &> /dev/null; then
    echo "Node.js نصب نشده است. لطفا Node.js را نصب کنید."
    exit 1
fi

# بررسی نصب PostgreSQL
if ! command -v psql &> /dev/null; then
    echo "PostgreSQL نصب نشده است. لطفا PostgreSQL را نصب کنید."
    exit 1
fi

# نصب Backend Requirements
echo "نصب Django و کتابخانه‌های مورد نیاز..."
cd backend
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# راه‌اندازی پایگاه داده
echo "راه‌اندازی پایگاه داده..."
python manage.py migrate

# ساخت superuser
echo "ایجاد حساب مدیر..."
python manage.py createsuperuser

# بازگشت به دایرکتوری اصلی
cd ..

# نصب Frontend Requirements
echo "نصب React و کتابخانه‌های مورد نیاز..."
cd frontend
npm install
cd ..

echo "تمامی ابزارها با موفقیت نصب شدند!"
echo "برای شروع سرور:"
echo "Backend: cd backend && python manage.py runserver"
echo "Frontend: cd frontend && npm start"
