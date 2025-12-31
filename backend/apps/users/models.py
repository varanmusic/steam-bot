"""
User models for authentication and user management.
"""

from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import EmailValidator


class CustomUser(AbstractUser):
    """
    Custom User model with additional fields for CRM system.
    """
    ROLE_CHOICES = [
        ('admin', 'مدیر سیستم'),
        ('manager', 'مدیر گروه'),
        ('specialist', 'کارشناس'),
        ('viewer', 'مشاهده‌کننده'),
    ]
    
    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='specialist',
        verbose_name='نقش'
    )
    
    department = models.CharField(
        max_length=100,
        blank=True,
        verbose_name='بخش'
    )
    
    mobile = models.CharField(
        max_length=20,
        blank=True,
        verbose_name='تلفن همراه'
    )
    
    is_active = models.BooleanField(
        default=True,
        verbose_name='فعال'
    )
    
    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name='تاریخ ایجاد'
    )
    
    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name='تاریخ به‌روزرسانی'
    )
    
    class Meta:
        verbose_name = 'کاربر'
        verbose_name_plural = 'کاربران'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.get_full_name()} ({self.get_role_display()})"
