"""
Customer models for customer management.
"""

from django.db import models
from django.core.validators import URLValidator, EmailValidator


class Customer(models.Model):
    """
    Model for managing customers.
    """
    STATUS_CHOICES = [
        ('active', 'فعال'),
        ('inactive', 'غیرفعال'),
        ('blocked', 'مسدود'),
        ('suspended', 'تعلیق شده'),
    ]
    
    name = models.CharField(
        max_length=255,
        verbose_name='نام مشتری'
    )
    
    email = models.EmailField(
        unique=True,
        verbose_name='ایمیل'
    )
    
    phone = models.CharField(
        max_length=20,
        verbose_name='شماره تلفن'
    )
    
    mobile = models.CharField(
        max_length=20,
        blank=True,
        verbose_name='شماره موبایل'
    )
    
    company = models.CharField(
        max_length=255,
        blank=True,
        verbose_name='نام شرکت'
    )
    
    address = models.TextField(
        blank=True,
        verbose_name='آدرس'
    )
    
    city = models.CharField(
        max_length=100,
        blank=True,
        verbose_name='شهر'
    )
    
    country = models.CharField(
        max_length=100,
        default='ایران',
        verbose_name='کشور'
    )
    
    postal_code = models.CharField(
        max_length=20,
        blank=True,
        verbose_name='کد پستی'
    )
    
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='active',
        verbose_name='وضعیت'
    )
    
    registration_date = models.DateTimeField(
        auto_now_add=True,
        verbose_name='تاریخ ثبت'
    )
    
    last_contact_date = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='آخرین تماس'
    )
    
    description = models.TextField(
        blank=True,
        verbose_name='توضیحات'
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name='ایجاد شده در'
    )
    
    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name='به‌روزرسانی شده در'
    )
    
    class Meta:
        verbose_name = 'مشتری'
        verbose_name_plural = 'مشتریان'
        ordering = ['-registration_date']
        indexes = [
            models.Index(fields=['email']),
            models.Index(fields=['status']),
            models.Index(fields=['-registration_date']),
        ]
    
    def __str__(self):
        return self.name
