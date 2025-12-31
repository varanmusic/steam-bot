import React from 'react';
import { Layout, Menu } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ShoppingOutlined,
  FileTextOutlined,
  MessageOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';

const { Sider } = Layout;

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      label: <Link to="/">داشبورد</Link>,
      icon: <DashboardOutlined />,
    },
    {
      key: '/customers',
      label: <Link to="/customers">مشتریان</Link>,
      icon: <UserOutlined />,
    },
    {
      key: '/orders',
      label: <Link to="/orders">سفارشات</Link>,
      icon: <ShoppingOutlined />,
    },
    {
      key: '/reports',
      label: <Link to="/reports">گزارشات</Link>,
      icon: <FileTextOutlined />,
    },
    {
      key: '/messages',
      label: <Link to="/messages">پیام‌ها</Link>,
      icon: <MessageOutlined />,
    },
    {
      key: '/settings',
      label: <Link to="/settings">تنظیمات</Link>,
      icon: <SettingOutlined />,
    },
  ];

  return (
    <Sider
      theme="light"
      style={{
        borderRight: '1px solid #f0f0f0',
        direction: 'rtl',
      }}
    >
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{ direction: 'rtl' }}
      />
    </Sider>
  );
};

export default Sidebar;
