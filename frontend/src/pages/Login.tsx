/**
 * ========================================
 * 登录页面
 * ========================================
 * 
 * 【功能说明】
 * 用户登录页面,支持用户名/手机号/邮箱登录
 * 
 * 【特性】
 * - 响应式设计
 * - 表单验证
 * - 记住密码
 * - 加载状态
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Form,
  Input,
  Button,
  Checkbox,
  Card,
  Typography,
  Space,
  message,
  Row,
  Col,
} from 'antd'
import {
  UserOutlined,
  LockOutlined,
  SafetyOutlined,
  MobileOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '../store/authStore'
import { post } from '../utils/request'

const { Title, Text } = Typography

// 登录响应接口
interface LoginResponse {
  code: number
  message: string
  data: {
    token: string
    tokenType: string
    expiresIn: number
    userInfo: {
      id: number
      username: string
      realName: string
      role: 'ADMIN' | 'OPERATOR'
      avatar?: string
    }
  }
}

const Login = () => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuthStore()

  // 表单提交
  const handleSubmit = async (values: {
    username: string
    password: string
    remember: boolean
  }) => {
    setLoading(true)
    
    try {
      const response = await post<LoginResponse>('/auth/login', {
        username: values.username,
        password: values.password,
      })
      
      if (response.code === 200) {
        // 保存登录信息
        login(response.data.token, response.data.userInfo)
        message.success('登录成功')
        navigate('/')
      } else {
        message.error(response.message || '登录失败')
      }
    } catch (error) {
      // 错误已在请求拦截器中处理
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center p-4">
      <Row className="w-full max-w-5xl">
        {/* 左侧欢迎区域(PC端显示) */}
        <Col xs={0} md={12} className="flex items-center justify-center">
          <div className="text-white text-center px-8">
            <Title level={1} className="text-white mb-6">
              智能种植管理系统
            </Title>
            <Text className="text-white/90 text-lg block mb-8">
              数字化管理您的农田<br />
              从育苗到收获的全流程追踪
            </Text>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">100+</div>
                <div className="text-white/80">种子品种</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">50+</div>
                <div className="text-white/80">农田地块</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-2">1000+</div>
                <div className="text-white/80">农事记录</div>
              </div>
            </div>
          </div>
        </Col>

        {/* 右侧登录表单 */}
        <Col xs={24} md={12}>
          <Card
            className="shadow-2xl rounded-2xl"
            bodyStyle={{ padding: '40px' }}
          >
            {/* 移动端标题 */}
            <div className="md:hidden text-center mb-8">
              <Title level={3} className="text-emerald-600 mb-2">
                智能种植管理系统
              </Title>
              <Text type="secondary">数字化管理您的农田</Text>
            </div>

            {/* PC端标题 */}
            <div className="hidden md:block text-center mb-8">
              <Title level={3}>欢迎登录</Title>
              <Text type="secondary">请使用您的账号密码登录系统</Text>
            </div>

            <Form
              form={form}
              name="login"
              onFinish={handleSubmit}
              autoComplete="off"
              size="large"
            >
              <Form.Item
                name="username"
                rules={[
                  { required: true, message: '请输入用户名/手机号/邮箱' },
                ]}
              >
                <Input
                  prefix={<UserOutlined className="text-gray-400" />}
                  placeholder="用户名/手机号/邮箱"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: '请输入密码' },
                  { min: 6, message: '密码至少6位' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-gray-400" />}
                  placeholder="密码"
                />
              </Form.Item>

              <Form.Item>
                <div className="flex justify-between items-center">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>记住我</Checkbox>
                  </Form.Item>
                  <Button type="link" className="p-0">
                    忘记密码?
                  </Button>
                </div>
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  block
                  className="bg-emerald-500 hover:bg-emerald-600"
                  size="large"
                >
                  登录
                </Button>
              </Form.Item>

              <div className="text-center text-gray-500 text-sm">
                <p>默认账号: admin / admin123</p>
                <p>操作员: operator / 123456</p>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Login
