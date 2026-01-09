/**
 * 📝 API相关类型定义
 */

// ============ 通用类型 ============

export interface PaginationParams {
  page?: number;
  size?: number;
}

export interface SortParams {
  sort_by?: string;
  order?: 'asc' | 'desc';
}

export interface TimeRangeParams {
  start_time?: string;
  end_time?: string;
}

/**
 * 统一的API响应格式
 * 后端返回格式: { code: 200, msg: "success", data: {...} }
 */
export interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}

export interface PaginationResponse<T = any> {
  list: T[];
  total: number;
  page: number;
  size: number;
}

// ============ 认证相关 ============

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  token_type: string;
  admin_info: AdminInfo;
  expires_in: number;
  expires_at: string;
}

export interface AdminInfo {
  username: string;
  role: string;
  permissions: string[];
}

export interface ChangePasswordParams {
  old_password: string;
  new_password: string;
}

// ============ 用户管理 ============

export interface UserListParams extends PaginationParams, SortParams, TimeRangeParams {
  keyword?: string;
  gender?: number;
  member_type?: string;
}

export interface UserInfo {
  user_outer_id: string;
  openid?: string;
  nickname?: string;
  avatar_url?: string;
  gender?: number;
  member_type?: string;
  phone?: string;
  create_time?: string;
  update_time?: string;
}

export interface UserStatistics {
  total_users: number;
  new_users_today: number;
  new_users_week: number;
  new_users_month: number;
  gender_distribution: Record<string, number>;
  member_type_distribution: Record<string, number>;
}

export interface UpdateUserParams {
  nickname?: string;
  gender?: number;
  member_type?: string;
}

// ============ 宠物管理 ============

export interface PetListParams extends PaginationParams, SortParams, TimeRangeParams {
  keyword?: string;
  type?: string;
  user_outer_id?: string;
}

export interface PetInfo {
  pet_outer_id: string;
  user_outer_id: string;
  name: string;
  type: string;
  breed?: string;
  age?: string;
  gender?: string;
  avatar_url?: string;
  status?: number;
  create_time?: string;
  update_time?: string;
}

export interface PetStatistics {
  total_pets: number;
  pets_today: number;
  pets_week: number;
  type_distribution: Record<string, number>;
}

export interface UpdatePetParams {
  name?: string;
  type?: string;
  breed?: string;
  age?: string;
  gender?: string;
  status?: number;
}

// ============ 活动管理 ============

export interface ActivityListParams extends PaginationParams, SortParams, TimeRangeParams {
  keyword?: string;
  status?: number;
  user_outer_id?: string;
}

export interface ActivityInfo {
  activity_outer_id: string;
  user_outer_id: string;
  title: string;
  content?: string;
  cover_url?: string;
  cover_urls?: string[];
  price?: number;
  start_time?: string;
  end_time?: string;
  status?: number;
  location?: string;
  longitude?: number;
  latitude?: number;
  max_participants?: number;
  current_participants?: number;
  audit_status?: number;
  audit_remark?: string;
  create_time?: string;
  update_time?: string;
}

export interface ActivityStatistics {
  total_activities: number;
  activities_today: number;
  activities_week: number;
  status_distribution: Record<string, number>;
  total_signups: number;
}

export interface UpdateActivityParams {
  title?: string;
  status?: number;
  audit_status?: number;
  audit_remark?: string;
}

// ============ 动态管理 ============

export interface PostListParams extends PaginationParams, SortParams, TimeRangeParams {
  keyword?: string;
  status?: number;
  audit_status?: number;
  user_outer_id?: string;
}

export interface PostInfo {
  post_outer_id: string;
  user_outer_id: string;
  content: string;
  images?: string[];
  location_name?: string;
  longitude?: number;
  latitude?: number;
  is_public?: boolean;
  status?: number;
  audit_status?: number;
  audit_remark?: string;
  like_count?: number;
  comment_count?: number;
  collect_count?: number;
  create_time?: string;
  publish_time?: string;
}

export interface PostStatistics {
  total_posts: number;
  posts_today: number;
  posts_week: number;
  status_distribution: Record<string, number>;
  audit_status_distribution: Record<string, number>;
}

export interface UpdatePostParams {
  status?: number;
  audit_status?: number;
  audit_remark?: string;
}

// ============ 文件管理 ============

export interface FileListParams {
  folder?: string;
  sort_by?: 'name' | 'size' | 'time';
  order?: 'asc' | 'desc';
}

export interface FileInfo {
  name: string;
  path: string;
  size: number;
  type: string;
  create_time: string;
  is_directory: boolean;
}

export interface StorageInfo {
  total_size: number;
  used_size: number;
  free_size: number;
  usage_percentage: number;
  file_count: number;
}

// ============ 日志管理 ============

export interface LogListParams extends PaginationParams {
  log_type?: 'app' | 'error' | 'access';
  keyword?: string;
  start_date?: string;
  end_date?: string;
}

export interface LogInfo {
  filename: string;
  size: number;
  create_time: string;
  line_count?: number;
}

export interface LogStatistics {
  total_files: number;
  total_size: number;
  type_distribution: Record<string, number>;
}

export interface ClearLogsParams {
  filename?: string;
  older_than_days?: number;
}

// ============ 系统管理 ============

export interface SystemInfo {
  platform: string;
  python_version: string;
  server_time: string;
  uptime: number;
  cpu_usage: number;
  memory_usage: number;
  disk_usage: number;
}

export interface SystemHealth {
  status: 'healthy' | 'unhealthy';
  database: {
    status: string;
    response_time: number;
  };
  uptime: number;
  timestamp: string;
}

// ============ 仪表盘 ============

export interface DashboardData {
  user_statistics: UserStatistics;
  post_statistics: PostStatistics;
  pet_statistics: PetStatistics;
  activity_statistics: ActivityStatistics;
  system_info: SystemInfo;
}
