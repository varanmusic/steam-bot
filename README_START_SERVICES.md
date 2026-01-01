# راهنمای راه‌اندازی کامل سیستم CRM

## 🚀 راه‌اندازی سریع (یک کلیک!)

برای راه‌اندازی تمام سرویس‌ها به صورت همزمان:

### Windows:
```
دوبار کلیک کنید روی: START_ALL_SERVICES.bat
```

این فایل به صورت خودکار:
- ✅ Python و Node.js را بررسی می‌کند
- ✅ وابستگی‌های نصب نشده را نصب می‌کند
- ✅ Backend Django را راه‌اندازی می‌کند (پورت 8000)
- ✅ Frontend React را راه‌اندازی می‌کند (پورت 3000)
- ✅ WhatsApp Service را راه‌اندازی می‌کند (پورت 3001)

هر سرویس در یک پنجره جداگانه باز می‌شود.

## 🛑 توقف سرویس‌ها

برای توقف تمام سرویس‌ها:
```
دوبار کلیک کنید روی: STOP_ALL_SERVICES.bat
```

یا به صورت دستی:
- هر پنجره سرویس را ببندید
- یا از Task Manager فرآیندها را متوقف کنید

## 📋 سرویس‌های سیستم

| سرویس | پورت | آدرس | توضیحات |
|-------|------|------|---------|
| **Frontend React** | 3000 | http://localhost:3000 | رابط کاربری اصلی |
| **Backend Django** | 8000 | http://localhost:8000 | API و Admin Panel |
| **WhatsApp Service** | 3001 | http://localhost:3001 | سرویس واتساپ |

## 🔍 بررسی وضعیت سرویس‌ها

### بررسی Backend:
```
http://localhost:8000/api/v1/
```

### بررسی Frontend:
```
http://localhost:3000
```

### بررسی WhatsApp Service:
```
http://localhost:3001/api/status
```

## ⚠️ مشکلات رایج

### مشکل: "Python نصب نشده است"
**حل:**
- Python را از https://www.python.org/ دانلود و نصب کنید
- هنگام نصب، گزینه "Add Python to PATH" را فعال کنید

### مشکل: "Node.js نصب نشده است"
**حل:**
- Node.js را از https://nodejs.org/ دانلود و نصب کنید
- نسخه LTS را انتخاب کنید

### مشکل: "پورت در حال استفاده است"
**حل:**
- ممکن است سرویس قبلاً در حال اجرا باشد
- فایل `STOP_ALL_SERVICES.bat` را اجرا کنید
- یا برنامه دیگری از آن پورت استفاده می‌کند

### مشکل: "وابستگی‌ها نصب نشده"
**حل:**
- اسکریپت به صورت خودکار وابستگی‌ها را نصب می‌کند
- اگر خطا داد، به صورت دستی:
  ```cmd
  cd backend
  python -m venv venv
  venv\Scripts\activate
  pip install -r requirements.txt
  
  cd ..\frontend
  npm install
  
  cd ..\whatsapp-service
  npm install
  ```

## 📝 راه‌اندازی دستی (در صورت نیاز)

اگر می‌خواهید سرویس‌ها را به صورت جداگانه راه‌اندازی کنید:

### 1. Backend Django:
```cmd
cd backend
venv\Scripts\activate
python manage.py runserver
```

### 2. Frontend React:
```cmd
cd frontend
npm start
```

### 3. WhatsApp Service:
```cmd
cd whatsapp-service
npm start
```

## 🎯 بعد از راه‌اندازی

1. ✅ تمام سرویس‌ها باید در حال اجرا باشند
2. ✅ به http://localhost:3000 بروید
3. ✅ وارد سیستم شوید
4. ✅ به صفحه تنظیمات بروید
5. ✅ روی "ایجاد QR Code" کلیک کنید
6. ✅ QR Code را با واتساپ موبایل اسکن کنید

## 💡 نکات مهم

- **همیشه از `START_ALL_SERVICES.bat` استفاده کنید** - این اطمینان می‌دهد همه چیز به درستی راه‌اندازی می‌شود
- **پنجره‌های سرویس را نبندید** - برای توقف از `STOP_ALL_SERVICES.bat` استفاده کنید
- **اولین بار ممکن است کمی طول بکشد** - وابستگی‌ها باید نصب شوند
- **اگر خطایی دیدید** - لاگ‌های هر پنجره را بررسی کنید

## 🔧 تنظیمات پیشرفته

اگر نیاز به تغییر پورت‌ها دارید:

### Backend (Django):
فایل `backend/run_server.bat` را ویرایش کنید:
```bat
python manage.py runserver 0.0.0.0:8000
```

### Frontend (React):
فایل `.env` در پوشه `frontend` را ویرایش کنید:
```
PORT=3000
REACT_APP_API_URL=http://localhost:8000/api/v1
```

### WhatsApp Service:
فایل `whatsapp-service/server.js` را ویرایش کنید:
```javascript
const PORT = process.env.PORT || 3001;
```

و در `backend/crm_project/settings.py`:
```python
WHATSAPP_SERVICE_URL = 'http://localhost:3001'
```

---

**سوال یا مشکل دارید؟** فایل‌های README دیگر را بررسی کنید یا لاگ‌های سرویس‌ها را مطالعه کنید.

