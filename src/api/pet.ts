import request from '@/utils/request';

/**
 * 🐾 宠物管理相关API
 */

export const getPets = (params?: {
  page?: number;
  size?: number;
  keyword?: string;
  type?: string;
  user_outer_id?: string;
  start_time?: string;
  end_time?: string;
  sort_by?: string;
  order?: 'asc' | 'desc';
}) => {
  console.log('📋 获取宠物列表', params);
  return request({
    url: '/admin/pets',
    method: 'get',
    params,
  });
};

export const getPetDetail = (id: string) => {
  console.log('🔍 获取宠物详情', id);
  return request({
    url: `/admin/pets/${id}`,
    method: 'get',
  });
};

export const updatePet = (id: string, data: {
  name?: string;
  type?: string;
  breed?: string;
  age?: string;
  gender?: string;
  status?: number;
}) => {
  console.log('✏️ 更新宠物信息', id, data);
  return request({
    url: `/admin/pets/${id}`,
    method: 'put',
    data,
  });
};

export const deletePet = (id: string) => {
  console.log('🗑️ 删除宠物', id);
  return request({
    url: `/admin/pets/${id}`,
    method: 'delete',
  });
};

export const getPetStatistics = () => {
  console.log('📊 获取宠物统计数据');
  return request({
    url: '/admin/pets/statistics',
    method: 'get',
  });
};
