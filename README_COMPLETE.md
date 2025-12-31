# CRM System - نظام مدیریت ارتباط با مشتریان

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Status](https://img.shields.io/badge/status-production--ready-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 📋 نظرة عامة

**سیستم مدیریت ارتباط با مشتریان (CRM) کامل و حرفه‌ای** با رابط کاربری فارسی و راست‌چین، مصمم برای مدیریت مشتریان، سفارشات، گزارشات و پیام‌های خودکار.

## ✨ الميزات الرئيسية

### 🎯 إدارة شاملة
- ✅ **مدیریت مشتریان**: ثبت، تحدیث، حذف و فیلتر
- ✅ **مدیریت سفارشات**: تتبع و تحدیث الحالة
- ✅ **نمودارات و گزارشات**: تحلیلات بصریة
- ✅ **نظام الرسائل**: رسائل خودکار وموثقة

### 🌐 واجهة مستخدم حديثة
- ✅ **فارسية كاملة**: جميع النصوص بالفارسية
- ✅ **راست‌چين**: تطبيق كامل لـ RTL
- ✅ **تاریخ شمسی**: دعم تاریخ إيران الكامل
- ✅ **ريسبونسيف**: مثالي للجوال والسطح

### 🔒 أمان عالي
- ✅ **JWT Authentication**: مصادقة آمنة
- ✅ **Encryption**: تشفير البيانات
- ✅ **CORS Protection**: حماية من الهجمات
- ✅ **SQL Injection Prevention**: حماية من SQL

### 📊 تكنولوجيا متقدمة
- ✅ **Django 4.2**: Backend قوي
- ✅ **React 18**: Frontend حديث
- ✅ **PostgreSQL**: قاعدة بيانات موثوقة
- ✅ **Docker**: نشر سهل وآمن

## 📁 ساختار المشروع

```
crm-system/
├── backend/                    # Django Backend
│   ├── apps/
│   │   ├── users/             # نظام المستخدمين
│   │   ├── customers/         # إدارة العملاء
│   │   ├── orders/            # إدارة الطلبات
│   │   ├── reports/           # نظام التقارير
│   │   └── messages/          # نظام الرسائل
│   ├── crm_project/           # إعدادات Django
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/                   # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # مكونات React
│   │   ├── pages/             # الصفحات الرئيسية
│   │   ├── api/               # واجهات API
│   │   ├── redux/             # إدارة الحالة
│   │   ├── utils/             # دوال مساعدة
│   │   └── styles/            # ملفات CSS
│   ├── package.json
│   └── Dockerfile
│
├── config/
│   ├── docker-compose.yml
│   └── setup.sh
│
└── Documentation/
    ├── README.md              # التوثيق الرئيسي
    ├── QUICKSTART.md          # دليل البدء السريع
    ├── INSTALLATION.md        # تعليمات التثبيت
    └── DATABASE_STRUCTURE.md  # نمودار القاعدة
```

## 🚀 البدء السريع

### مع Docker (الطريقة الأسهل)

```bash
# 1. استنساخ المستودع
git clone <repository-url>
cd crm-system

# 2. تشغيل جميع الخدمات
docker-compose up -d

# 3. تنفيذ المهام الأولية
docker-compose exec backend python manage.py migrate
docker-compose exec backend python manage.py createsuperuser

# 4. الدخول إلى التطبيق
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000/api/v1
# Admin Panel: http://localhost:8000/admin
```

### بدون Docker (تثبيت محلي)

#### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

#### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## 📚 التوثيق الكاملة

| الملف | الوصف |
|------|--------|
| [README_FA.md](./README_FA.md) | توثيق كاملة بالفارسية |
| [QUICKSTART.md](./QUICKSTART.md) | دليل البدء السريع |
| [INSTALLATION.md](./INSTALLATION.md) | تعليمات التثبيت التفصيلية |
| [DATABASE_STRUCTURE.md](./DATABASE_STRUCTURE.md) | نمودار قاعدة البيانات |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | ملخص المشروع الكامل |

## 🔌 API Endpoints

### المصادقة
```
POST   /auth/register/          # تسجيل مستخدم جديد
POST   /auth/login/             # دخول المستخدم
POST   /auth/logout/            # خروج المستخدم
GET    /users/me/               # الحصول على بيانات المستخدم
```

### العملاء
```
GET    /customers/              # الحصول على قائمة العملاء
POST   /customers/              # إنشاء عميل جديد
GET    /customers/{id}/         # الحصول على بيانات العميل
PUT    /customers/{id}/         # تحديث بيانات العميل
DELETE /customers/{id}/         # حذف العميل
PATCH  /customers/{id}/update_status/  # تغيير حالة العميل
GET    /customers/statistics/   # إحصائيات العملاء
```

### الطلبات
```
GET    /orders/                 # قائمة الطلبات
POST   /orders/                 # إنشاء طلب جديد
GET    /orders/{id}/            # بيانات الطلب
PUT    /orders/{id}/            # تحديث الطلب
DELETE /orders/{id}/            # حذف الطلب
PATCH  /orders/{id}/update_status/    # تغيير حالة الطلب
GET    /orders/statistics/      # إحصائيات الطلبات
```

### التقارير
```
GET    /reports/                # قائمة التقارير
POST   /reports/                # إنشاء تقرير جديد
GET    /reports/customer_summary/     # ملخص العملاء
GET    /reports/order_summary/        # ملخص الطلبات
```

### الرسائل
```
GET    /messages/               # قائمة الرسائل
POST   /messages/               # إنشاء رسالة جديدة
POST   /messages/{id}/send/     # إرسال رسالة
```

## 🔐 الأمان والخصوصية

- 🔒 **JWT Tokens**: مصادقة آمنة وموثوقة
- 🔐 **Bcrypt Hashing**: تشفير كلمات المرور
- 🛡️ **CSRF Protection**: حماية من هجمات CSRF
- 🚫 **SQL Injection Protection**: فحص معاملات SQL
- 📡 **CORS**: تحكم في الدخول الخارجي
- 🔒 **SSL/TLS Ready**: جاهز لـ HTTPS في الإنتاج

## 🔄 الخطوات التالية المقترحة

- [ ] إضافة اختبارات وحدة (Unit Tests)
- [ ] إضافة اختبارات التكامل (Integration Tests)
- [ ] تحسين الرسوم البيانية
- [ ] إضافة الإشعارات الفورية (WebSockets)
- [ ] نشر على السحابة (AWS/Azure/GCP)
- [ ] إضافة CI/CD Pipeline
- [ ] تحسين الأداء (Caching)
- [ ] إضافة Analytics

## 🤝 المساهمة

نرحب بمساهماتكم! يرجى اتباع الخطوات:

1. Fork المشروع
2. إنشاء فرع للميزة الجديدة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📝 الترخيص

هذا المشروع مرخص تحت رخصة MIT - انظر ملف [LICENSE](./LICENSE) للتفاصيل.

## 📞 الدعم والتواصل

- 📧 البريد الإلكتروني: [support@crm.local]
- 📱 موقعنا الإلكتروني: [https://crm.local]
- 💬 الدعم الفني: [GitHub Issues]

## 👥 الفريق

**Salman AI Team** - فريق متخصص في تطوير الحلول الذكية

## 🙏 شكر خاص

شكراً لاستخدام نظام CRM الخاص بنا. نأمل أن يساعدك في إدارة عملائك بكفاءة أعلى.

---

**الإصدار**: 1.0.0  
**آخر تحديث**: 31 دسامبر 1404 (2025-12-31)  
**الحالة**: ✅ جاهز للإنتاج

<div align="center">

### ⭐ إذا أعجبك المشروع، لا تنسى إضافة النجمة! ⭐

</div>
