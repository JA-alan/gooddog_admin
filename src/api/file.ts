import request from '@/utils/request';

/**
 * 📂 文件管理相关API
 */

// 获取文件列表
export const getFiles = (params?: {
  folder?: string;
  sort_by?: 'name' | 'size' | 'time';
  order?: 'asc' | 'desc';
}) => {
  console.log('📂 获取文件列表', params);
  return request({
    url: '/admin/files',
    method: 'get',
    params,
  });
};

// 上传文件
export const uploadFile = (data: FormData) => {
  console.log('📤 上传文件');
  return request({
    url: '/admin/files/upload',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

// 删除文件
export const deleteFiles = (paths: string[]) => {
  console.log('🗑️ 删除文件', paths);
  return request({
    url: '/admin/files/delete',
    method: 'delete',
    data: { paths },
  });
};

// 下载文件
export const downloadFile = (path: string) => {
  console.log('📥 下载文件', path);
  return request({
    url: '/admin/files/download',
    method: 'get',
    params: { path },
    responseType: 'blob',
  });
};

// 获取存储空间使用情况
export const getStorageInfo = () => {
  console.log('💾 获取存储空间使用情况');
  return request({
    url: '/admin/files/storage',
    method: 'get',
  });
};
