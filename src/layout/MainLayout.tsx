import React, { useState } from 'react';
import { Layout, Menu, Button, theme, Dropdown, Avatar } from 'antd';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  UserOutlined,
  HeartOutlined,
  CalendarOutlined,
  PictureOutlined,
  LogoutOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/auth';

const { Header, Sider, Content } = Layout;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const logout = useAuthStore((state) => state.logout);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const handleLogout = () => {
    console.log('⏹️ 正在退出登录...');
    logout();
    navigate('/login');
  };

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: '仪表盘',
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: '用户管理',
    },
    {
      key: '/pets',
      icon: <HeartOutlined />,
      label: '宠物管理',
    },
    {
      key: '/activities',
      icon: <CalendarOutlined />,
      label: '活动管理',
    },
    {
      key: '/posts',
      icon: <PictureOutlined />,
      label: '动态管理',
    },
    {
      key: '/logs',
      icon: <FileTextOutlined />,
      label: '系统日志',
    },
  ];

  return (
    <Layout className="min-h-screen">
      {/* 侧边栏：使用 AntD 标准的固定定位写法 */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        theme="light"
        width={200}
        collapsedWidth={80}
        style={{
          overflow: 'auto',
          height: '100vh',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
        }}
        className="shadow-md"
      >
        <div className="h-16 flex items-center justify-center border-b border-gray-100 bg-white">
          <h1 className={`text-blue-600 font-bold transition-all duration-300 ${collapsed ? 'text-xl' : 'text-lg'}`}>
            {collapsed ? 'GG' : 'GoodDog Admin'}
          </h1>
        </div>
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          className="border-none mt-2"
        />
      </Sider>

      {/* 主体布局：通过 marginLeft 完美避开固定侧边栏 */}
      <Layout 
        className="transition-all duration-200"
        style={{ 
          marginLeft: collapsed ? 80 : 200,
          minHeight: '100vh',
        }}
      >
        <Header 
          className="p-0 flex items-center justify-between shadow-sm pr-6 sticky top-0 z-10" 
          style={{ 
            background: colorBgContainer,
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="w-16 h-16 text-lg"
          />
          <div className="flex items-center gap-4">
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'logout',
                    icon: <LogoutOutlined />,
                    label: '退出登录',
                    onClick: handleLogout,
                  },
                ],
              }}
              placement="bottomRight"
            >
              <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-3 py-1 rounded-md">
                <Avatar icon={<UserOutlined />} className="bg-blue-100 text-blue-600" />
                <span className="font-medium text-gray-700">管理员</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        
        <Content className="bg-[#f5f5f5] p-4">
          <div
            style={{
              padding: 20,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              minHeight: 'calc(100vh - 112px)',
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
