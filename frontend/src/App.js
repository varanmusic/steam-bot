import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import faIR from 'antd/locale/fa_IR';
import { Provider } from 'react-redux';
import store from './redux/store';
import { setRTLDirection } from './utils/rtl';
import './styles/global.css';

// Pages
import DashboardPage from './pages/DashboardPage';
import CustomersPage from './pages/CustomersPage';
import OrdersPage from './pages/OrdersPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import WhatsAppChatPage from './pages/WhatsAppChatPage';
import ProtectedLayout from './components/ProtectedLayout';

function App() {
  useEffect(() => {
    // Set RTL direction for the entire app
    setRTLDirection();
  }, []);

  return (
    <Provider store={store}>
      <ConfigProvider locale={faIR}>
        <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            {/* Login route disabled - redirect to dashboard */}
            <Route path="/login" element={<Navigate to="/" replace />} />
            
            <Route
              path="/"
              element={
                <ProtectedLayout>
                  <DashboardPage />
                </ProtectedLayout>
              }
            />

            <Route
              path="/customers"
              element={
                <ProtectedLayout>
                  <CustomersPage />
                </ProtectedLayout>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedLayout>
                  <OrdersPage />
                </ProtectedLayout>
              }
            />

            <Route
              path="/reports"
              element={
                <ProtectedLayout>
                  <ReportsPage />
                </ProtectedLayout>
              }
            />

            <Route
              path="/settings"
              element={
                <ProtectedLayout>
                  <SettingsPage />
                </ProtectedLayout>
              }
            />

            <Route
              path="/whatsapp"
              element={
                <ProtectedLayout>
                  <WhatsAppChatPage />
                </ProtectedLayout>
              }
            />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </ConfigProvider>
    </Provider>
  );
}

export default App;
