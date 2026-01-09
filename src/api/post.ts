import request from '@/utils/request';

/**
 * 📝 动态管理相关API
 */

export const getPosts = (params?: {
  page?: number;
  size?: number;
  keyword?: string;
  status?: number;
  audit_status?: number;
  user_outer_id?: string;
  start_time?: string;
  end_time?: string;
  sort_by?: string;
  order?: 'asc' | 'desc';
}) => {
  console.log('📋 获取动态列表', params);
  return request({
    url: '/admin/posts',
    method: 'get',
    params,
  });
};

export const updatePost = (id: string, data: {
  status?: number;
  audit_status?: number;
  audit_remark?: string;
}) => {
  console.log('✏️ 审核/更新动态', id, data);
  return request({
    url: `/admin/posts/${id}`,
    method: 'put',
    data,
  });
};

export const deletePost = (id: string) => {
  console.log('🗑️ 删除动态', id);
  return request({
    url: `/admin/posts/${id}`,
    method: 'delete',
  });
};

export const getPostDetail = (id: string) => {
  console.log('📄 获取动态详情', id);
  return request({
    url: `/admin/posts/${id}`,
    method: 'get',
  });
};

export const batchDeletePosts = (post_outer_ids: string[]) => {
  console.log('🗑️ 批量删除动态', post_outer_ids);
  return request({
    url: '/admin/posts',
    method: 'delete',
    data: { post_outer_ids },
  });
};

export const getPostStatistics = () => {
  console.log('📊 获取动态统计数据');
  return request({
    url: '/admin/posts/statistics',
    method: 'get',
  });
};
