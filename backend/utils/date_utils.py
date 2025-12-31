"""
Utility functions for date conversion and Persian calendar support.
"""

from datetime import datetime
import jdatetime


def gregorian_to_jalali(gregorian_date):
    """
    Convert Gregorian date to Jalali (Persian/Shamsi) date.
    
    Args:
        gregorian_date: datetime object
        
    Returns:
        jdatetime object
    """
    if isinstance(gregorian_date, datetime):
        return jdatetime.datetime.fromgregorian(
            year=gregorian_date.year,
            month=gregorian_date.month,
            day=gregorian_date.day,
            hour=gregorian_date.hour,
            minute=gregorian_date.minute,
            second=gregorian_date.second
        )
    return jdatetime.date.fromgregorian(
        year=gregorian_date.year,
        month=gregorian_date.month,
        day=gregorian_date.day
    )


def jalali_to_gregorian(jalali_date):
    """
    Convert Jalali (Persian/Shamsi) date to Gregorian date.
    
    Args:
        jalali_date: jdatetime object
        
    Returns:
        datetime object
    """
    g_date = jalali_date.togregorian()
    return g_date


def format_jalali_date(gregorian_date, format_str='%y/%m/%d'):
    """
    Format date as Jalali date string.
    
    Args:
        gregorian_date: datetime object
        format_str: format string for jdatetime
        
    Returns:
        Formatted Jalali date string
    """
    jalali_date = gregorian_to_jalali(gregorian_date)
    return jalali_date.strftime(format_str)


def get_current_jalali_date():
    """
    Get current date in Jalali calendar.
    
    Returns:
        Current Jalali date string
    """
    now = datetime.now()
    return format_jalali_date(now, '%Y/%m/%d %H:%M:%S')


# Persian month names
PERSIAN_MONTHS = {
    1: 'فروردین',
    2: 'اردیبهشت',
    3: 'خرداد',
    4: 'تیر',
    5: 'مرداد',
    6: 'شهریور',
    7: 'مهر',
    8: 'آبان',
    9: 'آذر',
    10: 'دی',
    11: 'بهمن',
    12: 'اسفند',
}

# Persian day names
PERSIAN_DAYS = {
    0: 'شنبه',
    1: 'یکشنبه',
    2: 'دوشنبه',
    3: 'سه‌شنبه',
    4: 'چهارشنبه',
    5: 'پنج‌شنبه',
    6: 'جمعه',
}


def get_persian_month_name(month_number):
    """Get Persian month name."""
    return PERSIAN_MONTHS.get(month_number, '')


def get_persian_day_name(day_number):
    """Get Persian day name."""
    return PERSIAN_DAYS.get(day_number, '')
