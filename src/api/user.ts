import request from '@/utils/request';

/**
 * 👤 用户管理相关API
 */

export const getUsers = (params?: {
  page?: number;
  size?: number;
  keyword?: string;
  gender?: number;
  member_type?: string;
  start_time?: string;
  end_time?: string;
  sort_by?: string;
  order?: 'asc' | 'desc';
}) => {
  console.log('📋 获取用户列表', params);
  return request({
    url: '/admin/users',
    method: 'get',
    params,
  });
};

export const getUserDetail = (id: string) => {
  console.log('🔍 获取用户详情', id);
  return request({
    url: `/admin/users/${id}`,
    method: 'get',
  });
};

export const updateUser = (id: string, data: {
  nickname?: string;
  gender?: number;
  member_type?: string;
}) => {
  console.log('✏️ 更新用户信息', id, data);
  return request({
    url: `/admin/users/${id}`,
    method: 'put',
    data,
  });
};

export const deleteUser = (id: string) => {
  console.log('🗑️ 删除用户', id);
  return request({
    url: `/admin/users/${id}`,
    method: 'delete',
  });
};

export const batchDeleteUsers = (user_outer_ids: string[]) => {
  console.log('🗑️ 批量删除用户', user_outer_ids);
  return request({
    url: '/admin/users',
    method: 'delete',
    data: { user_outer_ids },
  });
};

export const getUserStatistics = () => {
  console.log('📊 获取用户统计数据');
  return request({
    url: '/admin/users/statistics',
    method: 'get',
  });
};
