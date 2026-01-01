import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Card, Row, Col, DatePicker } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { orderAPI, customerAPI } from '../api/endpoints';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState(null);
  const [statistics, setStatistics] = useState({});

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.list();
      // Ensure data is always an array
      const data = response.data;
      setOrders(Array.isArray(data) ? data : (data?.results || []));
    } catch (error) {
      message.error('خطا در بارگذاری سفارشات');
      setOrders([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await customerAPI.list();
      // Ensure data is always an array
      const data = response.data;
      setCustomers(Array.isArray(data) ? data : (data?.results || []));
    } catch (error) {
      console.error('Error fetching customers:', error);
      setCustomers([]); // Set empty array on error
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await orderAPI.statistics();
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchCustomers();
    fetchStatistics();
  }, []);

  const handleAddOrder = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditOrder = (order) => {
    setEditingId(order.id);
    form.setFieldsValue({
      ...order,
      due_date: order.due_date ? new Date(order.due_date) : null,
    });
    setIsModalVisible(true);
  };

  const handleDeleteOrder = async (id) => {
    try {
      await orderAPI.delete(id);
      message.success('سفارش حذف شد');
      fetchOrders();
    } catch (error) {
      message.error('خطا در حذف سفارش');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      if (editingId) {
        await orderAPI.update(editingId, values);
        message.success('سفارش به‌روزرسانی شد');
      } else {
        await orderAPI.create(values);
        message.success('سفارش اضافه شد');
      }
      setIsModalVisible(false);
      fetchOrders();
    } catch (error) {
      message.error('خطا در ذخیره اطلاعات');
    }
  };

  const columns = [
    {
      title: 'شماره سفارش',
      dataIndex: 'order_number',
      key: 'order_number',
    },
    {
      title: 'مشتری',
      dataIndex: 'customer_name',
      key: 'customer_name',
    },
    {
      title: 'عنوان',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'وضعیت',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = {
          pending: 'orange',
          processing: 'blue',
          completed: 'green',
          cancelled: 'red',
          failed: 'red',
        };
        return <span style={{ color: colors[status] }}>{status}</span>;
      },
    },
    {
      title: 'اولویت',
      dataIndex: 'priority',
      key: 'priority',
    },
    {
      title: 'مبلغ',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount) => (amount ? `${amount} ریال` : '-'),
    },
    {
      title: 'عملیات',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditOrder(record)}
          />
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteOrder(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ direction: 'rtl', fontFamily: "'Vazir', 'Arial', sans-serif" }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: "'Vazir', 'Arial', sans-serif", direction: 'rtl', textAlign: 'right' }}>
          مدیریت سفارشات
        </h1>
      </div>

      <Row gutter={16} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{statistics.total || 0}</div>
              <div style={{ color: '#999' }}>کل سفارشات</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#faad14' }}>
                {statistics.pending || 0}
              </div>
              <div style={{ color: '#999' }}>سفارشات منتظر</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
                {statistics.processing || 0}
              </div>
              <div style={{ color: '#999' }}>درحال پردازش</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                {statistics.completed || 0}
              </div>
              <div style={{ color: '#999' }}>تکمیل‌شده</div>
            </div>
          </Card>
        </Col>
      </Row>

      <Card style={{ marginBottom: '24px' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddOrder}
          style={{ marginBottom: '16px' }}
        >
          سفارش جدید
        </Button>

        <Table
          columns={columns}
          dataSource={orders}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingId ? 'ویرایش سفارش' : 'سفارش جدید'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        okText="ذخیره"
        cancelText="انصراف"
      >
        <Form form={form} layout="vertical" autoComplete="off">
          <Form.Item
            name="customer"
            label="مشتری"
            rules={[{ required: true, message: 'مشتری الزامی است' }]}
          >
            <Select
              placeholder="انتخاب مشتری"
              options={customers.map(c => ({ label: c.name, value: c.id }))}
            />
          </Form.Item>

          <Form.Item
            name="title"
            label="عنوان سفارش"
            rules={[{ required: true, message: 'عنوان الزامی است' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="description" label="توضیحات">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            name="status"
            label="وضعیت"
            initialValue="pending"
          >
            <Select
              options={[
                { label: 'منتظر', value: 'pending' },
                { label: 'درحال پردازش', value: 'processing' },
                { label: 'تکمیل‌شده', value: 'completed' },
                { label: 'لغو شده', value: 'cancelled' },
                { label: 'ناموفق', value: 'failed' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="priority"
            label="اولویت"
            initialValue="medium"
          >
            <Select
              options={[
                { label: 'پایین', value: 'low' },
                { label: 'متوسط', value: 'medium' },
                { label: 'بالا', value: 'high' },
                { label: 'فوری', value: 'urgent' },
              ]}
            />
          </Form.Item>

          <Form.Item name="amount" label="مبلغ">
            <Input type="number" />
          </Form.Item>

          <Form.Item name="due_date" label="تاریخ سررسید">
            <DatePicker />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default OrdersPage;
