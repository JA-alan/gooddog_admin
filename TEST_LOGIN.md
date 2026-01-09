# 🧪 登录功能测试指南

## 测试步骤

### 1️⃣ 打开浏览器控制台

按 `F12` 或 `Ctrl + Shift + I` (Mac: `Cmd + Option + I`) 打开开发者工具

### 2️⃣ 访问登录页面

访问 `http://localhost:5173/login` (或你的开发服务器地址)

### 3️⃣ 输入登录信息

- 用户名：`admin`
- 密码：`你的密码`

### 4️⃣ 点击登录按钮

### 5️⃣ 查看控制台日志

登录成功后，控制台应该显示以下日志：

```
▶️ 开始登录: admin
🚀 管理员登录 admin
📡 发送请求: /admin/auth/login {username: "admin", password: "..."}
✅ 响应成功: /admin/auth/login {code: 200, msg: "登录成功", data: {...}}
📦 登录响应数据: {code: 200, msg: "登录成功", data: {...}}
🎉 登录成功!
🔑 Token: eyJhbG...
👤 管理员信息: {username: "admin", role: "super_admin", permissions: ["all"]}
```

### 6️⃣ 验证数据存储

在控制台执行以下命令，检查数据是否正确保存：

```javascript
// 检查Token
console.log('Token:', localStorage.getItem('admin_token'));

// 检查管理员信息
console.log('Admin Info:', JSON.parse(localStorage.getItem('admin_info')));

// 检查过期时间
console.log('Expires At:', localStorage.getItem('token_expires_at'));
```

**预期结果：**
```
Token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Admin Info: {username: "admin", role: "super_admin", permissions: ["all"]}
Expires At: 2026-01-01 02:05:11
```

### 7️⃣ 验证页面跳转

登录成功后应该自动跳转到仪表盘页面 `/`

## ✅ 成功标志

如果出现以下情况，说明登录功能正常：

- ✅ 控制台显示 `🎉 登录成功!`
- ✅ 控制台显示 `🔑 Token: ...`
- ✅ localStorage 中保存了 token 和 admin_info
- ✅ 页面自动跳转到仪表盘
- ✅ 显示"登录成功"的提示消息

## ❌ 失败情况

如果出现以下情况，说明有问题：

### 情况1：提示"未获取到Token"

**可能原因：**
- 后端返回的数据结构与预期不符
- 代码访问数据的方式不正确

**解决方法：**
1. 查看控制台的 `📦 登录响应数据` 日志
2. 确认返回数据是否包含 `code`, `msg`, `data` 字段
3. 确认 `data` 中是否包含 `token` 字段

### 情况2：网络错误

**可能原因：**
- 后端服务未启动
- API地址配置错误

**解决方法：**
1. 确认后端服务运行在 `http://localhost:5000`
2. 检查 `src/utils/request.ts` 中的 `baseURL` 配置
3. 访问 `http://localhost:5000/docs/` 确认API文档可访问

### 情况3：401 未授权

**可能原因：**
- 用户名或密码错误
- 后端认证配置有问题

**解决方法：**
1. 确认用户名和密码正确
2. 查看后端日志
3. 尝试使用默认管理员账号

## 🔍 详细调试

### 方法1：查看完整请求

在控制台 Network 标签页中：

1. 筛选 `Fetch/XHR` 请求
2. 找到 `login` 请求
3. 查看 Request Headers、Request Payload
4. 查看 Response

### 方法2：查看API响应

在控制台执行：

```javascript
// 手动测试登录API
fetch('/api/admin/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    username: 'admin',
    password: '你的密码'
  })
})
.then(res => res.json())
.then(data => {
  console.log('📦 完整响应:', data);
  console.log('Code:', data.code);
  console.log('Message:', data.msg);
  console.log('Data:', data.data);
  if (data.data) {
    console.log('Token:', data.data.token);
    console.log('Admin Info:', data.data.admin_info);
  }
});
```

### 方法3：设置断点

在 `src/pages/Login.tsx` 的 `onFinish` 函数中设置断点：

```typescript
const onFinish = async (values: any) => {
  // ...
  const res: any = await login(values);
  debugger; // 在这里设置断点
  console.log('📦 登录响应数据:', res);
  // ...
};
```

## 📊 测试数据结构

**正确的响应数据结构：**

```json
{
  "code": 200,
  "msg": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "Bearer",
    "admin_info": {
      "username": "admin",
      "role": "super_admin",
      "permissions": ["all"]
    },
    "expires_in": 86400,
    "expires_at": "2026-01-01 02:05:11"
  }
}
```

**代码中的访问方式：**

```typescript
// ✅ 正确
if (res.code === 200 && res.data?.token) {
  const token = res.data.token;
  const adminInfo = res.data.admin_info;
  const expiresAt = res.data.expires_at;
}

// ❌ 错误
if (res.token) {  // token在data里，不在res根级别
  const token = res.token;
}
```

## 🎯 测试检查清单

- [ ] 后端服务已启动
- [ ] 可以访问 http://localhost:5000/docs/
- [ ] 控制台已打开
- [ ] 输入正确的用户名和密码
- [ ] 点击登录按钮
- [ ] 查看控制台日志
- [ ] 验证localStorage数据
- [ ] 确认页面跳转
- [ ] 测试登出功能

## 💡 常见问题

### Q: 为什么要检查 `res.code === 200`？

A: 后端统一返回格式包含 `code` 字段，只有当 `code` 为 200 时才表示成功。

### Q: `res.data?.token` 中的 `?` 是什么意思？

A: 这是 TypeScript 的可选链操作符，如果 `res.data` 不存在，不会报错，而是返回 `undefined`。

### Q: 登录成功后如何验证Token有效？

A: 刷新页面后，如果还能访问受保护的页面（如仪表盘），说明Token有效。

### Q: 如何查看Token过期时间？

A: 查看 localStorage 中的 `token_expires_at` 字段，或在 https://jwt.io/ 解析Token。

---

**测试环境**: Development  
**后端地址**: http://localhost:5000  
**前端地址**: http://localhost:5173  
**文档更新**: 2025-12-31
