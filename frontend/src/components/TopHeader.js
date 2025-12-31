import React from 'react';
import { Layout, Menu, Avatar, Button, Dropdown } from 'antd';
import { UserOutlined, LogoutOutlined, MenuOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from '../redux/authSlice';
import { clearUser, clearTokens } from '../utils/auth';

const { Header } = Layout;

const TopHeader = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  const handleLogout = () => {
    clearTokens();
    clearUser();
    dispatch(logoutAction());
  };

  const userMenu = [
    {
      key: 'profile',
      label: 'پروفایل',
    },
    {
      key: 'settings',
      label: 'تنظیمات',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'خروج',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  return (
    <Header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: '#fff',
      borderBottom: '1px solid #f0f0f0',
      direction: 'rtl',
    }}>
      <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
        سیستم مدیریت ارتباط با مشتریان
      </div>
      
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Dropdown menu={{ items: userMenu }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <Avatar icon={<UserOutlined />} />
              <span>{user.first_name} {user.last_name}</span>
            </div>
          </Dropdown>
        </div>
      )}
    </Header>
  );
};

export default TopHeader;
