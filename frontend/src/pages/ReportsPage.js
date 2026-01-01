import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Spin } from 'antd';
import { customerAPI, orderAPI } from '../api/endpoints';

const ReportsPage = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    customers: {},
    orders: {},
  });

  useEffect(() => {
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
    <div style={{ direction: 'rtl', fontFamily: "'Vazir', 'Arial', sans-serif" }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: "'Vazir', 'Arial', sans-serif", direction: 'rtl', textAlign: 'right' }}>
          گزارشات و تحلیل‌ها
        </h1>
      </div>

      <Spin spinning={loading}>
        {/* Customer Statistics */}
        <Card title="آمار مشتریان" style={{ marginBottom: '24px' }}>
          <Row gutter={16}>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="کل مشتریان" value={stats.customers.total || 0} />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="مشتریان فعال" value={stats.customers.active || 0} />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="مشتریان غیرفعال" value={stats.customers.inactive || 0} />
            </Col>
            <Col xs={24} sm={12} md={6}>
              <Statistic title="مشتریان مسدود" value={stats.customers.blocked || 0} />
            </Col>
          </Row>
        </Card>

        {/* Order Statistics */}
        <Card title="آمار سفارشات" style={{ marginBottom: '24px' }}>
          <Row gutter={16}>
            <Col xs={24} sm={12} md={4}>
              <Statistic title="کل سفارشات" value={stats.orders.total || 0} />
            </Col>
            <Col xs={24} sm={12} md={4}>
              <Statistic title="منتظر" value={stats.orders.pending || 0} />
            </Col>
            <Col xs={24} sm={12} md={4}>
              <Statistic title="درحال پردازش" value={stats.orders.processing || 0} />
            </Col>
            <Col xs={24} sm={12} md={4}>
              <Statistic title="تکمیل‌شده" value={stats.orders.completed || 0} />
            </Col>
            <Col xs={24} sm={12} md={4}>
              <Statistic title="لغو شده" value={stats.orders.cancelled || 0} />
            </Col>
            <Col xs={24} sm={12} md={4}>
              <Statistic title="کل درآمد" value={`${stats.orders.total_amount || 0} ریال`} />
            </Col>
          </Row>
        </Card>

        {/* Additional Reports */}
        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Card title="نسبت وضعیت سفارشات">
              <div style={{ textAlign: 'center', padding: '20px' }}>
                نمودار دایره‌ای (به زودی اضافه می‌شود)
              </div>
            </Card>
          </Col>
          <Col xs={24} md={12}>
            <Card title="روند سفارشات">
              <div style={{ textAlign: 'center', padding: '20px' }}>
                نمودار خطی (به زودی اضافه می‌شود)
              </div>
            </Card>
          </Col>
        </Row>
      </Spin>
    </div>
  );
};

export default ReportsPage;
