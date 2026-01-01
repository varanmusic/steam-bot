import api from './axiosConfig';

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register/', data),
  login: (data) => api.post('/auth/login/', data),
  logout: (data) => api.post('/auth/logout/', data),
  getMe: () => api.get('/users/me/'),
  changePassword: (data) => api.put('/users/change_password/', data),
};

// Customer APIs
export const customerAPI = {
  list: (params) => api.get('/customers/', { params }),
  create: (data) => api.post('/customers/', data),
  retrieve: (id) => api.get(`/customers/${id}/`),
  update: (id, data) => api.put(`/customers/${id}/`, data),
  delete: (id) => api.delete(`/customers/${id}/`),
  updateStatus: (id, data) => api.patch(`/customers/${id}/update_status/`, data),
  statistics: () => api.get('/customers/statistics/'),
};

// Order APIs
export const orderAPI = {
  list: (params) => api.get('/orders/', { params }),
  create: (data) => api.post('/orders/', data),
  retrieve: (id) => api.get(`/orders/${id}/`),
  update: (id, data) => api.put(`/orders/${id}/`, data),
  delete: (id) => api.delete(`/orders/${id}/`),
  updateStatus: (id, data) => api.patch(`/orders/${id}/update_status/`, data),
  statistics: () => api.get('/orders/statistics/'),
};

// Report APIs
export const reportAPI = {
  list: (params) => api.get('/reports/', { params }),
  create: (data) => api.post('/reports/', data),
  retrieve: (id) => api.get(`/reports/${id}/`),
  update: (id, data) => api.put(`/reports/${id}/`, data),
  delete: (id) => api.delete(`/reports/${id}/`),
  customerSummary: () => api.get('/reports/customer_summary/'),
  orderSummary: () => api.get('/reports/order_summary/'),
};

// Message APIs
export const messageAPI = {
  list: (params) => api.get('/messages/', { params }),
  create: (data) => api.post('/messages/', data),
  retrieve: (id) => api.get(`/messages/${id}/`),
  update: (id, data) => api.put(`/messages/${id}/`, data),
  delete: (id) => api.delete(`/messages/${id}/`),
  send: (id) => api.post(`/messages/${id}/send/`),
};

// WhatsApp APIs
export const whatsappAPI = {
  status: () => api.get('/whatsapp/status/'),
  initialize: () => api.post('/whatsapp/initialize/'),
  connect: (data) => api.post('/whatsapp/connect/', data),
  disconnect: () => api.post('/whatsapp/disconnect/'),
  qrCode: () => api.get('/whatsapp/qr_code/'),
  testConnection: () => api.post('/whatsapp/test_connection/'),
  getChats: () => api.get('/whatsapp/chats/'),
  sendMessage: (data) => api.post('/whatsapp/send_message/', data),
};