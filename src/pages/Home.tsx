import React from 'react'
import { Card, Row, Col, Statistic, Avatar, Tag, Button, Space, List, Typography } from 'antd'
import {
  UserOutlined,
  TeamOutlined,
  SafetyOutlined,
  KeyOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  PlusOutlined,
  SettingOutlined,
  FileTextOutlined,
  BarChartOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { formatDateTime } from '@/lib/utils'

const { Title, Text } = Typography

/**
 * 首页组件
 */
const Home: React.FC = () => {
  const navigate = useNavigate()

  // 模拟数据统计
  const statistics = [
    {
      title: '总用户数',
      value: 1234,
      precision: 0,
      valueStyle: { color: '#3f8600' },
      prefix: <ArrowUpOutlined />,
      suffix: '人',
      icon: <UserOutlined style={{ fontSize: '24px', color: '#52c41a' }} />
    },
    {
      title: '在线用户',
      value: 89,
      precision: 0,
      valueStyle: { color: '#1890ff' },
      suffix: '人',
      icon: <TeamOutlined style={{ fontSize: '24px', color: '#1890ff' }} />
    },
    {
      title: '系统角色',
      value: 12,
      precision: 0,
      valueStyle: { color: '#722ed1' },
      suffix: '个',
      icon: <SafetyOutlined style={{ fontSize: '24px', color: '#722ed1' }} />
    },
    {
      title: '权限数量',
      value: 45,
      precision: 0,
      valueStyle: { color: '#fa8c16' },
      suffix: '项',
      icon: <KeyOutlined style={{ fontSize: '24px', color: '#fa8c16' }} />
    }
  ]

  // 快捷操作
  const quickActions = [
    {
      title: '用户管理',
      description: '管理系统用户信息',
      icon: <UserOutlined style={{ fontSize: '32px', color: '#1890ff' }} />,
      path: '/system/users'
    },
    {
      title: '角色管理',
      description: '配置用户角色权限',
      icon: <SafetyOutlined style={{ fontSize: '32px', color: '#722ed1' }} />,
      path: '/system/roles'
    },
    {
      title: '权限管理',
      description: '设置系统访问权限',
      icon: <KeyOutlined style={{ fontSize: '32px', color: '#fa8c16' }} />,
      path: '/system/permissions'
    }
  ]

  // 最近活动
  const recentActivities = [
    {
      id: '1',
      user: '张三',
      action: '登录系统',
      type: 'login',
      time: '2024-01-15 10:30:00'
    },
    {
      id: '2',
      user: '李四',
      action: '编辑用户信息',
      type: 'edit',
      time: '2024-01-15 10:25:00'
    },
    {
      id: '3',
      user: '王五',
      action: '新增角色',
      type: 'create',
      time: '2024-01-15 10:20:00'
    },
    {
      id: '4',
      user: '赵六',
      action: '删除权限',
      type: 'delete',
      time: '2024-01-15 10:15:00'
    },
    {
      id: '5',
      user: '钱七',
      action: '登录系统',
      type: 'login',
      time: '2024-01-15 10:10:00'
    }
  ]

  // 系统状态
  const systemStatus = [
    {
      title: 'CPU使用率',
      value: 45,
      status: 'normal',
      icon: <BarChartOutlined />
    },
    {
      title: '内存使用率',
      value: 68,
      status: 'warning',
      icon: <ExclamationCircleOutlined />
    },
    {
      title: '系统运行时间',
      value: '15天3小时',
      status: 'good',
      icon: <ClockCircleOutlined />
    }
  ]

  // 获取操作类型标签
  const getActionTag = (type: string) => {
    const typeMap: Record<string, { color: string; text: string }> = {
      login: { color: 'blue', text: '登录' },
      edit: { color: 'orange', text: '编辑' },
      create: { color: 'green', text: '新增' },
      delete: { color: 'red', text: '删除' }
    }
    const config = typeMap[type] || { color: 'default', text: '未知' }
    return <Tag color={config.color}>{config.text}</Tag>
  }

  // 获取状态颜色
  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      normal: '#52c41a',
      warning: '#faad14',
      good: '#1890ff',
      error: '#ff4d4f'
    }
    return colorMap[status] || '#d9d9d9'
  }

  return (
    <div style={{ background: 'transparent' }}>
      {/* 欢迎信息卡片 */}
      <Card style={{ marginBottom: '16px' }}>
        <Row align="middle" justify="space-between">
          <Col>
            <Space direction="vertical" size={4}>
              <Title level={3} style={{ margin: 0 }}>
                欢迎回来，管理员！
              </Title>
              <Text type="secondary">
                今天是 {formatDateTime(new Date(), 'date')}，祝您工作愉快
              </Text>
            </Space>
          </Col>
          <Col>
            <Space>
              <Button type="primary" icon={<PlusOutlined />}>
                快速创建
              </Button>
              <Button icon={<SettingOutlined />}>
                系统设置
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据统计区域 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        {statistics.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card>
              <Row align="middle">
                <Col flex="auto">
                  <Statistic
                    title={stat.title}
                    value={stat.value}
                    precision={stat.precision}
                    valueStyle={stat.valueStyle}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </Col>
                <Col>
                  {stat.icon}
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 功能区域 */}
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        {/* 快捷操作 */}
        <Col xs={24} lg={12}>
          <Card title="快捷操作" extra={<Button type="link">更多</Button>}>
            <Row gutter={[16, 16]}>
              {quickActions.map((action, index) => (
                <Col span={8} key={index}>
                  <Card
                    size="small"
                    hoverable
                    style={{ textAlign: 'center', cursor: 'pointer' }}
                    onClick={() => navigate(action.path)}
                    styles={{ body: { padding: '16px 8px' } }}
                  >
                    <Space direction="vertical" size={8}>
                      {action.icon}
                      <div>
                        <div style={{ fontWeight: 500, fontSize: '14px' }}>
                          {action.title}
                        </div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                          {action.description}
                        </Text>
                      </div>
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>

        {/* 最近活动 */}
        <Col xs={24} lg={12}>
          <Card title="最近活动" extra={<Button type="link">查看全部</Button>}>
            <List
              size="small"
              dataSource={recentActivities}
              renderItem={(item) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        style={{ backgroundColor: '#1890ff' }}
                        icon={<UserOutlined />}
                      />
                    }
                    title={
                      <Space>
                        <span>{item.user}</span>
                        {getActionTag(item.type)}
                        <span>{item.action}</span>
                      </Space>
                    }
                    description={
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        {item.time}
                      </Text>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* 系统状态区域 */}
      <Row gutter={[16, 16]}>
        {systemStatus.map((status, index) => (
          <Col xs={24} sm={8} key={index}>
            <Card>
              <Row align="middle">
                <Col flex="auto">
                  <Space direction="vertical" size={4}>
                    <Text type="secondary">{status.title}</Text>
                    <div style={{ fontSize: '20px', fontWeight: 500 }}>
                      {typeof status.value === 'number' ? `${status.value}%` : status.value}
                    </div>
                  </Space>
                </Col>
                <Col>
                  <div
                    style={{
                      fontSize: '24px',
                      color: getStatusColor(status.status)
                    }}
                  >
                    {status.icon}
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}

export default Home