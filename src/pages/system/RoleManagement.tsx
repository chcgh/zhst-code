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
  message,
  Popconfirm,
  Row,
  Col,
  Tree,
  Descriptions,
  Badge,
  Select
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  SettingOutlined,
  ReloadOutlined,
  TeamOutlined
} from '@ant-design/icons'
import { formatDateTime, generateId, delay } from '@/lib/utils'

const { Search } = Input
const { TextArea } = Input

// 权限节点接口
interface PermissionNode {
  key: string
  title: string
  children?: PermissionNode[]
}

// 角色数据接口
interface Role {
  id: string
  roleCode: string
  roleName: string
  description: string
  permissions: string[]
  userCount: number
  status: 'active' | 'inactive'
  createTime: string
  updateTime: string
}

// 表单数据接口
interface RoleFormData {
  roleCode: string
  roleName: string
  description: string
  status: 'active' | 'inactive'
}

// 权限树数据
const permissionTreeData: PermissionNode[] = [
  {
    key: 'system',
    title: '系统管理',
    children: [
      { key: 'system:user', title: '用户管理' },
      { key: 'system:role', title: '角色管理' },
      { key: 'system:permission', title: '权限管理' },
      { key: 'system:config', title: '系统配置' }
    ]
  },
  {
    key: 'content',
    title: '内容管理',
    children: [
      { key: 'content:article', title: '文章管理' },
      { key: 'content:category', title: '分类管理' },
      { key: 'content:tag', title: '标签管理' },
      { key: 'content:comment', title: '评论管理' }
    ]
  },
  {
    key: 'data',
    title: '数据统计',
    children: [
      { key: 'data:dashboard', title: '数据面板' },
      { key: 'data:report', title: '报表管理' },
      { key: 'data:export', title: '数据导出' }
    ]
  },
  {
    key: 'log',
    title: '日志管理',
    children: [
      { key: 'log:operation', title: '操作日志' },
      { key: 'log:login', title: '登录日志' },
      { key: 'log:error', title: '错误日志' }
    ]
  }
]

/**
 * 角色管理页面组件
 */
const RoleManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      roleCode: 'ADMIN',
      roleName: '超级管理员',
      description: '拥有系统所有权限的超级管理员角色',
      permissions: ['system', 'system:user', 'system:role', 'system:permission', 'system:config', 'content', 'content:article', 'content:category', 'content:tag', 'content:comment', 'data', 'data:dashboard', 'data:report', 'data:export', 'log', 'log:operation', 'log:login', 'log:error'],
      userCount: 2,
      status: 'active',
      createTime: '2024-01-15 10:30:00',
      updateTime: '2024-07-30 09:15:00'
    },
    {
      id: '2',
      roleCode: 'EDITOR',
      roleName: '编辑员',
      description: '负责内容管理和数据查看的编辑员角色',
      permissions: ['content', 'content:article', 'content:category', 'content:tag', 'content:comment', 'data', 'data:dashboard', 'data:report'],
      userCount: 5,
      status: 'active',
      createTime: '2024-01-16 14:20:00',
      updateTime: '2024-07-29 16:30:00'
    },
    {
      id: '3',
      roleCode: 'VIEWER',
      roleName: '查看员',
      description: '只能查看数据和内容的查看员角色',
      permissions: ['data', 'data:dashboard', 'content'],
      userCount: 8,
      status: 'active',
      createTime: '2024-01-17 09:45:00',
      updateTime: '2024-07-28 11:20:00'
    },
    {
      id: '4',
      roleCode: 'GUEST',
      roleName: '访客',
      description: '临时访客角色，权限受限',
      permissions: ['data:dashboard'],
      userCount: 0,
      status: 'inactive',
      createTime: '2024-01-18 16:10:00',
      updateTime: '2024-07-30 08:45:00'
    }
  ])

  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [isPermissionModalVisible, setIsPermissionModalVisible] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [viewingRole, setViewingRole] = useState<Role | null>(null)
  const [permissionRole, setPermissionRole] = useState<Role | null>(null)
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([])
  const [form] = Form.useForm()

  // 过滤角色数据
  const filteredRoles = roles.filter(role =>
    role.roleName.toLowerCase().includes(searchText.toLowerCase()) ||
    role.roleCode.toLowerCase().includes(searchText.toLowerCase()) ||
    role.description.toLowerCase().includes(searchText.toLowerCase())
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
      title: '角色信息',
      dataIndex: 'roleName',
      key: 'roleName',
      width: 200,
      align: 'center' as const,
      render: (text: string, record: Role) => (
        <Space direction="vertical" size={2} style={{ whiteSpace: 'nowrap' }}>
          <Space size={4}>
            <TeamOutlined style={{ color: '#1890ff', fontSize: '14px' }} />
            <span style={{ fontWeight: 500 }}>{text}</span>
          </Space>
          <Tag style={{ margin: 0, fontSize: '11px', padding: '0 4px' }}>
            {record.roleCode}
          </Tag>
        </Space>
      )
    },
    {
      title: '描述',
      dataIndex: 'description',
      key: 'description',
      width: 250,
      align: 'center' as const,
      ellipsis: true
    },
    {
      title: '权限数量',
      dataIndex: 'permissions',
      key: 'permissions',
      width: 120,
      align: 'center' as const,
      render: (permissions: string[]) => (
        <Badge count={permissions.length} style={{ backgroundColor: '#52c41a' }} />
      )
    },
    {
      title: '用户数量',
      dataIndex: 'userCount',
      key: 'userCount',
      width: 120,
      align: 'center' as const,
      render: (count: number) => (
        <Badge count={count} style={{ backgroundColor: '#1890ff' }} />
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
      sorter: (a: Role, b: Role) => new Date(a.createTime).getTime() - new Date(b.createTime).getTime()
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 160,
      align: 'center' as const,
      sorter: (a: Role, b: Role) => new Date(a.updateTime).getTime() - new Date(b.updateTime).getTime()
    },
    {
      title: '操作',
      key: 'action',
      width: 250,
      align: 'center' as const,
      render: (_: any, record: Role) => (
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
            icon={<SettingOutlined />}
            onClick={() => handlePermissionConfig(record)}
            size="small"
          >
            权限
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
            title="确定要删除这个角色吗？"
            description="删除后该角色下的用户将失去相应权限"
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
              size="small"
              disabled={record.roleCode === 'ADMIN'}
            >
              删除
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ]

  // 处理新增角色
  const handleAdd = () => {
    setEditingRole(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 处理编辑角色
  const handleEdit = (role: Role) => {
    setEditingRole(role)
    form.setFieldsValue({
      roleCode: role.roleCode,
      roleName: role.roleName,
      description: role.description,
      status: role.status
    })
    setIsModalVisible(true)
  }

  // 处理查看详情
  const handleViewDetail = (role: Role) => {
    setViewingRole(role)
    setIsDetailModalVisible(true)
  }

  // 处理权限配置
  const handlePermissionConfig = (role: Role) => {
    setPermissionRole(role)
    setSelectedPermissions(role.permissions)
    setIsPermissionModalVisible(true)
  }

  // 处理删除角色
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await delay(500)
      setRoles(roles.filter(role => role.id !== id))
      message.success('删除角色成功')
    } catch (error) {
      message.error('删除角色失败')
    } finally {
      setLoading(false)
    }
  }

  // 处理表单提交
  const handleSubmit = async (values: RoleFormData) => {
    setLoading(true)
    try {
      await delay(1000)
      
      if (editingRole) {
        // 编辑角色
        setRoles(roles.map(role => 
          role.id === editingRole.id 
            ? { ...role, ...values, updateTime: formatDateTime(new Date()) }
            : role
        ))
        message.success('编辑角色成功')
      } else {
        // 新增角色
        const newRole: Role = {
          id: generateId(),
          ...values,
          permissions: [],
          userCount: 0,
          createTime: formatDateTime(new Date()),
          updateTime: formatDateTime(new Date())
        }
        setRoles([...roles, newRole])
        message.success('新增角色成功')
      }
      
      setIsModalVisible(false)
      form.resetFields()
    } catch (error) {
      message.error('操作失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  // 处理权限保存
  const handlePermissionSave = async () => {
    if (!permissionRole) return
    
    setLoading(true)
    try {
      await delay(500)
      setRoles(roles.map(role => 
        role.id === permissionRole.id 
          ? { ...role, permissions: selectedPermissions, updateTime: formatDateTime(new Date()) }
          : role
      ))
      message.success('权限配置保存成功')
      setIsPermissionModalVisible(false)
    } catch (error) {
      message.error('权限配置保存失败')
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

  // 获取权限名称
  const getPermissionName = (key: string): string => {
    const findPermission = (nodes: PermissionNode[]): string | null => {
      for (const node of nodes) {
        if (node.key === key) return node.title
        if (node.children) {
          const found = findPermission(node.children)
          if (found) return found
        }
      }
      return null
    }
    return findPermission(permissionTreeData) || key
  }

  return (
    <div style={{ background: 'transparent' }}>
      {/* 筛选操作区 */}
      <Card style={{ marginBottom: '16px' }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Search
              placeholder="搜索角色名称、角色代码或描述..."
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
                新增角色
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据列表区 */}
      <Card>
        <Table
          columns={columns}
          dataSource={filteredRoles}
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

      {/* 新增/编辑角色模态框 */}
      <Modal
        title={editingRole ? '编辑角色' : '新增角色'}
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
            name="roleCode"
            label="角色代码"
            rules={[
              { required: true, message: '请输入角色代码' },
              { pattern: /^[A-Z_]+$/, message: '角色代码只能包含大写字母和下划线' }
            ]}
          >
            <Input placeholder="请输入角色代码（如：ADMIN）" disabled={editingRole?.roleCode === 'ADMIN'} />
          </Form.Item>

          <Form.Item
            name="roleName"
            label="角色名称"
            rules={[
              { required: true, message: '请输入角色名称' },
              { min: 2, max: 20, message: '角色名称长度为2-20个字符' }
            ]}
          >
            <Input placeholder="请输入角色名称" />
          </Form.Item>

          <Form.Item
            name="description"
            label="角色描述"
            rules={[
              { required: true, message: '请输入角色描述' },
              { max: 200, message: '角色描述不能超过200个字符' }
            ]}
          >
            <TextArea
              placeholder="请输入角色描述"
              rows={3}
              showCount
              maxLength={200}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
            initialValue="active"
          >
            <Select placeholder="请选择状态">
              <Select.Option value="active">启用</Select.Option>
              <Select.Option value="inactive">禁用</Select.Option>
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
                {editingRole ? '更新' : '创建'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 角色详情模态框 */}
      <Modal
        title="角色详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={700}
      >
        {viewingRole && (
          <div>
            <Descriptions column={2} bordered>
              <Descriptions.Item label="角色代码" span={1}>{viewingRole.roleCode}</Descriptions.Item>
              <Descriptions.Item label="角色名称" span={1}>{viewingRole.roleName}</Descriptions.Item>
              <Descriptions.Item label="状态" span={1}>
                {getStatusTag(viewingRole.status)}
              </Descriptions.Item>
              <Descriptions.Item label="用户数量" span={1}>
                <Badge count={viewingRole.userCount} style={{ backgroundColor: '#1890ff' }} />
              </Descriptions.Item>
              <Descriptions.Item label="权限数量" span={2}>
                <Badge count={viewingRole.permissions.length} style={{ backgroundColor: '#52c41a' }} />
              </Descriptions.Item>
              <Descriptions.Item label="角色描述" span={2}>{viewingRole.description}</Descriptions.Item>
              <Descriptions.Item label="创建时间" span={1}>{viewingRole.createTime}</Descriptions.Item>
              <Descriptions.Item label="更新时间" span={1}>{viewingRole.updateTime}</Descriptions.Item>
              <Descriptions.Item label="拥有权限" span={2}>
                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  <Space wrap>
                    {viewingRole.permissions.map(permission => (
                      <Tag key={permission} color="blue">
                        {getPermissionName(permission)}
                      </Tag>
                    ))}
                  </Space>
                </div>
              </Descriptions.Item>
            </Descriptions>
          </div>
        )}
      </Modal>

      {/* 权限配置模态框 */}
      <Modal
        title={`配置权限 - ${permissionRole?.roleName}`}
        open={isPermissionModalVisible}
        onCancel={() => setIsPermissionModalVisible(false)}
        onOk={handlePermissionSave}
        okText="保存"
        cancelText="取消"
        width={600}
        confirmLoading={loading}
      >
        <div style={{ marginBottom: '16px' }}>
          <span style={{ color: '#666' }}>请选择该角色拥有的权限：</span>
        </div>
        <Tree
          checkable
          checkedKeys={selectedPermissions}
          onCheck={(checkedKeys) => {
            setSelectedPermissions(checkedKeys as string[])
          }}
          treeData={permissionTreeData}
          height={400}
        />
      </Modal>
    </div>
  )
}

export default RoleManagement