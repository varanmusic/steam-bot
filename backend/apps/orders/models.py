"""
Order models for managing customer orders.
"""

from django.db import models
from django.contrib.auth import get_user_model
from apps.customers.models import Customer

User = get_user_model()


class Order(models.Model):
    """
    Model for managing customer orders.
    """
    STATUS_CHOICES = [
        ('pending', 'منتظر'),
        ('processing', 'در حال پردازش'),
        ('completed', 'تکمیل شده'),
        ('cancelled', 'لغو شده'),
        ('failed', 'ناموفق'),
    ]
    
    PRIORITY_CHOICES = [
        ('low', 'پایین'),
        ('medium', 'متوسط'),
        ('high', 'بالا'),
        ('urgent', 'فوری'),
    ]
    
    order_number = models.CharField(
        max_length=50,
        unique=True,
        verbose_name='شماره سفارش'
    )
    
    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE,
        related_name='orders',
        verbose_name='مشتری'
    )
    
    assigned_to = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='assigned_orders',
        verbose_name='اختصاص شده به'
    )
    
    title = models.CharField(
        max_length=255,
        verbose_name='عنوان سفارش'
    )
    
    description = models.TextField(
        blank=True,
        verbose_name='توضیحات'
    )
    
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending',
        verbose_name='وضعیت'
    )
    
    priority = models.CharField(
        max_length=20,
        choices=PRIORITY_CHOICES,
        default='medium',
        verbose_name='اولویت'
    )
    
    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True,
        verbose_name='مبلغ'
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name='ایجاد شده در'
    )
    
    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name='به‌روزرسانی شده در'
    )
    
    due_date = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='تاریخ سررسید'
    )
    
    completed_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='تاریخ تکمیل'
    )
    
    class Meta:
        verbose_name = 'سفارش'
        verbose_name_plural = 'سفارشات'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['customer', 'status']),
            models.Index(fields=['status']),
            models.Index(fields=['-created_at']),
        ]
    
    def __str__(self):
        return f"{self.order_number} - {self.customer.name}"
