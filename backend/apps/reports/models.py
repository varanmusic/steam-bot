"""
Report models for generating reports and analytics.
"""

from django.db import models
from django.contrib.auth import get_user_model
from apps.customers.models import Customer
from apps.orders.models import Order

User = get_user_model()


class Report(models.Model):
    """
    Model for managing reports.
    """
    REPORT_TYPE_CHOICES = [
        ('customer_summary', 'خلاصه مشتریان'),
        ('order_summary', 'خلاصه سفارشات'),
        ('performance', 'گزارش عملکرد'),
        ('sales', 'گزارش فروش'),
        ('custom', 'گزارش سفارشی'),
    ]
    
    title = models.CharField(
        max_length=255,
        verbose_name='عنوان گزارش'
    )
    
    report_type = models.CharField(
        max_length=50,
        choices=REPORT_TYPE_CHOICES,
        verbose_name='نوع گزارش'
    )
    
    description = models.TextField(
        blank=True,
        verbose_name='توضیحات'
    )
    
    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_reports',
        verbose_name='ایجاد شده توسط'
    )
    
    start_date = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='تاریخ شروع'
    )
    
    end_date = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='تاریخ پایان'
    )
    
    filters = models.JSONField(
        default=dict,
        blank=True,
        verbose_name='فیلترها'
    )
    
    data = models.JSONField(
        default=dict,
        blank=True,
        verbose_name='داده‌های گزارش'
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
        verbose_name = 'گزارش'
        verbose_name_plural = 'گزارشات'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['report_type']),
            models.Index(fields=['-created_at']),
        ]
    
    def __str__(self):
        return self.title
