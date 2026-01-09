import axios from 'axios';
import { message } from 'antd';

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    console.log('📡 发送请求:', config.url, config.params || config.data || '');
    return config;
  },
  (error) => {
    console.error('❌ 请求拦截错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const res = response.data;
    console.log('✅ 响应成功:', response.config.url, res);
    return res;
  },
  (error) => {
    console.error('❌ 响应错误:', error);
    const msg = error.response?.data?.message || '请求失败';
    message.error(msg);
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default request;
