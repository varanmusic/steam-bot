import React, { useState, useEffect, useRef } from 'react';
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
  Steps,
  Collapse,
  Tag,
  Result,
  Descriptions,
  Radio,
  Image,
} from 'antd';
import {
  WhatsAppOutlined,
  SaveOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  QuestionCircleOutlined,
  ApiOutlined,
  PhoneOutlined,
  LinkOutlined,
  SettingOutlined,
  BellOutlined,
  GlobalOutlined,
  ThunderboltOutlined,
  QrcodeOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { whatsappAPI } from '../api/endpoints';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const SettingsPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [whatsappStatus, setWhatsappStatus] = useState('disconnected');
  const [testResult, setTestResult] = useState(null);
  const [connectionMethod, setConnectionMethod] = useState('qr'); // qr, phone, api
  const [qrCode, setQrCode] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const currentStep = 0;
  const whatsappStatusRef = useRef(whatsappStatus);

  // Keep ref in sync with state
  useEffect(() => {
    whatsappStatusRef.current = whatsappStatus;
  }, [whatsappStatus]);

  useEffect(() => {
    const savedSettings = localStorage.getItem('whatsapp_settings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        form.setFieldsValue(settings);
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    }
    checkWhatsAppStatus();
    
    // Polling for status updates (socket.io-client is optional)
    // To enable real-time updates, install: npm install socket.io-client
    const statusInterval = setInterval(() => {
      checkWhatsAppStatus();
    }, 3000);
    
    // Also check for QR code updates
    const qrInterval = setInterval(async () => {
      const currentStatus = whatsappStatusRef.current;
      if (currentStatus === 'qr_ready' || currentStatus === 'connecting') {
        try {
          const qrRes = await whatsappAPI.qrCode();
          if (qrRes.data && qrRes.data.qr_code) {
            setQrCode(qrRes.data.qr_code);
          }
        } catch (error) {
          // QR not ready yet, ignore
        }
      }
    }, 2000);
    
    return () => {
      clearInterval(statusInterval);
      clearInterval(qrInterval);
    };
  }, [form]);

  const checkWhatsAppStatus = async () => {
    setCheckingStatus(true);
    try {
      const response = await whatsappAPI.status();
      setWhatsappStatus(response.data.status || 'disconnected');
      if (response.data.status === 'connected') {
        setWhatsappStatus('connected');
      }
    } catch (error) {
      // Only log non-503 errors to reduce console spam when backend is unavailable
      if (error.response?.status !== 503) {
        console.error('Error checking status:', error);
      }
    } finally {
      setCheckingStatus(false);
    }
  };

  const handleInitializeQR = async () => {
    setLoading(true);
    try {
      const response = await whatsappAPI.initialize();
      if (response.data.error) {
        message.error(response.data.error);
        return;
      }
      
      message.success('در حال ایجاد QR Code...');
      
      // Poll for QR code
      const qrInterval = setInterval(async () => {
        try {
          const qrResponse = await whatsappAPI.qrCode();
          if (qrResponse.data.qr_code) {
            setQrCode(qrResponse.data.qr_code);
            clearInterval(qrInterval);
            message.success('QR Code ایجاد شد. لطفاً با واتساپ اسکن کنید');
          }
        } catch (error) {
          // QR not ready yet, continue polling
        }
      }, 2000);
      
      // Check status periodically
      const statusInterval = setInterval(async () => {
        try {
          const statusRes = await whatsappAPI.status();
          const status = statusRes.data.status;
          setWhatsappStatus(status);
          
          if (status === 'connected') {
            clearInterval(statusInterval);
            clearInterval(qrInterval);
            setQrCode(null);
            message.success('واتساپ با موفقیت متصل شد!');
            checkWhatsAppStatus();
          } else if (status === 'qr_ready' && !qrCode) {
            // Try to get QR code
            try {
              const qrRes = await whatsappAPI.qrCode();
              if (qrRes.data.qr_code) {
                setQrCode(qrRes.data.qr_code);
              }
            } catch (e) {
              // Ignore
            }
          }
        } catch (error) {
          console.error('Error checking status:', error);
        }
      }, 3000);
      
      // Clear intervals after 10 minutes
      setTimeout(() => {
        clearInterval(qrInterval);
        clearInterval(statusInterval);
      }, 600000);
      
    } catch (error) {
      message.error(error.response?.data?.error || 'خطا در ایجاد QR Code');
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (method) => {
    if (method === 'qr') {
      // For QR code, just initialize
      await handleInitializeQR();
      return;
    }
    
    setLoading(true);
    try {
      let data = { method };
      
      if (method === 'phone') {
        const phone = form.getFieldValue('whatsapp_phone_number');
        if (!phone) {
          message.warning('لطفاً شماره تلفن را وارد کنید');
          setLoading(false);
          return;
        }
        data.phone_number = phone;
      } else if (method === 'api') {
        message.warning('اتصال از طریق API نیاز به سرویس خارجی دارد. لطفاً از QR Code استفاده کنید');
        setLoading(false);
        return;
      }
      
      const response = await whatsappAPI.connect(data);
      if (response.data.error) {
        message.error(response.data.error);
      } else {
        message.info(response.data.message || 'در حال اتصال...');
        // Status will be updated via WebSocket or polling
        checkWhatsAppStatus();
      }
    } catch (error) {
      message.error(error.response?.data?.error || 'خطا در اتصال به واتساپ');
    } finally {
      setLoading(false);
    }
  };

  const handleDisconnect = async () => {
    setLoading(true);
    try {
      const response = await whatsappAPI.disconnect();
      if (response.data.error) {
        message.error(response.data.error);
      } else {
        setWhatsappStatus('disconnected');
        setQrCode(null);
        setSessionId(null);
        message.success(response.data.message || 'واتساپ قطع شد');
      }
    } catch (error) {
      message.error(error.response?.data?.error || 'خطا در قطع اتصال');
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    
    try {
      const response = await whatsappAPI.testConnection();
      if (response.data.error) {
        setTestResult({
          success: false,
          message: response.data.error,
          details: {
            error: response.data.error,
          },
        });
        message.error('تست اتصال ناموفق بود');
      } else {
        setTestResult({
          success: true,
          message: response.data.message,
          details: {
            phoneNumber: response.data.phone_number || 'نامشخص',
            responseTime: response.data.response_time || 'نامشخص',
          },
        });
        message.success('تست اتصال موفق بود');
      }
    } catch (error) {
      setTestResult({
        success: false,
        message: error.response?.data?.error || 'تست اتصال ناموفق بود',
        details: {
          error: error.response?.data?.error || 'خطا در برقراری ارتباط',
        },
      });
      message.error('تست اتصال ناموفق بود');
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async (values) => {
    setLoading(true);
    try {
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

  const connectionSteps = [
    {
      title: 'انتخاب روش اتصال',
      description: 'یکی از روش‌های QR Code، شماره تلفن یا API را انتخاب کنید',
      icon: <SettingOutlined />,
    },
    {
      title: 'وارد کردن اطلاعات',
      description: 'اطلاعات مورد نیاز را وارد کنید',
      icon: <SettingOutlined />,
    },
    {
      title: 'اتصال',
      description: 'اتصال را برقرار کنید',
      icon: <ThunderboltOutlined />,
    },
    {
      title: 'تایید',
      description: 'اتصال موفقیت‌آمیز بود',
      icon: <CheckCircleOutlined />,
    },
  ];

  const whatsappTabContent = (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      {/* راهنمای مرحله به مرحله */}
      <Card title={<><QuestionCircleOutlined /> راهنمای اتصال واتساپ</>}>
        <Steps
          current={currentStep}
          direction="horizontal"
          items={connectionSteps}
          style={{ marginBottom: '24px' }}
        />
        
        <Collapse 
          defaultActiveKey={['1']} 
          style={{ marginTop: '16px' }}
          items={[
            {
              key: '1',
              label: 'روش ۱: اتصال از طریق QR Code (واتساپ وب)',
              children: (
                <>
                  <Paragraph>
                    <Text strong>این روش برای اتصال واتساپ وب استفاده می‌شود:</Text>
                  </Paragraph>
                  <ol style={{ paddingRight: '20px', lineHeight: '2' }}>
                    <li>روی دکمه "ایجاد QR Code" کلیک کنید</li>
                    <li>QR Code نمایش داده شده را با واتساپ موبایل خود اسکن کنید</li>
                    <li>واتساپ وب به صورت خودکار متصل می‌شود</li>
                    <li>پس از اتصال موفق، می‌توانید از واتساپ استفاده کنید</li>
                  </ol>
                  <Alert
                    message="نکته"
                    description="QR Code هر 5 دقیقه یکبار منقضی می‌شود. در صورت نیاز دوباره ایجاد کنید."
                    type="info"
                    style={{ marginTop: '16px' }}
                  />
                </>
              ),
            },
            {
              key: '2',
              label: 'روش ۲: اتصال از طریق شماره تلفن',
              children: (
                <>
                  <Paragraph>
                    <Text strong>برای اتصال مستقیم با شماره تلفن:</Text>
                  </Paragraph>
                  <ul style={{ paddingRight: '20px', lineHeight: '2' }}>
                    <li>شماره تلفن واتساپ خود را وارد کنید</li>
                    <li>کد تأیید ارسال شده را وارد کنید</li>
                    <li>اتصال برقرار می‌شود</li>
                  </ul>
                </>
              ),
            },
            {
              key: '3',
              label: 'روش ۳: اتصال از طریق API',
              children: (
                <>
                  <Paragraph>
                    <Text strong>برای اتصال با API Key:</Text>
                  </Paragraph>
                  <ul style={{ paddingRight: '20px', lineHeight: '2' }}>
                    <li>API Key و Instance ID را از پنل واتساپ Business دریافت کنید</li>
                    <li>اطلاعات را در فیلدهای مربوطه وارد کنید</li>
                    <li>روی دکمه "اتصال" کلیک کنید</li>
                  </ul>
                </>
              ),
            },
          ]}
        />
      </Card>

      {/* وضعیت اتصال */}
      <Card 
        title={
          <Space>
            <WhatsAppOutlined /> وضعیت اتصال
            <Button 
              size="small" 
              icon={<ReloadOutlined />} 
              onClick={checkWhatsAppStatus}
              loading={checkingStatus}
            >
              بروزرسانی
            </Button>
          </Space>
        }
      >
        {whatsappStatus === 'connected' ? (
          <Alert
            message="واتساپ متصل است"
            description={
              <div>
                <p>اتصال شما به واتساپ فعال است و می‌توانید پیام‌ها را ارسال کنید.</p>
                <Tag color="green" style={{ marginTop: '8px' }}>
                  <CheckCircleOutlined /> آنلاین
                </Tag>
              </div>
            }
            type="success"
            icon={<CheckCircleOutlined />}
            showIcon
            style={{ marginBottom: '16px' }}
          />
        ) : (
          <Alert
            message="واتساپ متصل نیست"
            description="لطفاً برای استفاده از قابلیت ارسال پیام، ابتدا به واتساپ متصل شوید."
            type="warning"
            icon={<CloseCircleOutlined />}
            showIcon
            style={{ marginBottom: '16px' }}
          />
        )}

        {/* نتایج تست */}
        {testResult && (
          <div style={{ marginTop: '16px' }}>
            {testResult.success ? (
              <Result
                status="success"
                title={testResult.message}
                subTitle="همه چیز آماده است!"
              >
                <Descriptions bordered column={1} style={{ marginTop: '16px' }}>
                  {Object.entries(testResult.details).map(([key, value]) => (
                    <Descriptions.Item key={key} label={key}>
                      {value}
                    </Descriptions.Item>
                  ))}
                </Descriptions>
              </Result>
            ) : (
              <Result
                status="error"
                title={testResult.message}
                subTitle="لطفاً اطلاعات وارد شده را بررسی کنید"
              >
                <Descriptions bordered column={1} style={{ marginTop: '16px' }}>
                  {Object.entries(testResult.details).map(([key, value]) => (
                    <Descriptions.Item key={key} label={key}>
                      <Text type="danger">{value}</Text>
                    </Descriptions.Item>
                  ))}
                </Descriptions>
              </Result>
            )}
          </div>
        )}
      </Card>

      {/* انتخاب روش اتصال */}
      <Card title={<><SettingOutlined /> انتخاب روش اتصال</>}>
        <Radio.Group 
          value={connectionMethod} 
          onChange={(e) => setConnectionMethod(e.target.value)}
          style={{ width: '100%', marginBottom: '24px' }}
        >
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <Radio value="qr" style={{ display: 'block', padding: '12px' }}>
              <Space>
                <QrcodeOutlined style={{ fontSize: '20px' }} />
                <div>
                  <Text strong>QR Code (واتساپ وب)</Text>
                  <br />
                  <Text type="secondary">ساده‌ترین روش - اسکن QR Code با موبایل</Text>
                </div>
              </Space>
            </Radio>
            <Radio value="phone" style={{ display: 'block', padding: '12px' }}>
              <Space>
                <PhoneOutlined style={{ fontSize: '20px' }} />
                <div>
                  <Text strong>شماره تلفن</Text>
                  <br />
                  <Text type="secondary">اتصال مستقیم با شماره تلفن</Text>
                </div>
              </Space>
            </Radio>
            <Radio value="api" style={{ display: 'block', padding: '12px' }}>
              <Space>
                <ApiOutlined style={{ fontSize: '20px' }} />
                <div>
                  <Text strong>API Key</Text>
                  <br />
                  <Text type="secondary">اتصال از طریق API واتساپ Business</Text>
                </div>
              </Space>
            </Radio>
          </Space>
        </Radio.Group>

        <Divider />

        {/* QR Code Method */}
        {connectionMethod === 'qr' && (
          <div>
            <Card 
              title={<><QrcodeOutlined /> QR Code واتساپ وب</>}
              style={{ marginBottom: '16px' }}
            >
              {qrCode ? (
                <div style={{ textAlign: 'center' }}>
                  <Image
                    src={qrCode}
                    alt="WhatsApp QR Code"
                    style={{ maxWidth: '300px', marginBottom: '16px' }}
                  />
                  <br />
                  <Text type="secondary">
                    این QR Code را با واتساپ موبایل خود اسکن کنید
                  </Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    Session ID: {sessionId}
                  </Text>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <QrcodeOutlined style={{ fontSize: '64px', color: '#d9d9d9', marginBottom: '16px' }} />
                  <br />
                  <Text type="secondary">برای ایجاد QR Code روی دکمه زیر کلیک کنید</Text>
                </div>
              )}
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <Space>
                  <Button
                    type="primary"
                    icon={<QrcodeOutlined />}
                    onClick={handleInitializeQR}
                    loading={loading}
                  >
                    {qrCode ? 'تازه‌سازی QR Code' : 'ایجاد QR Code'}
                  </Button>
                  {qrCode && (
                    <Button
                      onClick={() => {
                        setQrCode(null);
                        setSessionId(null);
                      }}
                    >
                      پاک کردن
                    </Button>
                  )}
                </Space>
              </div>
            </Card>
            
            <Button
              type="primary"
              size="large"
              block
              onClick={() => handleConnect('qr')}
              loading={loading}
              disabled={!qrCode || whatsappStatus === 'connected'}
              icon={<WhatsAppOutlined />}
            >
              {whatsappStatus === 'connected' ? 'واتساپ متصل است' : 'اتصال با QR Code'}
            </Button>
          </div>
        )}

        {/* Phone Method */}
        {connectionMethod === 'phone' && (
          <Form form={form} layout="vertical">
            <Form.Item
              name="whatsapp_phone_number"
              label={
                <span>
                  <PhoneOutlined /> شماره تلفن واتساپ
                </span>
              }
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
            
            <Button
              type="primary"
              size="large"
              block
              onClick={() => handleConnect('phone')}
              loading={loading}
              disabled={whatsappStatus === 'connected'}
              icon={<PhoneOutlined />}
            >
              {whatsappStatus === 'connected' ? 'واتساپ متصل است' : 'اتصال با شماره تلفن'}
            </Button>
          </Form>
        )}

        {/* API Method */}
        {connectionMethod === 'api' && (
          <Form form={form} layout="vertical">
            <Form.Item
              name="whatsapp_api_key"
              label={
                <span>
                  <ApiOutlined /> API Key واتساپ
                </span>
              }
              rules={[{ required: true, message: 'API Key الزامی است' }]}
            >
              <Input.Password
                placeholder="API Key خود را وارد کنید"
                addonBefore="API Key"
              />
            </Form.Item>

            <Form.Item
              name="whatsapp_instance_id"
              label="Instance ID"
              rules={[{ required: true, message: 'Instance ID الزامی است' }]}
            >
              <Input placeholder="Instance ID خود را وارد کنید" />
            </Form.Item>
            
            <Button
              type="primary"
              size="large"
              block
              onClick={() => handleConnect('api')}
              loading={loading}
              disabled={whatsappStatus === 'connected'}
              icon={<ApiOutlined />}
            >
              {whatsappStatus === 'connected' ? 'واتساپ متصل است' : 'اتصال با API'}
            </Button>
          </Form>
        )}

        {/* دکمه‌های مدیریت */}
        <Divider />
        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
          <Button
            type="default"
            onClick={handleTestConnection}
            loading={testing}
            icon={<ThunderboltOutlined />}
            disabled={whatsappStatus !== 'connected'}
          >
            تست اتصال
          </Button>
          
          {whatsappStatus === 'connected' ? (
            <Button
              danger
              onClick={handleDisconnect}
              loading={loading}
              icon={<CloseCircleOutlined />}
            >
              قطع اتصال
            </Button>
          ) : null}
        </Space>
      </Card>

      {/* تنظیمات پاسخ خودکار */}
      <Card title="تنظیمات پاسخ خودکار">
        <Form form={form} layout="vertical" onFinish={handleSave}>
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
            label={
              <span>
                <LinkOutlined /> Webhook URL
              </span>
            }
            tooltip="URL برای دریافت اطلاع‌رسانی از واتساپ"
          >
            <Input placeholder="https://your-domain.com/webhook/whatsapp" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
              ذخیره تنظیمات
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </Space>
  );

  const tabItems = [
    {
      key: 'whatsapp',
      label: (
        <span>
          <WhatsAppOutlined /> واتساپ
        </span>
      ),
      children: whatsappTabContent,
    },
    {
      key: 'general',
      label: (
        <span>
          <GlobalOutlined /> عمومی
        </span>
      ),
      children: (
        <Card>
          <Form form={form} layout="vertical" onFinish={handleSave}>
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
      label: (
        <span>
          <BellOutlined /> اعلان‌ها
        </span>
      ),
      children: (
        <Card>
          <Form form={form} layout="vertical" onFinish={handleSave}>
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
    <div style={{ direction: 'rtl', fontFamily: "'Vazir', 'Arial', sans-serif" }}>
      <Title level={2} style={{ fontFamily: "'Vazir', 'Arial', sans-serif" }}>
        تنظیمات سیستم
      </Title>
      <Tabs defaultActiveKey="whatsapp" items={tabItems} />
    </div>
  );
};

export default SettingsPage;
