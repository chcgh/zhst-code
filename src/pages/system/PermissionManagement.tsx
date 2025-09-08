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
  Tree,
  Descriptions,
  Badge,
  Tooltip
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  ReloadOutlined,
  SafetyOutlined,
  FolderOutlined,
  FileOutlined
} from '@ant-design/icons'
import { formatDateTime, generateId, delay } from '@/lib/utils'

const { Search } = Input
const { TextArea } = Input
const { Option } = Select

// 权限数据接口
interface Permission {
  id: string
  permissionCode: string
  permissionName: string
  permissionType: 'menu' | 'button' | 'api'
  parentId: string | null
  path?: string
  icon?: string
  description: string
  sort: number
  status: 'active' | 'inactive'
  createTime: string
  updateTime: string
  children?: Permission[]
}

// 表单数据接口
interface PermissionFormData {
  permissionCode: string
  permissionName: string
  permissionType: 'menu' | 'button' | 'api'
  parentId: string | null
  path?: string
  icon?: string
  description: string
  sort: number
  status: 'active' | 'inactive'
}

/**
 * 权限管理页面组件
 */
const PermissionManagement: React.FC = () => {
  const [permissions, setPermissions] = useState<Permission[]>([
    {
      id: '1',
      permissionCode: 'system',
      permissionName: '系统管理',
      permissionType: 'menu',
      parentId: null,
      path: '/system',
      icon: 'SettingOutlined',
      description: '系统管理模块',
      sort: 1,
      status: 'active',
      createTime: '2024-01-15 10:30:00',
      updateTime: '2024-07-30 09:15:00',
      children: [
        {
          id: '2',
          permissionCode: 'system:user',
          permissionName: '用户管理',
          permissionType: 'menu',
          parentId: '1',
          path: '/system/user',
          icon: 'UserOutlined',
          description: '用户管理页面',
          sort: 1,
          status: 'active',
          createTime: '2024-01-15 10:31:00',
          updateTime: '2024-07-30 09:16:00'
        },
        {
          id: '3',
          permissionCode: 'system:role',
          permissionName: '角色管理',
          permissionType: 'menu',
          parentId: '1',
          path: '/system/role',
          icon: 'TeamOutlined',
          description: '角色管理页面',
          sort: 2,
          status: 'active',
          createTime: '2024-01-15 10:32:00',
          updateTime: '2024-07-30 09:17:00'
        },
        {
          id: '4',
          permissionCode: 'system:permission',
          permissionName: '权限管理',
          permissionType: 'menu',
          parentId: '1',
          path: '/system/permission',
          icon: 'SafetyOutlined',
          description: '权限管理页面',
          sort: 3,
          status: 'active',
          createTime: '2024-01-15 10:33:00',
          updateTime: '2024-07-30 09:18:00'
        }
      ]
    },
    {
      id: '5',
      permissionCode: 'user:add',
      permissionName: '新增用户',
      permissionType: 'button',
      parentId: '2',
      description: '新增用户按钮权限',
      sort: 1,
      status: 'active',
      createTime: '2024-01-15 10:34:00',
      updateTime: '2024-07-30 09:19:00'
    },
    {
      id: '6',
      permissionCode: 'user:edit',
      permissionName: '编辑用户',
      permissionType: 'button',
      parentId: '2',
      description: '编辑用户按钮权限',
      sort: 2,
      status: 'active',
      createTime: '2024-01-15 10:35:00',
      updateTime: '2024-07-30 09:20:00'
    },
    {
      id: '7',
      permissionCode: 'user:delete',
      permissionName: '删除用户',
      permissionType: 'button',
      parentId: '2',
      description: '删除用户按钮权限',
      sort: 3,
      status: 'active',
      createTime: '2024-01-15 10:36:00',
      updateTime: '2024-07-30 09:21:00'
    },
    {
      id: '8',
      permissionCode: 'api:user:list',
      permissionName: '用户列表API',
      permissionType: 'api',
      parentId: '2',
      path: '/api/users',
      description: '获取用户列表的API权限',
      sort: 4,
      status: 'active',
      createTime: '2024-01-15 10:37:00',
      updateTime: '2024-07-30 09:22:00'
    }
  ])

  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false)
  const [editingPermission, setEditingPermission] = useState<Permission | null>(null)
  const [viewingPermission, setViewingPermission] = useState<Permission | null>(null)
  const [expandedKeys, setExpandedKeys] = useState<string[]>(['1'])
  const [form] = Form.useForm()

  // 将扁平数据转换为树形结构
  const buildPermissionTree = (permissions: Permission[]): Permission[] => {
    const permissionMap = new Map<string, Permission>()
    const rootPermissions: Permission[] = []

    // 创建权限映射
    permissions.forEach(permission => {
      permissionMap.set(permission.id, { ...permission, children: [] })
    })

    // 构建树形结构
    permissions.forEach(permission => {
      const permissionNode = permissionMap.get(permission.id)!
      if (permission.parentId && permissionMap.has(permission.parentId)) {
        const parent = permissionMap.get(permission.parentId)!
        if (!parent.children) parent.children = []
        parent.children.push(permissionNode)
      } else {
        rootPermissions.push(permissionNode)
      }
    })

    return rootPermissions
  }

  // 获取扁平化的权限列表（用于表格显示）
  const getFlatPermissions = (permissions: Permission[], level = 0): (Permission & { level: number })[] => {
    let result: (Permission & { level: number })[] = []
    permissions.forEach(permission => {
      result.push({ ...permission, level })
      if (permission.children && permission.children.length > 0) {
        result = result.concat(getFlatPermissions(permission.children, level + 1))
      }
    })
    return result
  }

  const treeData = buildPermissionTree(permissions)
  const flatPermissions = getFlatPermissions(treeData)

  // 过滤权限数据
  const filteredPermissions = flatPermissions.filter(permission =>
    permission.permissionName.toLowerCase().includes(searchText.toLowerCase()) ||
    permission.permissionCode.toLowerCase().includes(searchText.toLowerCase()) ||
    permission.description.toLowerCase().includes(searchText.toLowerCase())
  )

  // 获取权限类型标签
  const getPermissionTypeTag = (type: string) => {
    const typeMap = {
      'menu': { color: 'blue', text: '菜单', icon: <FolderOutlined /> },
      'button': { color: 'green', text: '按钮', icon: <FileOutlined /> },
      'api': { color: 'orange', text: 'API', icon: <SafetyOutlined /> }
    }
    const config = typeMap[type as keyof typeof typeMap] || { color: 'default', text: '未知', icon: null }
    return (
      <Tag color={config.color} icon={config.icon}>
        {config.text}
      </Tag>
    )
  }

  // 获取状态标签
  const getStatusTag = (status: string) => {
    const statusMap = {
      'active': { color: 'success', text: '启用' },
      'inactive': { color: 'error', text: '禁用' }
    }
    const config = statusMap[status as keyof typeof statusMap] || { color: 'default', text: '未知' }
    return <Tag color={config.color}>{config.text}</Tag>
  }

  // 获取父级权限选项
  const getParentOptions = (permissions: Permission[], excludeId?: string): any[] => {
    const buildOptions = (perms: Permission[], level = 0): any[] => {
      let options: any[] = []
      perms.forEach(perm => {
        if (perm.id !== excludeId) {
          options.push({
            value: perm.id,
            label: '　'.repeat(level) + perm.permissionName,
            disabled: perm.permissionType !== 'menu'
          })
          if (perm.children && perm.children.length > 0) {
            options = options.concat(buildOptions(perm.children, level + 1))
          }
        }
      })
      return options
    }
    return [{ value: null, label: '根级权限' }, ...buildOptions(permissions)]
  }

  // 表格列配置
  const columns = [
    {
      title: '权限名称',
      dataIndex: 'permissionName',
      key: 'permissionName',
      width: 250,
      render: (text: string, record: Permission & { level: number }) => (
        <div style={{ paddingLeft: `${record.level * 20}px` }}>
          <Space size={4}>
            {record.permissionType === 'menu' ? <FolderOutlined /> : 
             record.permissionType === 'button' ? <FileOutlined /> : <SafetyOutlined />}
            <span style={{ fontWeight: record.level === 0 ? 500 : 'normal' }}>{text}</span>
          </Space>
        </div>
      )
    },
    {
      title: '权限代码',
      dataIndex: 'permissionCode',
      key: 'permissionCode',
      width: 180,
      align: 'center' as const,
      render: (code: string) => (
        <Tag style={{ fontFamily: 'monospace' }}>{code}</Tag>
      )
    },
    {
      title: '权限类型',
      dataIndex: 'permissionType',
      key: 'permissionType',
      width: 120,
      align: 'center' as const,
      render: (type: string) => getPermissionTypeTag(type)
    },
    {
      title: '路径/接口',
      dataIndex: 'path',
      key: 'path',
      width: 180,
      align: 'center' as const,
      render: (path: string) => path ? (
        <Tag color="cyan" style={{ fontFamily: 'monospace' }}>{path}</Tag>
      ) : '-'
    },
    {
      title: '排序',
      dataIndex: 'sort',
      key: 'sort',
      width: 80,
      align: 'center' as const,
      sorter: (a: Permission, b: Permission) => a.sort - b.sort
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
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
      width: 160,
      align: 'center' as const,
      sorter: (a: Permission, b: Permission) => new Date(a.updateTime).getTime() - new Date(b.updateTime).getTime()
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      align: 'center' as const,
      render: (_: any, record: Permission) => (
        <Space size={8}>
          <Tooltip title="查看详情">
            <Button
              type="link"
              icon={<EyeOutlined />}
              onClick={() => handleViewDetail(record)}
              size="small"
            />
          </Tooltip>
          <Tooltip title="编辑权限">
            <Button
              type="link"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
              size="small"
            />
          </Tooltip>
          <Tooltip title="删除权限">
            <Popconfirm
              title="确定要删除这个权限吗？"
              description="删除后子权限也将被删除"
              onConfirm={() => handleDelete(record.id)}
              okText="确定"
              cancelText="取消"
            >
              <Button
                type="link"
                danger
                icon={<DeleteOutlined />}
                size="small"
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      )
    }
  ]

  // 处理新增权限
  const handleAdd = () => {
    setEditingPermission(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  // 处理编辑权限
  const handleEdit = (permission: Permission) => {
    setEditingPermission(permission)
    form.setFieldsValue({
      permissionCode: permission.permissionCode,
      permissionName: permission.permissionName,
      permissionType: permission.permissionType,
      parentId: permission.parentId,
      path: permission.path,
      icon: permission.icon,
      description: permission.description,
      sort: permission.sort,
      status: permission.status
    })
    setIsModalVisible(true)
  }

  // 处理查看详情
  const handleViewDetail = (permission: Permission) => {
    setViewingPermission(permission)
    setIsDetailModalVisible(true)
  }

  // 处理删除权限
  const handleDelete = async (id: string) => {
    setLoading(true)
    try {
      await delay(500)
      // 递归删除权限及其子权限
      const deletePermissionAndChildren = (permissions: Permission[], targetId: string): Permission[] => {
        return permissions.filter(permission => {
          if (permission.id === targetId) return false
          if (permission.children) {
            permission.children = deletePermissionAndChildren(permission.children, targetId)
          }
          return true
        })
      }
      setPermissions(permissions.filter(p => p.id !== id && p.parentId !== id))
      message.success('删除权限成功')
    } catch (error) {
      message.error('删除权限失败')
    } finally {
      setLoading(false)
    }
  }

  // 处理表单提交
  const handleSubmit = async (values: PermissionFormData) => {
    setLoading(true)
    try {
      await delay(1000)
      
      if (editingPermission) {
        // 编辑权限
        setPermissions(permissions.map(permission => 
          permission.id === editingPermission.id 
            ? { ...permission, ...values, updateTime: formatDateTime(new Date()) }
            : permission
        ))
        message.success('编辑权限成功')
      } else {
        // 新增权限
        const newPermission: Permission = {
          id: generateId(),
          ...values,
          createTime: formatDateTime(new Date()),
          updateTime: formatDateTime(new Date())
        }
        setPermissions([...permissions, newPermission])
        message.success('新增权限成功')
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

  // 获取父级权限名称
  const getParentName = (parentId: string | null): string => {
    if (!parentId) return '根级权限'
    const parent = permissions.find(p => p.id === parentId)
    return parent ? parent.permissionName : '未知'
  }

  return (
    <div style={{ background: 'transparent' }}>
      {/* 筛选操作区 */}
      <Card style={{ marginBottom: '16px' }}>
        <Row gutter={16} align="middle">
          <Col flex="auto">
            <Search
              placeholder="搜索权限名称、权限代码或描述..."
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
                新增权限
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* 数据列表区 */}
      <Card>
        <Table
          columns={columns}
          dataSource={filteredPermissions}
          rowKey="id"
          loading={loading}
          pagination={false}
          scroll={{ x: 'max-content' }}
          expandable={{
            expandedRowKeys: expandedKeys,
            onExpandedRowsChange: (keys) => setExpandedKeys(keys as string[]),
            childrenColumnName: 'children_disabled' // 禁用默认的children展开
          }}
        />
      </Card>

      {/* 新增/编辑权限模态框 */}
      <Modal
        title={editingPermission ? '编辑权限' : '新增权限'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false)
          form.resetFields()
        }}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="permissionCode"
                label="权限代码"
                rules={[
                  { required: true, message: '请输入权限代码' },
                  { pattern: /^[a-zA-Z0-9:_-]+$/, message: '权限代码只能包含字母、数字、冒号、下划线和横线' }
                ]}
              >
                <Input placeholder="请输入权限代码（如：system:user:add）" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="permissionName"
                label="权限名称"
                rules={[
                  { required: true, message: '请输入权限名称' },
                  { min: 2, max: 20, message: '权限名称长度为2-20个字符' }
                ]}
              >
                <Input placeholder="请输入权限名称" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="permissionType"
                label="权限类型"
                rules={[{ required: true, message: '请选择权限类型' }]}
              >
                <Select placeholder="请选择权限类型">
                  <Option value="menu">菜单</Option>
                  <Option value="button">按钮</Option>
                  <Option value="api">API</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="parentId"
                label="父级权限"
              >
                <Select
                  placeholder="请选择父级权限"
                  allowClear
                  options={getParentOptions(treeData, editingPermission?.id)}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="path"
                label="路径/接口"
                tooltip="菜单路径或API接口地址"
              >
                <Input placeholder="请输入路径或接口地址" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="icon"
                label="图标"
                tooltip="菜单图标名称"
              >
                <Input placeholder="请输入图标名称" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="sort"
                label="排序"
                rules={[{ required: true, message: '请输入排序值' }]}
                initialValue={1}
              >
                <Input type="number" placeholder="请输入排序值" min={1} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="status"
                label="状态"
                rules={[{ required: true, message: '请选择状态' }]}
                initialValue="active"
              >
                <Select placeholder="请选择状态">
                  <Option value="active">启用</Option>
                  <Option value="inactive">禁用</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="description"
            label="权限描述"
            rules={[
              { required: true, message: '请输入权限描述' },
              { max: 200, message: '权限描述不能超过200个字符' }
            ]}
          >
            <TextArea
              placeholder="请输入权限描述"
              rows={3}
              showCount
              maxLength={200}
            />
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
                {editingPermission ? '更新' : '创建'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* 权限详情模态框 */}
      <Modal
        title="权限详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {viewingPermission && (
          <Descriptions column={2} bordered>
            <Descriptions.Item label="权限代码" span={1}>
              <Tag style={{ fontFamily: 'monospace' }}>{viewingPermission.permissionCode}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="权限名称" span={1}>{viewingPermission.permissionName}</Descriptions.Item>
            <Descriptions.Item label="权限类型" span={1}>
              {getPermissionTypeTag(viewingPermission.permissionType)}
            </Descriptions.Item>
            <Descriptions.Item label="状态" span={1}>
              {getStatusTag(viewingPermission.status)}
            </Descriptions.Item>
            <Descriptions.Item label="父级权限" span={1}>
              {getParentName(viewingPermission.parentId)}
            </Descriptions.Item>
            <Descriptions.Item label="排序" span={1}>{viewingPermission.sort}</Descriptions.Item>
            <Descriptions.Item label="路径/接口" span={2}>
              {viewingPermission.path ? (
                <Tag color="cyan" style={{ fontFamily: 'monospace' }}>{viewingPermission.path}</Tag>
              ) : '-'}
            </Descriptions.Item>
            <Descriptions.Item label="图标" span={2}>
              {viewingPermission.icon || '-'}
            </Descriptions.Item>
            <Descriptions.Item label="权限描述" span={2}>{viewingPermission.description}</Descriptions.Item>
            <Descriptions.Item label="创建时间" span={1}>{viewingPermission.createTime}</Descriptions.Item>
            <Descriptions.Item label="更新时间" span={1}>{viewingPermission.updateTime}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  )
}

export default PermissionManagement