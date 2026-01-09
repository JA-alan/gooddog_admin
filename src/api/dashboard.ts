import request from '@/utils/request';

/**
 * 📊 仪表盘相关API
 */

export const getDashboardData = () => {
  console.log('📊 获取仪表盘数据');
  return request({
    url: '/admin/dashboard',
    method: 'get',
  });
};
