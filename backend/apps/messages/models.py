"""
Message models for automated messaging system.
"""

from django.db import models
from django.contrib.auth import get_user_model
from apps.customers.models import Customer

User = get_user_model()


class Message(models.Model):
    """
    Model for managing messages.
    """
    MESSAGE_TYPE_CHOICES = [
        ('email', 'ایمیل'),
        ('sms', 'پیامک'),
        ('whatsapp', 'واتس‌اپ'),
        ('notification', 'اطلاع‌رسانی'),
    ]
    
    STATUS_CHOICES = [
        ('draft', 'پیش‌نویس'),
        ('scheduled', 'برنامه‌ریزی شده'),
        ('sent', 'ارسال شده'),
        ('failed', 'ناموفق'),
        ('delivered', 'تحویل شده'),
    ]
    
    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE,
        related_name='messages',
        verbose_name='مشتری'
    )
    
    message_type = models.CharField(
        max_length=20,
        choices=MESSAGE_TYPE_CHOICES,
        verbose_name='نوع پیام'
    )
    
    subject = models.CharField(
        max_length=255,
        blank=True,
        verbose_name='موضوع'
    )
    
    content = models.TextField(
        verbose_name='محتوای پیام'
    )
    
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='draft',
        verbose_name='وضعیت'
    )
    
    sent_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='sent_messages',
        verbose_name='ارسال شده توسط'
    )
    
    scheduled_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='زمان برنامه‌ریزی'
    )
    
    sent_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name='زمان ارسال'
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
        verbose_name = 'پیام'
        verbose_name_plural = 'پیام‌ها'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['customer', 'status']),
            models.Index(fields=['status']),
            models.Index(fields=['-created_at']),
        ]
    
    def __str__(self):
        return f"{self.get_message_type_display()} به {self.customer.name}"


class MessageTemplate(models.Model):
    """
    Model for message templates.
    """
    TEMPLATE_TYPE_CHOICES = [
        ('email', 'ایمیل'),
        ('sms', 'پیامک'),
        ('whatsapp', 'واتس‌اپ'),
    ]
    
    name = models.CharField(
        max_length=255,
        verbose_name='نام الگو'
    )
    
    template_type = models.CharField(
        max_length=20,
        choices=TEMPLATE_TYPE_CHOICES,
        verbose_name='نوع الگو'
    )
    
    subject = models.CharField(
        max_length=255,
        blank=True,
        verbose_name='موضوع'
    )
    
    content = models.TextField(
        verbose_name='محتوای الگو'
    )
    
    variables = models.JSONField(
        default=list,
        blank=True,
        verbose_name='متغیرها'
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
        verbose_name = 'الگوی پیام'
        verbose_name_plural = 'الگوهای پیام'
        ordering = ['name']
    
    def __str__(self):
        return self.name
