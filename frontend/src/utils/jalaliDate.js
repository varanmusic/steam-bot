/**
 * تبدیل تاریخ میلادی به شمسی
 */
export const gregorianToJalali = (date) => {
  if (!date) return '';
  
  const d = new Date(date);
  const gy = d.getFullYear();
  const gm = d.getMonth() + 1;
  const gd = d.getDate();
  
  const g_d_n = 365 * gy + Math.floor((gy + 3) / 4) - Math.floor((gy + 99) / 100) + Math.floor((gy + 399) / 400) + gd;
  
  for (let i = 0; i < gm; ++i) {
    switch (i) {
      case 0:
      case 2:
      case 4:
      case 6:
      case 7:
      case 9:
      case 11:
        g_d_n += 31;
        break;
      case 1:
        g_d_n += (gy % 4 === 0 && (gy % 100 !== 0 || gy % 400 === 0)) ? 29 : 28;
        break;
      case 3:
      case 5:
      case 8:
      case 10:
        g_d_n += 30;
        break;
    }
  }

  const j_d_n = g_d_n - 79;
  const j_np = Math.floor(j_d_n / 12053);
  j_d_n %= 12053;

  const jy = 979 + 33 * j_np + 4 * Math.floor(j_d_n / 1461);
  j_d_n %= 1461;

  if (j_d_n > 365) {
    const jy2 = jy + Math.floor((j_d_n - 1) / 365);
    j_d_n = (j_d_n - 1) % 365;
  }

  const jm = j_d_n < 186 ? Math.floor(j_d_n / 31) + 1 : Math.floor((j_d_n - 186) / 30) + 7;
  const jd = (j_d_n < 186 ? (j_d_n % 31) + 1 : ((j_d_n - 186) % 30) + 1);

  return `${jy}/${String(jm).padStart(2, '0')}/${String(jd).padStart(2, '0')}`;
};

/**
 * تبدیل تاریخ میلادی به شمسی با ساعت
 */
export const formatJalaliDate = (date, includeTime = true) => {
  if (!date) return '';
  
  const d = new Date(date);
  const jalaliDate = gregorianToJalali(d);
  
  if (includeTime) {
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');
    return `${jalaliDate} ${hours}:${minutes}:${seconds}`;
  }
  
  return jalaliDate;
};

/**
 * نام ماه‌های فارسی
 */
const PERSIAN_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
];

/**
 * نام روزهای فارسی
 */
const PERSIAN_DAYS = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];

/**
 * دریافت نام ماه فارسی
 */
export const getPersianMonthName = (monthNumber) => {
  return PERSIAN_MONTHS[monthNumber - 1] || '';
};

/**
 * دریافت نام روز فارسی
 */
export const getPersianDayName = (dayNumber) => {
  return PERSIAN_DAYS[dayNumber] || '';
};
