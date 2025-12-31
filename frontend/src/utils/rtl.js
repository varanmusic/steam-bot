/**
 * RTL Support برای تمام اجزا
 */

export const rtlStyle = {
  direction: 'rtl',
  textAlign: 'right',
};

export const rtlClass = 'rtl';

/**
 * تنظیم دستور RTL
 */
export const setRTLDirection = () => {
  document.documentElement.setAttribute('dir', 'rtl');
  document.documentElement.lang = 'fa-IR';
  document.body.style.direction = 'rtl';
  document.body.style.textAlign = 'right';
};

/**
 * رنگ‌های پایه سیستم
 */
export const colors = {
  primary: '#1890ff',
  success: '#52c41a',
  warning: '#faad14',
  error: '#f5222d',
  info: '#1890ff',
  secondary: '#722ed1',
};
