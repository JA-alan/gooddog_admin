import request from '@/utils/request';

/**
 * 📋 日志管理相关API
 */

// 获取日志文件列表
export const getLogs = (params?: {
  log_type?: 'app' | 'error' | 'access';
  page?: number;
  size?: number;
  keyword?: string;
  start_date?: string;
  end_date?: string;
}) => {
  console.log('📋 获取日志列表', params);
  return request({
    url: '/admin/logs',
    method: 'get',
    params,
  });
};

// 读取指定日志文件内容
export const readLogFile = (params: {
  filename: string;
  page?: number;
  size?: number;
  keyword?: string;
}) => {
  console.log('📖 读取日志文件', params);
  return request({
    url: '/admin/logs/read',
    method: 'get',
    params,
  });
};

// 下载日志文件
export const downloadLog = (filename: string) => {
  console.log('📥 下载日志文件', filename);
  return request({
    url: '/admin/logs/download',
    method: 'get',
    params: { filename },
    responseType: 'blob',
  });
};

// 清理日志文件
export const clearLogs = (data?: {
  filename?: string;
  older_than_days?: number;
}) => {
  console.log('🗑️ 清理日志文件', data);
  return request({
    url: '/admin/logs/clear',
    method: 'delete',
    data,
  });
};

// 获取日志统计信息
export const getLogStatistics = () => {
  console.log('📊 获取日志统计信息');
  return request({
    url: '/admin/logs/statistics',
    method: 'get',
  });
};
