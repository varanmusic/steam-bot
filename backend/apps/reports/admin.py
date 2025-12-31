from django.contrib import admin
from apps.reports.models import Report


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    fieldsets = (
        ('معلومات گزارش', {
            'fields': ('title', 'report_type', 'description', 'created_by')
        }),
        ('تاریخ‌ها', {
            'fields': ('start_date', 'end_date')
        }),
        ('داده‌ها', {
            'fields': ('filters', 'data')
        }),
    )
    list_display = ('title', 'report_type', 'created_by', 'created_at')
    list_filter = ('report_type', 'created_at')
    search_fields = ('title', 'description')
    readonly_fields = ('created_at', 'updated_at')
