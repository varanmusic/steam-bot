import React from 'react';
import { Layout } from 'antd';
import TopHeader from './TopHeader';
import Sidebar from './Sidebar';

const { Content } = Layout;

const ProtectedLayout = ({ children }) => {
  // Authentication check disabled - allow direct access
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
