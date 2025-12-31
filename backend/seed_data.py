#!/usr/bin/env python
"""
کد تحضیری لقاعدة البیانات - ایجاد نمونه‌های اولیه
"""

import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'crm_project.settings')
django.setup()

from django.contrib.auth import get_user_model
from apps.customers.models import Customer
from apps.orders.models import Order
from apps.messages.models import MessageTemplate

User = get_user_model()

def create_sample_data():
    """ایجاد داده‌های نمونه برای تست"""
    
    print("ایجاد کاربران...")
    # ایجاد سوپرکاربر
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser(
            username='admin',
            email='admin@crm.com',
            password='admin123456',
            first_name='مدیر',
            last_name='سیستم',
            role='admin'
        )
        print("✓ سوپرکاربر ایجاد شد (admin / admin123456)")
    
    # ایجاد کاربران عادی
    if not User.objects.filter(username='user1').exists():
        User.objects.create_user(
            username='user1',
            email='user1@crm.com',
            password='password123',
            first_name='علی',
            last_name='احمدی',
            role='specialist'
        )
        print("✓ کاربر عادی ایجاد شد (user1)")
    
    print("\nایجاد مشتریان نمونه...")
    # ایجاد مشتریان
    sample_customers = [
        {
            'name': 'شرکت پارس تکنولوژی',
            'email': 'info@parstech.ir',
            'phone': '02112345678',
            'mobile': '09121234567',
            'company': 'شرکت پارس تکنولوژی',
            'city': 'تهران',
            'status': 'active',
        },
        {
            'name': 'آقای علی رضایی',
            'email': 'ali.rezaei@gmail.com',
            'phone': '02187654321',
            'mobile': '09129876543',
            'company': 'شرکت بازرگانی رضایی',
            'city': 'اصفهان',
            'status': 'active',
        },
        {
            'name': 'دکتر محمد حسینی',
            'email': 'dr.hosseini@yahoo.com',
            'phone': '02166778899',
            'mobile': '09135555555',
            'company': 'کلینیک تخصصی',
            'city': 'شیراز',
            'status': 'active',
        },
    ]
    
    for customer_data in sample_customers:
        if not Customer.objects.filter(email=customer_data['email']).exists():
            Customer.objects.create(**customer_data)
            print(f"✓ مشتری '{customer_data['name']}' ایجاد شد")
    
    print("\nایجاد الگوهای پیام...")
    # ایجاد الگوهای پیام
    templates = [
        {
            'name': 'خوش‌آمدی مشتری جدید',
            'template_type': 'email',
            'subject': 'خوش‌آمدید به سیستم ما',
            'content': 'سلام {{name}},\n\nخوش‌آمدید به سیستم مدیریت ارتباط با مشتریان ما.\nاگر سؤالی دارید می‌توانید با ما تماس بگیرید.',
            'variables': ['name', 'email'],
        },
        {
            'name': 'تایید سفارش',
            'template_type': 'sms',
            'subject': '',
            'content': 'سفارش شما با شماره {{order_number}} ثبت شد. کد رهگیری: {{tracking_code}}',
            'variables': ['order_number', 'tracking_code'],
        },
    ]
    
    for template_data in templates:
        if not MessageTemplate.objects.filter(name=template_data['name']).exists():
            MessageTemplate.objects.create(**template_data)
            print(f"✓ الگوی '{template_data['name']}' ایجاد شد")
    
    print("\n✓ داده‌های نمونه با موفقیت ایجاد شدند!")
    print("\nنام کاربری: admin")
    print("کلمه عبور: admin123456")

if __name__ == '__main__':
    create_sample_data()
