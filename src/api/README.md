# 📚 后台管理系统 API 文档

本文档基于接口文档 `http://localhost:5000/docs/` 的 admin 部分编写，包含所有后台管理系统的业务逻辑接口。

## 📋 目录

- [认证管理](#认证管理)
- [仪表盘](#仪表盘)
- [用户管理](#用户管理)
- [宠物管理](#宠物管理)
- [活动管理](#活动管理)
- [动态管理](#动态管理)
- [文件管理](#文件管理)
- [日志管理](#日志管理)
- [系统管理](#系统管理)

## 🔐 认证管理

### 登录
```typescript
import { login } from '@/api';

const handleLogin = async () => {
  try {
    const res = await login({
      username: 'admin',
      password: '123456'
    });
    // res.data 包含 token, admin_info, expires_in
  } catch (error) {
    console.error('❌ 登录失败', error);
  }
};
```

### 登出
```typescript
import { logout } from '@/api';

const handleLogout = async () => {
  try {
    await logout();
    console.log('✅ 登出成功');
  } catch (error) {
    console.error('❌ 登出失败', error);
  }
};
```

### 验证Token
```typescript
import { verifyToken } from '@/api';

const checkToken = async () => {
  try {
    await verifyToken();
    console.log('✅ Token有效');
  } catch (error) {
    console.error('❌ Token无效', error);
  }
};
```

### 修改密码
```typescript
import { changePassword } from '@/api';

const handleChangePassword = async () => {
  try {
    await changePassword({
      old_password: 'old123',
      new_password: 'new456'
    });
    console.log('✅ 密码修改成功');
  } catch (error) {
    console.error('❌ 密码修改失败', error);
  }
};
```

### 获取登录历史
```typescript
import { getLoginHistory } from '@/api';

const fetchLoginHistory = async () => {
  try {
    const res = await getLoginHistory({ page: 1, size: 20 });
    console.log('📊 登录历史', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 📊 仪表盘

### 获取仪表盘数据
```typescript
import { getDashboardData } from '@/api';

const fetchDashboard = async () => {
  try {
    const res = await getDashboardData();
    // 包含：用户统计、动态统计、宠物统计、活动统计、系统信息
    console.log('📊 仪表盘数据', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 👤 用户管理

### 获取用户列表
```typescript
import { getUsers } from '@/api';

const fetchUsers = async () => {
  try {
    const res = await getUsers({
      page: 1,
      size: 20,
      keyword: '搜索关键词',
      gender: 1, // 0-未知，1-男，2-女
      member_type: 'vip',
      start_time: '2024-01-01',
      end_time: '2024-12-31',
      sort_by: 'create_time',
      order: 'desc'
    });
    console.log('👥 用户列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 获取用户详情
```typescript
import { getUserDetail } from '@/api';

const fetchUserDetail = async (userId: string) => {
  try {
    const res = await getUserDetail(userId);
    console.log('👤 用户详情', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 更新用户信息
```typescript
import { updateUser } from '@/api';

const handleUpdateUser = async (userId: string) => {
  try {
    await updateUser(userId, {
      nickname: '新昵称',
      gender: 1,
      member_type: 'vip'
    });
    console.log('✅ 更新成功');
  } catch (error) {
    console.error('❌ 更新失败', error);
  }
};
```

### 删除单个用户
```typescript
import { deleteUser } from '@/api';

const handleDeleteUser = async (userId: string) => {
  try {
    await deleteUser(userId);
    console.log('✅ 删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 批量删除用户
```typescript
import { batchDeleteUsers } from '@/api';

const handleBatchDelete = async (userIds: string[]) => {
  try {
    await batchDeleteUsers(userIds);
    console.log('✅ 批量删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 获取用户统计数据
```typescript
import { getUserStatistics } from '@/api';

const fetchUserStats = async () => {
  try {
    const res = await getUserStatistics();
    // 包含：总用户数、今日新增、本周新增、性别分布、会员类型分布
    console.log('📊 用户统计', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 🐾 宠物管理

### 获取宠物列表
```typescript
import { getPets } from '@/api';

const fetchPets = async () => {
  try {
    const res = await getPets({
      page: 1,
      size: 20,
      keyword: '搜索关键词',
      type: '猫', // 猫/狗/其他
      user_outer_id: 'user_id',
      start_time: '2024-01-01',
      end_time: '2024-12-31',
      sort_by: 'create_time',
      order: 'desc'
    });
    console.log('🐾 宠物列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 获取宠物详情
```typescript
import { getPetDetail } from '@/api';

const fetchPetDetail = async (petId: string) => {
  try {
    const res = await getPetDetail(petId);
    console.log('🐾 宠物详情', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 更新宠物信息
```typescript
import { updatePet } from '@/api';

const handleUpdatePet = async (petId: string) => {
  try {
    await updatePet(petId, {
      name: '新名字',
      type: '猫',
      breed: '英短',
      age: '2岁',
      gender: '公',
      status: 1
    });
    console.log('✅ 更新成功');
  } catch (error) {
    console.error('❌ 更新失败', error);
  }
};
```

### 删除宠物
```typescript
import { deletePet } from '@/api';

const handleDeletePet = async (petId: string) => {
  try {
    await deletePet(petId);
    console.log('✅ 删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 获取宠物统计数据
```typescript
import { getPetStatistics } from '@/api';

const fetchPetStats = async () => {
  try {
    const res = await getPetStatistics();
    // 包含：总宠物数、今日新增、本周新增、类型分布
    console.log('📊 宠物统计', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 🎯 活动管理

### 获取活动列表
```typescript
import { getActivities } from '@/api';

const fetchActivities = async () => {
  try {
    const res = await getActivities({
      page: 1,
      size: 20,
      keyword: '搜索关键词',
      status: 1, // 0-未开始，1-进行中，2-已结束
      user_outer_id: 'user_id',
      start_time: '2024-01-01',
      end_time: '2024-12-31',
      sort_by: 'create_time',
      order: 'desc'
    });
    console.log('🎯 活动列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 获取活动详情
```typescript
import { getActivityDetail } from '@/api';

const fetchActivityDetail = async (activityId: string) => {
  try {
    const res = await getActivityDetail(activityId);
    console.log('🎯 活动详情', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 更新活动信息
```typescript
import { updateActivity } from '@/api';

const handleUpdateActivity = async (activityId: string) => {
  try {
    await updateActivity(activityId, {
      title: '新标题',
      status: 1,
      audit_status: 1, // 0-待审核，1-已通过，2-已拒绝
      audit_remark: '审核备注'
    });
    console.log('✅ 更新成功');
  } catch (error) {
    console.error('❌ 更新失败', error);
  }
};
```

### 删除活动
```typescript
import { deleteActivity } from '@/api';

const handleDeleteActivity = async (activityId: string) => {
  try {
    await deleteActivity(activityId);
    console.log('✅ 删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 获取活动报名列表
```typescript
import { getActivitySignups } from '@/api';

const fetchSignups = async (activityId: string) => {
  try {
    const res = await getActivitySignups(activityId, { page: 1, size: 20 });
    console.log('📋 报名列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 获取活动统计数据
```typescript
import { getActivityStatistics } from '@/api';

const fetchActivityStats = async () => {
  try {
    const res = await getActivityStatistics();
    // 包含：总活动数、今日活动数、本周活动数、状态分布、总报名人数
    console.log('📊 活动统计', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 📝 动态管理

### 获取动态列表
```typescript
import { getPosts } from '@/api';

const fetchPosts = async () => {
  try {
    const res = await getPosts({
      page: 1,
      size: 20,
      keyword: '搜索关键词',
      status: 1, // 0-草稿，1-已发布，2-已删除
      audit_status: 0, // 0-待审核，1-已通过，2-已拒绝
      user_outer_id: 'user_id',
      start_time: '2024-01-01',
      end_time: '2024-12-31',
      sort_by: 'create_time',
      order: 'desc'
    });
    console.log('📝 动态列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 获取动态详情
```typescript
import { getPostDetail } from '@/api';

const fetchPostDetail = async (postId: string) => {
  try {
    const res = await getPostDetail(postId);
    console.log('📝 动态详情', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 审核或更新动态
```typescript
import { updatePost } from '@/api';

const handleUpdatePost = async (postId: string) => {
  try {
    await updatePost(postId, {
      status: 1,
      audit_status: 1, // 0-待审核，1-已通过，2-已拒绝
      audit_remark: '审核备注'
    });
    console.log('✅ 更新成功');
  } catch (error) {
    console.error('❌ 更新失败', error);
  }
};
```

### 删除单个动态
```typescript
import { deletePost } from '@/api';

const handleDeletePost = async (postId: string) => {
  try {
    await deletePost(postId);
    console.log('✅ 删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 批量删除动态
```typescript
import { batchDeletePosts } from '@/api';

const handleBatchDeletePosts = async (postIds: string[]) => {
  try {
    await batchDeletePosts(postIds);
    console.log('✅ 批量删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 获取动态统计数据
```typescript
import { getPostStatistics } from '@/api';

const fetchPostStats = async () => {
  try {
    const res = await getPostStatistics();
    // 包含：总动态数、今日动态数、本周动态数、状态分布、审核状态分布
    console.log('📊 动态统计', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 📂 文件管理

### 获取文件列表
```typescript
import { getFiles } from '@/api';

const fetchFiles = async () => {
  try {
    const res = await getFiles({
      folder: 'images',
      sort_by: 'time',
      order: 'desc'
    });
    console.log('📂 文件列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 上传文件
```typescript
import { uploadFile } from '@/api';

const handleUpload = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', 'uploads');
    
    const res = await uploadFile(formData);
    console.log('✅ 上传成功', res.data);
  } catch (error) {
    console.error('❌ 上传失败', error);
  }
};
```

### 删除文件
```typescript
import { deleteFiles } from '@/api';

const handleDeleteFiles = async (paths: string[]) => {
  try {
    await deleteFiles(paths);
    console.log('✅ 删除成功');
  } catch (error) {
    console.error('❌ 删除失败', error);
  }
};
```

### 下载文件
```typescript
import { downloadFile } from '@/api';

const handleDownload = async (path: string) => {
  try {
    const res = await downloadFile(path);
    // 处理blob数据，触发浏览器下载
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = path.split('/').pop() || 'download';
    link.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('❌ 下载失败', error);
  }
};
```

### 获取存储空间使用情况
```typescript
import { getStorageInfo } from '@/api';

const fetchStorageInfo = async () => {
  try {
    const res = await getStorageInfo();
    console.log('💾 存储信息', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## 📋 日志管理

### 获取日志列表
```typescript
import { getLogs } from '@/api';

const fetchLogs = async () => {
  try {
    const res = await getLogs({
      log_type: 'app', // app/error/access
      page: 1,
      size: 50,
      keyword: '搜索关键词',
      start_date: '2024-01-01',
      end_date: '2024-12-31'
    });
    console.log('📋 日志列表', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 读取日志文件内容
```typescript
import { readLogFile } from '@/api';

const fetchLogContent = async (filename: string) => {
  try {
    const res = await readLogFile({
      filename,
      page: 1,
      size: 100,
      keyword: '搜索关键词'
    });
    console.log('📖 日志内容', res.data);
  } catch (error) {
    console.error('❌ 读取失败', error);
  }
};
```

### 下载日志文件
```typescript
import { downloadLog } from '@/api';

const handleDownloadLog = async (filename: string) => {
  try {
    const res = await downloadLog(filename);
    // 处理blob数据
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('❌ 下载失败', error);
  }
};
```

### 清理日志文件
```typescript
import { clearLogs } from '@/api';

const handleClearLogs = async () => {
  try {
    await clearLogs({
      filename: 'app.log', // 或 'all' 清理所有
      older_than_days: 30 // 清理30天前的日志
    });
    console.log('✅ 清理成功');
  } catch (error) {
    console.error('❌ 清理失败', error);
  }
};
```

### 获取日志统计信息
```typescript
import { getLogStatistics } from '@/api';

const fetchLogStats = async () => {
  try {
    const res = await getLogStatistics();
    console.log('📊 日志统计', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

## ⚙️ 系统管理

### 获取系统运行信息
```typescript
import { getSystemInfo } from '@/api';

const fetchSystemInfo = async () => {
  try {
    const res = await getSystemInfo();
    // 包含：平台、Python版本、服务器时间、运行时间、CPU/内存/磁盘使用率
    console.log('💻 系统信息', res.data);
  } catch (error) {
    console.error('❌ 获取失败', error);
  }
};
```

### 系统健康检查
```typescript
import { getSystemHealth } from '@/api';

const checkSystemHealth = async () => {
  try {
    const res = await getSystemHealth();
    // 包含：总体状态、数据库状态、运行时间
    console.log('❤️ 系统健康', res.data);
  } catch (error) {
    console.error('❌ 检查失败', error);
  }
};
```

## 🔧 通用说明

### API 请求拦截器

所有API请求都会经过 `src/utils/request.ts` 中的拦截器处理：

- **请求拦截**：自动添加 Token 到请求头
- **响应拦截**：统一处理错误信息
- **日志记录**：所有API调用都带有表情符号的日志输出

### 错误处理

```typescript
try {
  const res = await someApi();
  // 处理成功响应
} catch (error) {
  // 错误会被统一拦截并显示
  console.error('❌ 操作失败', error);
}
```

### 类型定义

所有类型定义都在 `src/api/types.ts` 中，使用时可以导入：

```typescript
import type { UserInfo, PetInfo, ActivityInfo } from '@/api/types';
```

## 📝 注意事项

1. **Token管理**：所有接口（除登录外）都需要在请求头中携带Token
2. **分页参数**：大部分列表接口支持分页，默认 page=1, size=20
3. **时间格式**：时间参数统一使用 `YYYY-MM-DD` 格式
4. **文件上传**：需要使用 FormData 格式
5. **日志规范**：所有API调用都带有表情符号标识，方便调试

## 🎉 完整示例

```typescript
import { 
  login, 
  getDashboardData, 
  getUsers, 
  getPets,
  getActivities,
  getPosts 
} from '@/api';

// 登录流程
const handleLogin = async () => {
  try {
    console.log('🚀 开始登录');
    const res = await login({ username: 'admin', password: '123456' });
    
    // 保存Token
    localStorage.setItem('token', res.data.token);
    
    console.log('✅ 登录成功');
    
    // 获取仪表盘数据
    const dashboard = await getDashboardData();
    console.log('📊 仪表盘数据', dashboard.data);
    
    // 获取各模块数据
    const users = await getUsers({ page: 1, size: 20 });
    const pets = await getPets({ page: 1, size: 20 });
    const activities = await getActivities({ page: 1, size: 20 });
    const posts = await getPosts({ page: 1, size: 20 });
    
    console.log('🎉 所有数据加载完成');
  } catch (error) {
    console.error('❌ 操作失败', error);
  }
};
```

---

**文档更新时间**: 2025-12-31  
**API版本**: v1.0  
**接口文档地址**: http://localhost:5000/docs/
