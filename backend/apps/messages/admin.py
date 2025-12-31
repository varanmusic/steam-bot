from django.contrib import admin
from apps.messages.models import Message, MessageTemplate


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    fieldsets = (
        ('معلومات پیام', {
            'fields': ('customer', 'message_type', 'subject', 'content')
        }),
        ('وضعیت', {
            'fields': ('status', 'sent_by')
        }),
        ('تاریخ‌ها', {
            'fields': ('created_at', 'updated_at', 'scheduled_at', 'sent_at')
        }),
    )
    list_display = ('customer', 'message_type', 'status', 'created_at', 'sent_at')
    list_filter = ('message_type', 'status', 'created_at')
    search_fields = ('subject', 'content', 'customer__name')
    readonly_fields = ('created_at', 'updated_at', 'sent_at')


@admin.register(MessageTemplate)
class MessageTemplateAdmin(admin.ModelAdmin):
    fieldsets = (
        ('معلومات الگو', {
            'fields': ('name', 'template_type', 'subject', 'content')
        }),
        ('متغیرها', {
            'fields': ('variables',)
        }),
    )
    list_display = ('name', 'template_type')
    list_filter = ('template_type',)
    search_fields = ('name', 'content')
    readonly_fields = ('created_at', 'updated_at')
