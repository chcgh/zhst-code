import React from 'react'
import { Breadcrumb as AntBreadcrumb } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  HomeOutlined,
  SettingOutlined,
  UserOutlined,
  SafetyOutlined,
  KeyOutlined
} from '@ant-design/icons'

// 路由配置映射
const routeConfig: Record<string, { title: string; icon?: React.ReactNode }> = {
  '/': { title: '首页', icon: <HomeOutlined /> },
  '/system': { title: '系统管理', icon: <SettingOutlined /> },
  '/system/users': { title: '用户管理', icon: <UserOutlined /> },
  '/system/roles': { title: '角色管理', icon: <SafetyOutlined /> },
  '/system/permissions': { title: '权限管理', icon: <KeyOutlined /> },
}

/**
 * 面包屑导航组件
 * 根据当前路由自动生成面包屑路径
 */
export const Breadcrumb: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // 生成面包屑项目
  const generateBreadcrumbItems = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean)
    const items = []

    // 添加首页
    items.push({
      title: (
        <span
          className="flex items-center gap-1 cursor-pointer hover:text-blue-500"
          onClick={() => navigate('/')}
        >
          {routeConfig['/'].icon}
          {routeConfig['/'].title}
        </span>
      ),
    })

    // 构建路径并添加面包屑项
    let currentPath = ''
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`
      const config = routeConfig[currentPath]
      
      if (config) {
        const isLast = index === pathSegments.length - 1
        
        items.push({
          title: isLast ? (
            // 当前页面不可点击
            <span className="flex items-center gap-1">
              {config.icon}
              {config.title}
            </span>
          ) : (
            // 非当前页面可点击
            <span
              className="flex items-center gap-1 cursor-pointer hover:text-blue-500"
              onClick={() => navigate(currentPath)}
            >
              {config.icon}
              {config.title}
            </span>
          ),
        })
      }
    })

    return items
  }

  const breadcrumbItems = generateBreadcrumbItems()

  // 如果只有首页，不显示面包屑
  if (breadcrumbItems.length <= 1) {
    return null
  }

  return (
    <div
      style={{
        borderBottom: '1px solid #f0f0f0',
        marginBottom: '16px',
        paddingBottom: '12px'
      }}
    >
      <AntBreadcrumb
        items={breadcrumbItems}
        style={{ fontSize: '14px' }}
      />
    </div>
  )
}

export default Breadcrumb