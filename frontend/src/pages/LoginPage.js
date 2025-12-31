import React from 'react';
import { Form, Input, Button, Card, message, Spin } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../api/endpoints';
import { setToken, setUser } from '../utils/auth';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/authSlice';
import '../styles/login.css';

const LoginPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await authAPI.login(values);
      const { access, refresh, user } = response.data;
      
      setToken(access, refresh);
      setUser(user);
      dispatch(loginSuccess(user));
      
      message.success('خوش‌آمدید');
      navigate('/');
    } catch (error) {
      message.error('نام کاربری یا کلمه عبور نادرست است');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Card className="login-card" title="ورود به سیستم">
        <Spin spinning={loading}>
          <Form
            form={form}
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              name="username"
              label="نام کاربری"
              rules={[{ required: true, message: 'نام کاربری الزامی است' }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="نام کاربری"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="کلمه عبور"
              rules={[{ required: true, message: 'کلمه عبور الزامی است' }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="کلمه عبور"
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading}>
                ورود
              </Button>
            </Form.Item>
          </Form>
        </Spin>
      </Card>
    </div>
  );
};

export default LoginPage;
