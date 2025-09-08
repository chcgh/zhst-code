import React from 'react'
import { Card, Row, Col, Button, Space, Typography, Statistic } from 'antd'
import {
  UserOutlined,
  SafetyOutlined,
  KeyOutlined,
  SettingOutlined,
  TeamOutlined,
  LockOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Text } = Typography

/**
 * 系统管理主页组件
 */
const SystemManagement: React.FC = () => {
  const navigate = useNavigate()

  // 管理模块配置
  const managementModules = [
    {
      title: '用户管理',
      description: '管理系统用户账号、个人信息、状态等',
      icon: <UserOutlined style={{ fontSize: '48px', color: '#1890ff' }} />,
      path: '/system/users',
      count: 1234,
      countLabel: '总用户数',
      features: ['用户信息管理', '账号状态控制', '登录记录查看', '批量操作']
    },
    {
      title: '角色管理',
      description: '配置系统角色、分配权限、管理角色层级',
      icon: <SafetyOutlined style={{ fontSize: '48px', color: '#722ed1' }} />,
      path: '/system/roles',
      count: 12,
      countLabel: '系统角色',
      features: ['角色创建编辑', '权限分配', '角色层级管理', '用户角色绑定']
    },
    {
      title: '权限管理',
      description: '设置系统功能权限、菜单权限、数据权限',
      icon: <KeyOutlined style={{ fontSize: '48px', color: '#fa8c16' }} />,
      path: '/system/permissions',
      count: 45,
      countLabel: '权限项目',
      features: ['菜单权限配置', '按钮权限控制', 'API权限管理', '数据权限设置']
    }
  ]

  // 系统概览统计
  const systemOverview = [
    {
      title: '在线用户',
      value: 89,
      suffix: '人',
      icon: <TeamOutlined style={{ fontSize: '24px', color: '#52c41a' }} />
    },
    {
      title: '活跃角色',
      value: 8,
      suffix: '个',
      icon: <SafetyOutlined style={{ fontSize: '24px', color: '#722ed1' }} />
    },
    {
      title: '权限节点',
      value: 156,
      suffix: '项',
      icon: <LockOutlined style={{ fontSize: '24px', color: '#fa8c16' }} />
    }
  ]

  return (
    <div style={{ background: 'transparent' }}>
      {/* 页面标题 */}
      <Card style={{ marginBottom: '16px' }}>
        <Row align="middle" justify="space-between">
          <Col>
            <Space align="center">
              <SettingOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
              <div>
                <Title level={3} style={{ margin: 0 }}>
                  系统管理
                </Title>
                <Text type="secondary">
                  管理系统用户、角色和权限配置
                </Text>
              </div>
            </Space>
          </Col>
          <Col>
            <Button type="primary" icon={<SettingOutlined />}>
              系统设置
            </Button>
          </Col>
        </Row>
      </Card>

      {/* 系统概览 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        {systemOverview.map((item, index) => (
          <Col xs={24} sm={8} key={index}>
            <Card>
              <Row align="middle">
                <Col flex="auto">
                  <Statistic
                    title={item.title}
                    value={item.value}
                    suffix={item.suffix}
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Col>
                <Col>
                  {item.icon}
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 管理模块 */}
      <Row gutter={[16, 16]}>
        {managementModules.map((module, index) => (
          <Col xs={24} lg={8} key={index}>
            <Card
              hoverable
              style={{ height: '100%' }}
              styles={{ body: { height: '100%', display: 'flex', flexDirection: 'column' } }}
            >
              {/* 模块头部 */}
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                {module.icon}
                <Title level={4} style={{ margin: '12px 0 8px 0' }}>
                  {module.title}
                </Title>
                <Text type="secondary" style={{ fontSize: '13px' }}>
                  {module.description}
                </Text>
              </div>

              {/* 统计信息 */}
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <Statistic
                  value={module.count}
                  title={module.countLabel}
                  valueStyle={{ fontSize: '24px', color: '#1890ff' }}
                />
              </div>

              {/* 功能特性 */}
              <div style={{ flex: 1, marginBottom: '20px' }}>
                <Text strong style={{ fontSize: '14px', marginBottom: '8px', display: 'block' }}>
                  主要功能：
                </Text>
                <ul style={{ margin: 0, paddingLeft: '16px' }}>
                  {module.features.map((feature, featureIndex) => (
                    <li key={featureIndex} style={{ marginBottom: '4px' }}>
                      <Text type="secondary" style={{ fontSize: '13px' }}>
                        {feature}
                      </Text>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 操作按钮 */}
              <div style={{ textAlign: 'center' }}>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate(module.path)}
                  style={{ width: '100%' }}
                >
                  进入管理
                </Button>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default SystemManagement