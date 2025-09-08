import React, { useState } from 'react'
import {
  Card,
  Table,
  Button,
  Input,
  Space,
  Tag,
  Modal,
  Form,
  Select,
  message,
  Popconfirm,
  Row,
  Col,
  Avatar,
  Descriptions
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UserOutlined,
  ReloadOutlined
} from '@ant-design/icons'
import { formatDateTime, generateId, delay } from '@/lib/utils'

const { Search } = Input
const { Option } = Select

// 用户数据接口
interface User {
  id: string
  userId: string
  userName: string
  email: string
  role: string
  status: 'active' | 'inactive'
  createTime: string
  lastLogin: string
}

// 表单数据接口
interface UserFormData {
  userName: string
  email: string
  role: string
  status: 'active' | 'inactive'
}

/**
 * 用户管理页面组件
 */
const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      userId: 'U001',
      userName: '张三',
      email: 'zhangsan@example.com',
      role: '管理员',
      status: 'active',
      createTime: '2024-01-15 10:30:00',
      lastLogin: '2024-07-30 09:15:00'
    },
    {
      id: '2',
      userId: 'U002',
      userName: '李四',
      email: 'lisi@example.com',
      role: '编辑员',
      status: 'active',
      createTime: '2024-01-16 14:20:00',
      lastLogin: '2024-07-29 16:30:00'
    },
    {
      id: '3',
      userId: 'U003',
      userName: '王五',
      email: 'wangwu@example.com',
      role: '查看员',
      status: 'inactive',
      createTime: '2024-01-17 09:45:00',
      lastLogin: '2024-07-28 11:20:00'
    },
    {
      id: '4',
      userId: 'U004',
      userName: '赵六',
      email: 'zhaoliu@example.com',
      role: '编辑员',
      status: 'active',
      createTime: '2024-01-18 16:10:00',
      lastLogin: '2024-07-30 08:45:00'
    },
    {
      id: '5',
      userId: 'U005',
      userName: '钱七',
      email: 'qianqi@example.com',
      role: '查看员',
      status: 'active',
      createTime: '2024-01-19 11:25:00',
      lastLogin: '2024-07-29 14:15:00'
    }
  ])

  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [viewingUser, setViewingUser] = useState<User | null>(null)
  const [form] = Form.useForm()

  // 过滤用户数据
  const filteredUsers = users.filter(user =>
    user.userName.toLowerCase().includes(searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(searchText.toLowerCase()) ||
    user.userId.toLowerCase().includes(searchText.toLowerCase())
  )

  // 获取状态标签
  const getStatusTag = (status: string) => {
    const statusMap = {
      'active': { color: 'success', text: '启用' },
      'inactive': { color: 'error', text: '禁用' }
    }
    const config = statusMap[status as keyof typeof statusMap] || { color: 'default', text: '未知' }
    return <Tag color={config.color}>{config.text}</Tag>
  }

  // 表格列配置
  const columns = [
    {
      title: '用户信息',
      dataIndex: 'userName',
      key: 'userName',
      width: 180,
      align: 'center' as const,
      render: (text: string, record: User) => (
        <Space size={4} style={{ whiteSpace: 'nowrap' }}>
          <UserOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
          <span style={{ fontWeight: 500 }}>{text}</span>
          <Tag style={{ margin: 0, fontSize: '11px', padding: '0 4px' }}>
            {record.userId}
          </Tag>
        </Space>
      )
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      width: 200,
      align: 'center' as const
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      width: 120,
      align: 'center' as const,
      render: (role: string) => (
        <Tag color="blue">{role}</Tag>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      align: 'center' as const,
      render: (status: string) => getStatusTag(status)
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 160,
      align: 'center' as const,
      sorter: (a: User, b: User) => new Date(a.createTime).getTime() - new Date(b.createTime).getTime()
    },
    {
      title: '最后登录',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      width: 160,
      align: 'center' as const,
      sorter: (a: User, b: User) => new Date(a.lastLogin).getTime() - new Date(b.lastLogin).getTime()
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      align: 'center' as const,
      render: (_: any, record: User) => (
        <Space size={8}>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record)}
            size="small"
          >
            详情
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            size="small"
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个用户吗？"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 处理新增用户
  const handleAdd = () => {
    setEditingUser(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 处理编辑用户
  const handleEdit = (user: User) => {
    setEditingUser(user)
    form.setFieldsValue({
      userName: user.userName,
      email: user.email,
      role: user.role,
      status: user.status
    })
    setIsModalVisible(true)
  }

  // 处理查看详情
  const handleViewDetail = (user: User) => {
    setViewingUser(user)
    setIsDetailModalVisible(true)
  }

  // 处理删除用户
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await delay(500)
      setUsers(users.filter(user => user.id !== id))
      message.success('删除用户成功')
    } catch (error) {
      message.error('删除用户失败')
    } finally {
      setLoading(false)
    }
  }

  // 处理表单提交
  const handleSubmit = async (values: UserFormData) => {
    setLoading(true)
    try {
      await delay(1000)
      
      if (editingUser) {
        // 编辑用户
        setUsers(users.map(user => 
          user.id === editingUser.id 
            ? { ...user, ...values }
            : user
        ))
        message.success('编辑用户成功')
      } else {
        // 新增用户
        const newUser: User = {
          id: generateId(),
          userId: `U${String(users.length + 1).padStart(3, '0')}`,
          ...values,
          createTime: formatDateTime(new Date()),
          lastLogin: '从未登录'
        }
        setUsers([...users, newUser])
        message.success('新增用户成功')
      }
      
      setIsModalVisible(false)
      form.resetFields()
    } catch (error) {
      message.error('操作失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 处理刷新
  const handleRefresh = async () => {
    setLoading(true)
    try {
      await delay(500)
      message.success('刷新成功')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ background: 'transparent' }}>
      {/* 筛选操作区 */}
      <Card style={{ marginBottom: '16px' }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Search
              placeholder="搜索用户名、邮箱或用户ID..."
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ maxWidth: 400 }}
            />
          </Col>
          <Col>
            <Space>
              <Button
                icon={<ReloadOutlined />}
                onClick={handleRefresh}
                loading={loading}
              >
                刷新
              </Button>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAdd}
                size="large"
              >
                新增用户
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据列表区 */}
      <Card>
        <Table
          columns={columns}
          dataSource={filteredUsers}
          rowKey="id"
          loading={loading}
          scroll={{ x: 'max-content' }}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`,
            defaultPageSize: 10,
            pageSizeOptions: ['10', '20', '50', '100']
          }}
        />
      </Card>

      {/* 新增/编辑用户模态框 */}
      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
        >
          <Form.Item
            name="userName"
            label="用户名"
            rules={[
              { required: true, message: '请输入用户名' },
              { min: 2, max: 20, message: '用户名长度为2-20个字符' }
            ]}
          >
            <Input placeholder="请输入用户名" />
          </Form.Item>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select placeholder="请选择角色">
              <Option value="管理员">管理员</Option>
              <Option value="编辑员">编辑员</Option>
              <Option value="查看员">查看员</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select placeholder="请选择状态">
              <Option value="active">启用</Option>
              <Option value="inactive">禁用</Option>
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => {
                setIsModalVisible(false)
                form.resetFields()
              }}>
                取消
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                {editingUser ? '更新' : '创建'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 用户详情模态框 */}
      <Modal
        title="用户详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {viewingUser && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <Avatar
                size={80}
                style={{ backgroundColor: '#1890ff' }}
                icon={<UserOutlined />}
              />
              <div style={{ marginTop: '12px' }}>
                <h3 style={{ margin: 0 }}>{viewingUser.userName}</h3>
                <Tag color="blue">{viewingUser.role}</Tag>
                {getStatusTag(viewingUser.status)}
              </div>
            </div>
            
            <Descriptions column={1} bordered>
              <Descriptions.Item label="用户ID">{viewingUser.userId}</Descriptions.Item>
              <Descriptions.Item label="用户名">{viewingUser.userName}</Descriptions.Item>
              <Descriptions.Item label="邮箱">{viewingUser.email}</Descriptions.Item>
              <Descriptions.Item label="角色">{viewingUser.role}</Descriptions.Item>
              <Descriptions.Item label="状态">
                {getStatusTag(viewingUser.status)}
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">{viewingUser.createTime}</Descriptions.Item>
              <Descriptions.Item label="最后登录">{viewingUser.lastLogin}</Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default UserManagement