/**
 * ========================================
 * 个人中心页面
 * ========================================
 * 
 * 【功能说明】
 * 展示和编辑个人信息
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { Card, Avatar, Descriptions, Button, Form, Input, Tabs, message } from 'antd'
import { UserOutlined, LockOutlined, EditOutlined, SaveOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { useAuthStore } from '../store/authStore'

const { TabPane } = Tabs

const Profile = () => {
  const { userInfo } = useAuthStore()
  const [editing, setEditing] = useState(false)
  const [passwordForm] = Form.useForm()

  const handleSave = () => {
    message.success('保存成功')
    setEditing(false)
  }

  const handleChangePassword = () => {
    passwordForm.validateFields().then(() => {
      message.success('密码修改成功')
      passwordForm.resetFields()
    })
  }

  return (
    <div>
      <Tabs defaultActiveKey="info">
        <TabPane tab="基本信息" key="info">
          <Card>
            <div className="flex items-center mb-6">
              <Avatar size={80} icon={<UserOutlined />} className="bg-emerald-500" />
              <div className="ml-4">
                <h3 className="text-xl font-bold">{userInfo?.realName || userInfo?.username}</h3>
                <p className="text-gray-500">{userInfo?.role === 'ADMIN' ? '管理员' : '操作员'}</p>
              </div>
            </div>

            {editing ? (
              <Form layout="vertical">
                <Form.Item label="真实姓名">
                  <Input defaultValue={userInfo?.realName} />
                </Form.Item>
                <Form.Item label="手机号">
                  <Input defaultValue={userInfo?.phone} />
                </Form.Item>
                <Form.Item label="邮箱">
                  <Input defaultValue={userInfo?.email} />
                </Form.Item>
                <Button type="primary" icon={<SaveOutlined />} onClick={handleSave} className="bg-emerald-500 hover:bg-emerald-600">
                  保存
                </Button>
              </Form>
            ) : (
              <>
                <Descriptions column={2} bordered>
                  <Descriptions.Item label="用户名">{userInfo?.username}</Descriptions.Item>
                  <Descriptions.Item label="角色">{userInfo?.role === 'ADMIN' ? '管理员' : '操作员'}</Descriptions.Item>
                  <Descriptions.Item label="手机号">{userInfo?.phone || '-'}</Descriptions.Item>
                  <Descriptions.Item label="邮箱">{userInfo?.email || '-'}</Descriptions.Item>
                </Descriptions>
                <Button type="primary" icon={<EditOutlined />} onClick={() => setEditing(true)} className="mt-4 bg-emerald-500 hover:bg-emerald-600">
                  编辑资料
                </Button>
              </>
            )}
          </Card>
        </TabPane>

        <TabPane tab="修改密码" key="password">
          <Card>
            <Form form={passwordForm} layout="vertical">
              <Form.Item
                label="当前密码"
                name="oldPassword"
                rules={[{ required: true, message: '请输入当前密码' }]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="当前密码" />
              </Form.Item>
              <Form.Item
                label="新密码"
                name="newPassword"
                rules={[{ required: true, message: '请输入新密码' }, { min: 6, message: '密码至少6位' }]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="新密码" />
              </Form.Item>
              <Form.Item
                label="确认新密码"
                name="confirmPassword"
                rules={[
                  { required: true, message: '请确认新密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('newPassword') === value) {
                        return Promise.resolve()
                      }
                      return Promise.reject(new Error('两次输入的密码不一致'))
                    },
                  }),
                ]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="确认新密码" />
              </Form.Item>
              <Button type="primary" onClick={handleChangePassword} className="bg-emerald-500 hover:bg-emerald-600">
                修改密码
              </Button>
            </Form>
          </Card>
        </TabPane>
      </Tabs>
    </div>
  )
}

export default Profile
