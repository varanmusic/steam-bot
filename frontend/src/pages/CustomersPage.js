import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, message, Card, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { customerAPI } from '../api/endpoints';
import { formatJalaliDate } from '../utils/jalaliDate';

const CustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState(null);
  const [statistics, setStatistics] = useState({});

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await customerAPI.list();
      // Ensure data is always an array
      const data = response.data;
      setCustomers(Array.isArray(data) ? data : (data?.results || []));
    } catch (error) {
      message.error('خطا در بارگذاری مشتریان');
      setCustomers([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await customerAPI.statistics();
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  useEffect(() => {
    fetchCustomers();
    fetchStatistics();
  }, []);

  const handleAddCustomer = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditCustomer = (customer) => {
    setEditingId(customer.id);
    form.setFieldsValue(customer);
    setIsModalVisible(true);
  };

  const handleDeleteCustomer = async (id) => {
    try {
      await customerAPI.delete(id);
      message.success('مشتری حذف شد');
      fetchCustomers();
    } catch (error) {
      message.error('خطا در حذف مشتری');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      if (editingId) {
        await customerAPI.update(editingId, values);
        message.success('مشتری به‌روزرسانی شد');
      } else {
        await customerAPI.create(values);
        message.success('مشتری اضافه شد');
      }
      setIsModalVisible(false);
      fetchCustomers();
    } catch (error) {
      message.error('خطا در ذخیره اطلاعات');
    }
  };

  const columns = [
    {
      title: 'نام',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'ایمیل',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'تلفن',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'شرکت',
      dataIndex: 'company',
      key: 'company',
    },
    {
      title: 'وضعیت',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = {
          active: 'green',
          inactive: 'gray',
          blocked: 'red',
          suspended: 'orange',
        };
        return <span style={{ color: colors[status] }}>{status}</span>;
      },
    },
    {
      title: 'تاریخ ثبت',
      dataIndex: 'registration_date',
      key: 'registration_date',
      render: (date) => formatJalaliDate(date, false),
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
            onClick={() => handleEditCustomer(record)}
          />
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteCustomer(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ direction: 'rtl', fontFamily: "'Vazir', 'Arial', sans-serif" }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: "'Vazir', 'Arial', sans-serif", direction: 'rtl', textAlign: 'right' }}>
          مدیریت مشتریان
        </h1>
      </div>

      <Row gutter={16} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{statistics.total || 0}</div>
              <div style={{ color: '#999' }}>کل مشتریان</div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#52c41a' }}>
                {statistics.active || 0}
              </div>
              <div style={{ color: '#999' }}>مشتریان فعال</div>
            </div>
          </Card>
        </Col>
      </Row>

      <Card style={{ marginBottom: '24px' }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddCustomer}
          style={{ marginBottom: '16px' }}
        >
          مشتری جدید
        </Button>

        <Table
          columns={columns}
          dataSource={customers}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingId ? 'ویرایش مشتری' : 'مشتری جدید'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        okText="ذخیره"
        cancelText="انصراف"
        direction="rtl"
      >
        <Form form={form} layout="vertical" autoComplete="off">
          <Form.Item
            name="name"
            label="نام مشتری"
            rules={[{ required: true, message: 'نام مشتری الزامی است' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="ایمیل"
            rules={[{ required: true, type: 'email', message: 'ایمیل معتبر نیست' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="تلفن"
            rules={[{ required: true, message: 'تلفن الزامی است' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="mobile" label="موبایل">
            <Input />
          </Form.Item>

          <Form.Item name="company" label="شرکت">
            <Input />
          </Form.Item>

          <Form.Item name="address" label="آدرس">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item name="city" label="شهر">
            <Input />
          </Form.Item>

          <Form.Item
            name="status"
            label="وضعیت"
            initialValue="active"
          >
            <Select
              options={[
                { label: 'فعال', value: 'active' },
                { label: 'غیرفعال', value: 'inactive' },
                { label: 'مسدود', value: 'blocked' },
                { label: 'تعلیق شده', value: 'suspended' },
              ]}
            />
          </Form.Item>

          <Form.Item name="description" label="توضیحات">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CustomersPage;
