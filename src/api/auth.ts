import request from '@/utils/request';

/**
 * 🔐 认证相关API
 */

export const login = (data: { username: string; password: string }) => {
  console.log('🚀 管理员登录', data.username);
  return request({
    url: '/admin/auth/login',
    method: 'post',
    data,
  });
};

export const logout = () => {
  console.log('👋 管理员登出');
  return request({
    url: '/admin/auth/logout',
    method: 'post',
  });
};

export const verifyToken = () => {
  console.log('🔍 验证Token');
  return request({
    url: '/admin/auth/verify',
    method: 'get',
  });
};

export const changePassword = (data: { old_password: string; new_password: string }) => {
  console.log('🔐 修改管理员密码', data);
  return request({
    url: '/admin/auth/change-password',
    method: 'post',
    data,
  });
};

export const getLoginHistory = (params?: { page?: number; size?: number }) => {
  console.log('📊 获取登录历史', params);
  return request({
    url: '/admin/auth/login-history',
    method: 'get',
    params,
  });
};
