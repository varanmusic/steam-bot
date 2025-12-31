import React from 'react';
import { Layout } from 'antd';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import TopHeader from './TopHeader';
import Sidebar from './Sidebar';

const { Content } = Layout;

const ProtectedLayout = ({ children }) => {
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <TopHeader />
      <Layout>
        <Sidebar />
        <Content style={{ padding: '24px', direction: 'rtl' }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  );
};

export default ProtectedLayout;
