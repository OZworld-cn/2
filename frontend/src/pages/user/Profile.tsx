/**
 * 个人资料页面
 * 
 * 功能说明：
 * 1. 展示当前登录用户信息
 * 2. 支持修改个人信息
 * 3. 修改密码
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Space,
  message,
  Avatar,
  Upload,
  Tabs,
  Descriptions,
  Tag,
  Divider,
  Typography
} from 'antd';
import {
  UserOutlined,
  UploadOutlined,
  PhoneOutlined,
  MailOutlined,
  LockOutlined,
  SaveOutlined,
  EditOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TabPane } = Tabs;

/**
 * 个人资料页面组件
 */
const Profile: React.FC = () => {
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();
  
  const [loading, setLoading] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const [editing, setEditing] = useState(false);

  // 模拟当前用户信息
  const currentUser = {
    username: 'admin',
    realName: '系统管理员',
    phone: '13800138000',
    email: 'admin@farm.com',
    roles: ['ADMIN'],
    createTime: '2024-01-01 00:00:00',
    lastLoginTime: '2024-01-15 09:30:00'
  };

  const handleUpdateProfile = async (values: any) => {
    setLoading(true);
    try {
      // await userApi.updateProfile(values);
      message.success('资料更新成功');
      setEditing(false);
    } catch (error) {
      message.error('更新失败');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (values: any) => {
    setLoading(true);
    try {
      // await userApi.changePassword(values);
      message.success('密码修改成功');
      passwordForm.resetFields();
    } catch (error) {
      message.error('密码修改失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <Card style={{ marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>
          <UserOutlined /> 个人资料
        </Title>
      </Card>

      <Tabs defaultActiveKey="info">
        <TabPane tab="基本信息" key="info">
          <Card>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <Upload
                name="avatar"
                listType="picture-circle"
                showUploadList={false}
                action="/api/upload"
              >
                {avatarUrl ? (
                  <Avatar src={avatarUrl} size={100} />
                ) : (
                  <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: '#52c41a' }} />
                )}
              </Upload>
              <div style={{ marginTop: 8 }}>
                <Text strong style={{ fontSize: 18 }}>{currentUser.realName}</Text>
              </div>
              <div>
                <Text type="secondary">@{currentUser.username}</Text>
              </div>
              <div style={{ marginTop: 8 }}>
                {currentUser.roles.map(role => (
                  <Tag key={role} color={role === 'ADMIN' ? 'red' : 'blue'}>
                    {role === 'ADMIN' ? '管理员' : '操作员'}
                  </Tag>
                ))}
              </div>
            </div>

            <Divider />

            {!editing ? (
              <>
                <Descriptions bordered column={{ xs: 1, sm: 2 }}>
                  <Descriptions.Item label="用户名">{currentUser.username}</Descriptions.Item>
                  <Descriptions.Item label="真实姓名">{currentUser.realName}</Descriptions.Item>
                  <Descriptions.Item label="手机号">{currentUser.phone}</Descriptions.Item>
                  <Descriptions.Item label="邮箱">{currentUser.email}</Descriptions.Item>
                  <Descriptions.Item label="创建时间">{currentUser.createTime}</Descriptions.Item>
                  <Descriptions.Item label="最后登录">{currentUser.lastLoginTime}</Descriptions.Item>
                </Descriptions>
                <div style={{ marginTop: 16, textAlign: 'center' }}>
                  <Button type="primary" icon={<EditOutlined />} onClick={() => setEditing(true)}>
                    编辑资料
                  </Button>
                </div>
              </>
            ) : (
              <Form
                form={form}
                layout="vertical"
                initialValues={currentUser}
                onFinish={handleUpdateProfile}
                style={{ maxWidth: 500, margin: '0 auto' }}
              >
                <Form.Item
                  name="realName"
                  label="真实姓名"
                  rules={[{ required: true, message: '请输入真实姓名' }]}
                >
                  <Input />
                </Form.Item>
                <Form.Item
                  name="phone"
                  label="手机号"
                  rules={[
                    { required: true, message: '请输入手机号' },
                    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' }
                  ]}
                >
                  <Input prefix={<PhoneOutlined />} />
                </Form.Item>
                <Form.Item
                  name="email"
                  label="邮箱"
                  rules={[
                    { required: true, message: '请输入邮箱' },
                    { type: 'email', message: '邮箱格式不正确' }
                  ]}
                >
                  <Input prefix={<MailOutlined />} />
                </Form.Item>
                <Form.Item>
                  <Space>
                    <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                      保存
                    </Button>
                    <Button onClick={() => setEditing(false)}>取消</Button>
                  </Space>
                </Form.Item>
              </Form>
            )}
          </Card>
        </TabPane>

        <TabPane tab="修改密码" key="password">
          <Card>
            <Form
              form={passwordForm}
              layout="vertical"
              onFinish={handleChangePassword}
              style={{ maxWidth: 500, margin: '0 auto' }}
            >
              <Form.Item
                name="oldPassword"
                label="原密码"
                rules={[{ required: true, message: '请输入原密码' }]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="请输入原密码" />
              </Form.Item>
              <Form.Item
                name="newPassword"
                label="新密码"
                rules={[
                  { required: true, message: '请输入新密码' },
                  { min: 6, message: '密码长度不能少于6位' }
                ]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="请输入新密码" />
              </Form.Item>
              <Form.Item
                name="confirmPassword"
                label="确认新密码"
                rules={[
                  { required: true, message: '请确认新密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('newPassword') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次输入的密码不一致'));
                    },
                  }),
                ]}
              >
                <Input.Password prefix={<LockOutlined />} placeholder="请确认新密码" />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading} block>
                  修改密码
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default Profile;
