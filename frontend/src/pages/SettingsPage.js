import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Switch,
  Divider,
  message,
  Space,
  Typography,
  Alert,
  Tabs,
  InputNumber,
  Select,
} from 'antd';
import {
  WhatsAppOutlined,
  SaveOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
} from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const SettingsPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [whatsappStatus, setWhatsappStatus] = useState('disconnected');

  useEffect(() => {
    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem('whatsapp_settings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        form.setFieldsValue(settings);
        setWhatsappStatus(settings.connected ? 'connected' : 'disconnected');
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    }
  }, [form]);

  const handleSave = async (values) => {
    setLoading(true);
    try {
      // Save to localStorage (in production, this would be saved to backend)
      localStorage.setItem('whatsapp_settings', JSON.stringify({
        ...values,
        connected: whatsappStatus === 'connected',
      }));
      message.success('تنظیمات با موفقیت ذخیره شد');
    } catch (error) {
      message.error('خطا در ذخیره تنظیمات');
    } finally {
      setLoading(false);
    }
  };

  const handleConnectWhatsApp = async () => {
    setLoading(true);
    try {
      // Simulate WhatsApp connection
      await new Promise(resolve => setTimeout(resolve, 2000));
      setWhatsappStatus('connected');
      message.success('واتساپ با موفقیت متصل شد');
    } catch (error) {
      message.error('خطا در اتصال به واتساپ');
      setWhatsappStatus('disconnected');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnectWhatsApp = async () => {
    setLoading(true);
    try {
      // Simulate WhatsApp disconnection
      await new Promise(resolve => setTimeout(resolve, 1000));
      setWhatsappStatus('disconnected');
      message.success('واتساپ قطع شد');
    } catch (error) {
      message.error('خطا در قطع اتصال');
    } finally {
      setLoading(false);
    }
  };

  const tabItems = [
    {
      key: 'whatsapp',
      label: (
        <span>
          <WhatsAppOutlined /> واتساپ
        </span>
      ),
      children: (
        <div>
          <Card>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div>
                <Title level={4}>تنظیمات اتصال واتساپ</Title>
                <Paragraph>
                  برای اتصال به واتساپ، از API Key و شماره تلفن خود استفاده کنید.
                </Paragraph>
              </div>

              {whatsappStatus === 'connected' ? (
                <Alert
                  message="واتساپ متصل است"
                  description="اتصال شما به واتساپ فعال است و می‌توانید پیام‌ها را ارسال کنید."
                  type="success"
                  icon={<CheckCircleOutlined />}
                  showIcon
                />
              ) : (
                <Alert
                  message="واتساپ متصل نیست"
                  description="لطفاً برای استفاده از قابلیت ارسال پیام، ابتدا به واتساپ متصل شوید."
                  type="warning"
                  icon={<CloseCircleOutlined />}
                  showIcon
                />
              )}

              <Form
                form={form}
                layout="vertical"
                onFinish={handleSave}
                initialValues={{
                  whatsapp_api_key: '',
                  whatsapp_phone_number: '',
                  whatsapp_instance_id: '',
                  whatsapp_api_url: 'https://api.whatsapp.com',
                  auto_reply_enabled: false,
                  auto_reply_message: '',
                  webhook_url: '',
                }}
              >
                <Form.Item
                  name="whatsapp_api_key"
                  label="API Key واتساپ"
                  rules={[{ required: true, message: 'API Key الزامی است' }]}
                >
                  <Input.Password
                    placeholder="API Key خود را وارد کنید"
                    addonBefore="API Key"
                  />
                </Form.Item>

                <Form.Item
                  name="whatsapp_phone_number"
                  label="شماره تلفن واتساپ"
                  rules={[
                    { required: true, message: 'شماره تلفن الزامی است' },
                    { pattern: /^[0-9]+$/, message: 'شماره تلفن باید عدد باشد' },
                  ]}
                >
                  <Input
                    placeholder="مثال: 989123456789"
                    addonBefore="+"
                    maxLength={15}
                  />
                </Form.Item>

                <Form.Item
                  name="whatsapp_instance_id"
                  label="Instance ID"
                  rules={[{ required: true, message: 'Instance ID الزامی است' }]}
                >
                  <Input placeholder="Instance ID خود را وارد کنید" />
                </Form.Item>

                <Form.Item
                  name="whatsapp_api_url"
                  label="URL API واتساپ"
                >
                  <Input placeholder="https://api.whatsapp.com" />
                </Form.Item>

                <Divider>تنظیمات پاسخ خودکار</Divider>

                <Form.Item
                  name="auto_reply_enabled"
                  label="فعال‌سازی پاسخ خودکار"
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>

                <Form.Item
                  name="auto_reply_message"
                  label="پیام پاسخ خودکار"
                  dependencies={['auto_reply_enabled']}
                >
                  <TextArea
                    rows={4}
                    placeholder="پیام پاسخ خودکار را وارد کنید..."
                    disabled={!form.getFieldValue('auto_reply_enabled')}
                  />
                </Form.Item>

                <Form.Item
                  name="webhook_url"
                  label="Webhook URL"
                  tooltip="URL برای دریافت اطلاع‌رسانی از واتساپ"
                >
                  <Input placeholder="https://your-domain.com/webhook/whatsapp" />
                </Form.Item>

                <Form.Item>
                  <Space>
                    <Button
                      type="primary"
                      htmlType="submit"
                      icon={<SaveOutlined />}
                      loading={loading}
                    >
                      ذخیره تنظیمات
                    </Button>
                    {whatsappStatus === 'connected' ? (
                      <Button
                        danger
                        onClick={handleDisconnectWhatsApp}
                        loading={loading}
                      >
                        قطع اتصال
                      </Button>
                    ) : (
                      <Button
                        type="default"
                        onClick={handleConnectWhatsApp}
                        loading={loading}
                        icon={<WhatsAppOutlined />}
                      >
                        اتصال به واتساپ
                      </Button>
                    )}
                  </Space>
                </Form.Item>
              </Form>
            </Space>
          </Card>
        </div>
      ),
    },
    {
      key: 'general',
      label: 'عمومی',
      children: (
        <Card>
          <Form layout="vertical" onFinish={handleSave}>
            <Form.Item
              name="system_name"
              label="نام سیستم"
              initialValue="سیستم مدیریت ارتباط با مشتریان"
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="timezone"
              label="منطقه زمانی"
              initialValue="Asia/Tehran"
            >
              <Select>
                <Select.Option value="Asia/Tehran">تهران (GMT+3:30)</Select.Option>
                <Select.Option value="UTC">UTC (GMT+0)</Select.Option>
                <Select.Option value="America/New_York">نیویورک (GMT-5)</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="language"
              label="زبان"
              initialValue="fa"
            >
              <Select>
                <Select.Option value="fa">فارسی</Select.Option>
                <Select.Option value="en">English</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="items_per_page"
              label="تعداد آیتم در هر صفحه"
              initialValue={20}
            >
              <InputNumber min={10} max={100} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                ذخیره
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'notifications',
      label: 'اعلان‌ها',
      children: (
        <Card>
          <Form layout="vertical" onFinish={handleSave}>
            <Form.Item
              name="email_notifications"
              label="اعلان‌های ایمیل"
              valuePropName="checked"
              initialValue={true}
            >
              <Switch />
            </Form.Item>

            <Form.Item
              name="sms_notifications"
              label="اعلان‌های SMS"
              valuePropName="checked"
              initialValue={false}
            >
              <Switch />
            </Form.Item>

            <Form.Item
              name="whatsapp_notifications"
              label="اعلان‌های واتساپ"
              valuePropName="checked"
              initialValue={true}
            >
              <Switch />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                ذخیره
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
  ];

  return (
    <div style={{ direction: 'rtl' }}>
      <Title level={2}>تنظیمات سیستم</Title>
      <Tabs defaultActiveKey="whatsapp" items={tabItems} />
    </div>
  );
};

export default SettingsPage;

