import request from '@/utils/request';

/**
 * 🎯 活动管理相关API
 */

export const getActivities = (params?: {
  page?: number;
  size?: number;
  keyword?: string;
  status?: number;
  user_outer_id?: string;
  start_time?: string;
  end_time?: string;
  sort_by?: string;
  order?: 'asc' | 'desc';
}) => {
  console.log('📋 获取活动列表', params);
  return request({
    url: '/admin/activities',
    method: 'get',
    params,
  });
};

export const getActivityDetail = (id: string) => {
  console.log('🔍 获取活动详情', id);
  return request({
    url: `/admin/activities/${id}`,
    method: 'get',
  });
};

export const updateActivity = (id: string, data: {
  title?: string;
  status?: number;
  audit_status?: number;
  audit_remark?: string;
}) => {
  console.log('✏️ 更新活动信息', id, data);
  return request({
    url: `/admin/activities/${id}`,
    method: 'put',
    data,
  });
};

export const deleteActivity = (id: string) => {
  console.log('🗑️ 删除活动', id);
  return request({
    url: `/admin/activities/${id}`,
    method: 'delete',
  });
};

export const getActivitySignups = (id: string, params?: { page?: number; size?: number }) => {
  console.log('📋 获取活动报名列表', id, params);
  return request({
    url: `/admin/activities/${id}/signups`,
    method: 'get',
    params,
  });
};

export const getActivityStatistics = () => {
  console.log('📊 获取活动统计数据');
  return request({
    url: '/admin/activities/statistics',
    method: 'get',
  });
};
