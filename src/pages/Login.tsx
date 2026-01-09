import React, { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { User, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { login } from '@/api/auth';
import { useAuthStore } from '@/store/auth';

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setToken = useAuthStore((state) => state.setToken);

  const onFinish = async (values: any) => {
    setLoading(true);
    console.log('▶️ 开始登录:', values.username);
    try {
      const res: any = await login(values);
      console.log('📦 登录响应数据:', res);
      
      // 后端返回格式: { code: 200, msg: "登录成功", data: { token, admin_info, ... } }
      if (res.code === 200 && res.data?.token) {
        console.log('🎉 登录成功!');
        console.log('🔑 Token:', res.data.token);
        console.log('👤 管理员信息:', res.data.admin_info);
        
        // 保存Token和管理员信息
        setToken(res.data.token);
        localStorage.setItem('admin_token', res.data.token);
        localStorage.setItem('admin_info', JSON.stringify(res.data.admin_info));
        localStorage.setItem('token_expires_at', res.data.expires_at);
        
        message.success(res.msg || '登录成功');
        navigate('/');
      } else {
        console.error('❌ 登录失败: 未获取到 Token', res);
        message.error(res.msg || '登录失败: 未获取到 Token');
      }
    } catch (error) {
      console.error('❌ 登录失败:', error);
      message.error('登录失败，请检查用户名和密码');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-lg border-none">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">萌宠乐园后台</h1>
          <p className="text-gray-500 mt-2">后台管理系统登录</p>
        </div>
        
        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input 
              prefix={<User size={18} className="text-gray-400" />} 
              placeholder="用户名" 
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password 
              prefix={<Lock size={18} className="text-gray-400" />} 
              placeholder="密码" 
            />
          </Form.Item>

          <Form.Item className="mt-8">
            <Button 
              type="primary" 
              htmlType="submit" 
              className="w-full h-12 text-lg font-medium bg-blue-600 hover:bg-blue-700" 
              loading={loading}
            >
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
