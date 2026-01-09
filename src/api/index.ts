/**
 * 🔧 API统一导出
 * 
 * 这个文件统一导出所有API模块，方便在组件中引入使用
 * 
 * 使用方式：
 * import { login, getUsers, getDashboardData } from '@/api';
 */

// 认证相关
export * from './auth';

// 仪表盘
export * from './dashboard';

// 用户管理
export * from './user';

// 宠物管理
export * from './pet';

// 活动管理
export * from './activity';

// 动态管理
export * from './post';

// 文件管理
export * from './file';

// 日志管理
export * from './log';

// 系统管理
export * from './system';
