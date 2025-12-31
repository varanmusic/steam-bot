# ساختار قاعدة البيانات

## نمودار رابطه (Entity Relationship Diagram)

```
┌─────────────────────┐
│   CustomUser        │
├─────────────────────┤
│ id (PK)             │
│ username            │
│ email               │
│ first_name          │
│ last_name           │
│ role                │
│ department          │
│ mobile              │
│ is_active           │
│ created_at          │
└─────────────────────┘
        │
        │ (ایجاد کننده)
        │
        ▼
┌─────────────────────────┐
│   Customer              │
├─────────────────────────┤
│ id (PK)                 │
│ name                    │
│ email                   │
│ phone                   │
│ mobile                  │
│ company                 │
│ address                 │
│ city                    │
│ country                 │
│ postal_code             │
│ status                  │
│ registration_date       │
│ last_contact_date       │
│ description             │
│ created_at              │
│ updated_at              │
└─────────────────────────┘
        │
        │ (1 تا N)
        │
        ▼
┌──────────────────────────┐      ┌─────────────────────────────┐
│   Order                  │      │   Message                   │
├──────────────────────────┤      ├─────────────────────────────┤
│ id (PK)                  │      │ id (PK)                     │
│ order_number             │      │ customer_id (FK)            │
│ customer_id (FK)         │      │ message_type                │
│ assigned_to_id (FK)      │      │ subject                     │
│ title                    │      │ content                     │
│ description              │      │ status                      │
│ status                   │      │ sent_by_id (FK)             │
│ priority                 │      │ scheduled_at                │
│ amount                   │      │ sent_at                     │
│ due_date                 │      │ created_at                  │
│ created_at               │      │ updated_at                  │
│ updated_at               │      └─────────────────────────────┘
│ completed_at             │
└──────────────────────────┘
        │
        │ (assigned_to)
        │
        ▼
    CustomUser

┌────────────────────────────┐
│   MessageTemplate           │
├────────────────────────────┤
│ id (PK)                    │
│ name                       │
│ template_type              │
│ subject                    │
│ content                    │
│ variables (JSON)           │
│ created_at                 │
│ updated_at                 │
└────────────────────────────┘

┌────────────────────────────┐
│   Report                   │
├────────────────────────────┤
│ id (PK)                    │
│ title                      │
│ report_type                │
│ description                │
│ created_by_id (FK)         │
│ start_date                 │
│ end_date                   │
│ filters (JSON)             │
│ data (JSON)                │
│ created_at                 │
│ updated_at                 │
└────────────────────────────┘
        │
        │ (created_by)
        │
        ▼
    CustomUser
```

## توضیح جداول

### 1. CustomUser (کاربران)
- ذخیره‌سازی اطلاعات کاربران سیستم
- نقش‌ها: admin, manager, specialist, viewer
- احراز هویت: JWT based

**Indexes:**
- username (UNIQUE)
- email (UNIQUE)

### 2. Customer (مشتریان)
- ذخیره‌سازی اطلاعات مشتریان
- وضعیت: active, inactive, blocked, suspended

**Indexes:**
- email (UNIQUE)
- status
- registration_date

### 3. Order (سفارشات)
- ذخیره‌سازی سفارشات مشتریان
- وضعیت: pending, processing, completed, cancelled, failed
- اولویت: low, medium, high, urgent

**Indexes:**
- order_number (UNIQUE)
- customer + status
- status
- created_date

### 4. Message (پیام‌ها)
- ذخیره‌سازی پیام‌های ارسالی
- انواع: email, sms, whatsapp, notification

**Indexes:**
- customer + status
- status
- created_at

### 5. MessageTemplate (الگوهای پیام)
- الگوهای قابل استفاده‌مجدد برای پیام‌ها
- متغیرهای قابل‌تعویض

### 6. Report (گزارشات)
- ذخیره‌سازی گزارشات تولید‌شده
- داده‌های JSON برای نمودارها و تحلیل‌ها

---

## ملاحظات مهم

1. **تاریخ و زمان**: تمام تاریخ‌ها به صورت میلادی ذخیره می‌شوند و در Frontend به تاریخ شمسی تبدیل می‌شوند
2. **رمزگذاری**: کلمات عبور به صورت hashed ذخیره می‌شوند
3. **Soft Delete**: حذف‌های سافت برای محفوظ‌کردن داده‌ها
4. **Audit Trail**: تمام تغییرات ثبت می‌شوند

---

**نسخه**: 1.0.0  
**تاریخ**: 31 دسامبر 1404
