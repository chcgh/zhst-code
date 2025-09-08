import React, { useState } from 'react'
import { Form, Input, Button, Card, Checkbox, Typography, Space, Alert } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { toast } from 'sonner'
import { delay } from '@/lib/utils'

const { Title, Text } = Typography

interface LoginProps {
  onLogin: () => void
}

interface LoginFormData {
  username: string
  password: string
  remember: boolean
}

/**
 * 登录页面组件
 */
const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)

  // 处理登录提交
  const handleLogin = async (values: LoginFormData) => {
    setLoading(true)
    
    try {
      // 模拟登录请求
      await delay(1000)
      
      // 验证测试账号
      if (values.username === 'admin' && values.password === '123456') {
        toast.success('登录成功！')
        onLogin()
      } else {
        toast.error('用户名或密码错误！')
      }
    } catch (error) {
      toast.error('登录失败，请重试！')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <Card
        style={{
          width: 400,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          borderRadius: '8px'
        }}
        styles={{ body: { padding: '40px' } }}
      >
        {/* 标题区域 */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Title level={2} style={{ margin: 0, color: '#1890ff' }}>
            管理系统
          </Title>
          <Text type="secondary" style={{ fontSize: '14px' }}>
            欢迎登录后台管理系统
          </Text>
        </div>

        {/* 测试账号提示 */}
        <Alert
          message="测试账号信息"
          description={
            <div>
              <div>用户名: admin</div>
              <div>密码: 123456</div>
            </div>
          }
          type="info"
          showIcon
          style={{ marginBottom: '24px' }}
        />

        {/* 登录表单 */}
        <Form
          form={form}
          name="login"
          onFinish={handleLogin}
          autoComplete="off"
          size="large"
          initialValues={{
            username: 'admin',
            password: '123456',
            remember: true
          }}
        >
          <Form.Item
            name="username"
            rules={[
              { required: true, message: '请输入用户名！' },
              { min: 2, message: '用户名至少2个字符！' },
              { max: 20, message: '用户名最多20个字符！' }
            ]}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#1890ff' }} />}
              placeholder="请输入用户名"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[
              { required: true, message: '请输入密码！' },
              { min: 6, message: '密码至少6个字符！' },
              { max: 20, message: '密码最多20个字符！' }
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#1890ff' }} />}
              placeholder="请输入密码"
            />
          </Form.Item>

          <Form.Item>
            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>记住密码</Checkbox>
              </Form.Item>
              <Button type="link" style={{ padding: 0 }}>
                忘记密码？
              </Button>
            </Space>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              style={{ width: '100%', height: '40px' }}
            >
              {loading ? '登录中...' : '登录'}
            </Button>
          </Form.Item>
        </Form>

        {/* 底部信息 */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            © 2024 React 管理系统. All rights reserved.
          </Text>
        </div>
      </Card>
    </div>
  )
}

export default Login