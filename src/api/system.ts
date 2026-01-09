import request from '@/utils/request';

/**
 * ⚙️ 系统管理相关API
 */

export const getSystemInfo = () => {
  console.log('💻 获取系统运行信息');
  return request({
    url: '/admin/system/info',
    method: 'get',
  });
};

export const getSystemHealth = () => {
  console.log('❤️ 系统健康检查');
  return request({
    url: '/admin/system/health',
    method: 'get',
  });
};
