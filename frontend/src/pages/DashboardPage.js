import React from 'react';
import { Layout, Card, Row, Col, Statistic, Spin } from 'antd';
import { UserOutlined, ShoppingOutlined } from '@ant-design/icons';
import { customerAPI, orderAPI } from '../api/endpoints';

const { Content } = Layout;

const DashboardPage = () => {
  const [loading, setLoading] = React.useState(true);
  const [stats, setStats] = React.useState({
    customers: 0,
    orders: 0,
  });

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const [customersRes, ordersRes] = await Promise.all([
          customerAPI.statistics(),
          orderAPI.statistics(),
        ]);
        
        setStats({
          customers: customersRes.data,
          orders: ordersRes.data,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <Content style={{ padding: '24px', direction: 'rtl', fontFamily: "'Vazir', 'Arial', sans-serif" }}>
      <Spin spinning={loading}>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontFamily: "'Vazir', 'Arial', sans-serif", direction: 'rtl', textAlign: 'right' }}>
            داشبورد
          </h1>
        </div>

        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <Statistic
                title="کل مشتریان"
                value={stats.customers.total || 0}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <Statistic
                title="مشتریان فعال"
                value={stats.customers.active || 0}
                prefix={<UserOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <Statistic
                title="کل سفارشات"
                value={stats.orders.total || 0}
                prefix={<ShoppingOutlined />}
                valueStyle={{ color: '#faad14' }}
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Card hoverable>
              <Statistic
                title="سفارشات درحال‌پردازش"
                value={stats.orders.processing || 0}
                prefix={<ShoppingOutlined />}
                valueStyle={{ color: '#f5222d' }}
              />
            </Card>
          </Col>
        </Row>
      </Spin>
    </Content>
  );
};

export default DashboardPage;
