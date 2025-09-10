import React, { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import {
  Layout,
  Menu,
  Button,
  Avatar,
  Dropdown,
  Space,
  Typography
} from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
  SafetyOutlined,
  KeyOutlined
} from '@ant-design/icons'
import { toast } from 'sonner'
import Breadcrumb from '@/components/Breadcrumb'
import Login from '@/pages/Login'
import Home from '@/pages/Home'
import SystemManagement from '@/pages/SystemManagement'
import UserManagement from '@/pages/system/UserManagement'
import RoleManagement from '@/pages/system/RoleManagement'
import PermissionManagement from '@/pages/system/PermissionManagement'

const { Header, Sider, Content } = Layout
const { Text } = Typography

// 菜单配置
const menuItems = [
  {
    key: '/',
    icon: <HomeOutlined />,
    label: '首页',
  },
  {
    key: '/system',
    icon: <SettingOutlined />,
    label: '系统管理',
    children: [
      { key: '/system/users', icon: <UserOutlined />, label: '用户管理' },
      { key: '/system/roles', icon: <SafetyOutlined />, label: '角色管理' },
      { key: '/system/permissions', icon: <KeyOutlined />, label: '权限管理' },
    ],
  },
]

// 模拟登录状态管理
const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem('isLoggedIn') === 'true'
  })

  const login = () => {
    setIsLoggedIn(true)
    localStorage.setItem('isLoggedIn', 'true')
  }

  const logout = () => {
    setIsLoggedIn(false)
    localStorage.removeItem('isLoggedIn')
    toast.success('退出登录成功')
  }

  return { isLoggedIn, login, logout }
}

// 主布局组件接口
interface MainLayoutProps {
  logout: () => void
}

// 主布局组件
const MainLayout: React.FC<MainLayoutProps> = ({ logout }) => {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // 用户下拉菜单
  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: '个人信息',
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: () => {
        logout()
        navigate('/login')
      },
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 侧边栏 */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{ background: '#fff' }}
        width={256}
      >
        {/* Logo区域 */}
        <div
          style={{
            height: 32,
            margin: 16,
            background: '#f0f2f5',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#1890ff',
            fontWeight: 'bold',
            fontSize: '16px'
          }}
        >
          {collapsed ? 'MS' : '管理系统'}
        </div>

        {/* 导航菜单 */}
        <Menu
          theme="light"
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={['/system']}
          items={menuItems}
          onClick={({ key }) => {
            navigate(key)
          }}
          style={{
            background: '#fff',
            border: 'none'
          }}
        />
      </Sider>

      <Layout>
        {/* 顶部栏 */}
        <Header
          style={{
            background: '#fff',
            padding: '0 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgba(0,21,41,.08)'
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />

          <Space>
            <Text type="secondary">欢迎回来，管理员</Text>
            <Dropdown
              menu={{ items: userMenuItems }}
              placement="bottomRight"
              arrow
            >
              <Avatar
                style={{
                  backgroundColor: '#1890ff',
                  cursor: 'pointer'
                }}
                icon={<UserOutlined />}
              />
            </Dropdown>
          </Space>
        </Header>

        {/* 主内容区 */}
        <Content
          style={{
            background: 'transparent',
            margin: '16px',
            minHeight: 'calc(100vh - 112px)'
          }}
        >
          <Breadcrumb />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/system" element={<SystemManagement />} />
            <Route path="/system/users" element={<UserManagement />} />
            <Route path="/system/roles" element={<RoleManagement />} />
            <Route path="/system/permissions" element={<PermissionManagement />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  )
}

// 主应用组件
const App: React.FC = () => {
  const { isLoggedIn, login, logout } = useAuth()
  const location = useLocation()

  // 如果未登录且不在登录页面，显示登录页
  if (!isLoggedIn && location.pathname !== '/login') {
    return <Login onLogin={login} />
  }

  // 如果已登录但在登录页面，重定向到首页
  if (isLoggedIn && location.pathname === '/login') {
    return <MainLayout logout={logout} />
  }

  // 登录页面
  if (location.pathname === '/login') {
    return <Login onLogin={login} />
  }

  // 主应用布局
  return <MainLayout logout={logout} />
}

export default App