from django.contrib import admin
from apps.customers.models import Customer


@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):
    fieldsets = (
        ('معلومات اساسی', {
            'fields': ('name', 'email', 'phone', 'mobile', 'company')
        }),
        ('آدرس', {
            'fields': ('address', 'city', 'country', 'postal_code')
        }),
        ('وضعیت و تاریخ‌ها', {
            'fields': ('status', 'registration_date', 'last_contact_date')
        }),
        ('توضیحات', {
            'fields': ('description',)
        }),
    )
    list_display = ('name', 'email', 'phone', 'company', 'status', 'registration_date')
    list_filter = ('status', 'country', 'registration_date')
    search_fields = ('name', 'email', 'phone', 'company')
    readonly_fields = ('registration_date', 'created_at', 'updated_at')
