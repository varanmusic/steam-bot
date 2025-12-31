from django.contrib import admin
from apps.orders.models import Order


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    fieldsets = (
        ('معلومات سفارش', {
            'fields': ('order_number', 'title', 'customer', 'assigned_to')
        }),
        ('جزئیات', {
            'fields': ('description', 'amount')
        }),
        ('وضعیت', {
            'fields': ('status', 'priority')
        }),
        ('تاریخ‌ها', {
            'fields': ('created_at', 'updated_at', 'due_date', 'completed_at')
        }),
    )
    list_display = ('order_number', 'title', 'customer', 'status', 'priority', 'created_at')
    list_filter = ('status', 'priority', 'created_at')
    search_fields = ('order_number', 'title', 'customer__name')
    readonly_fields = ('created_at', 'updated_at')
