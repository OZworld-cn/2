/**
 * 用户列表页面
 * 
 * 功能说明：
 * 1. 展示系统用户列表
 * 2. 支持创建、编辑、禁用用户
 * 3. 支持分配角色
 * 4. 重置密码功能
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Modal,
  message,
  Avatar,
  Typography,
  Input,
  Select,
  Popconfirm,
  Tooltip
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  LockOutlined,
  DeleteOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  SearchOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Option } = Select;

/**
 * 用户数据接口
 */
interface User {
  id: number;
  username: string;
  realName: string;
  phone: string;
  email: string;
  avatar?: string;
  status: number;
  roles: string[];
  createTime: string;
  lastLoginTime?: string;
}

/**
 * 用户列表页面组件
 */
const UserList: React.FC = () => {
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<User[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [resetPasswordModalVisible, setResetPasswordModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  /**
   * 页面加载时获取用户列表
   */
  useEffect(() => {
    fetchUserList();
  }, []);

  /**
   * 获取用户列表
   */
  const fetchUserList = async () => {
    setLoading(true);
    try {
      // 模拟数据
      const mockData: User[] = [
        {
          id: 1,
          username: 'admin',
          realName: '系统管理员',
          phone: '13800138000',
          email: 'admin@farm.com',
          status: 1,
          roles: ['ADMIN'],
          createTime: '2024-01-01 00:00:00',
          lastLoginTime: '2024-01-15 09:30:00'
        },
        {
          id: 2,
          username: 'zhangsan',
          realName: '张三',
          phone: '13800138001',
          email: 'zhangsan@farm.com',
          status: 1,
          roles: ['OPERATOR'],
          createTime: '2024-01-05 10:00:00',
          lastLoginTime: '2024-01-14 16:45:00'
        },
        {
          id: 3,
          username: 'lisi',
          realName: '李四',
          phone: '13800138002',
          email: 'lisi@farm.com',
          status: 0,
          roles: ['OPERATOR'],
          createTime: '2024-01-10 14:30:00'
        }
      ];
      
      setData(mockData);
    } catch (error) {
      message.error('获取用户列表失败');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 禁用/启用用户
   */
  const handleToggleStatus = async (user: User) => {
    try {
      const newStatus = user.status === 1 ? 0 : 1;
      // await userApi.updateStatus(user.id, newStatus);
      message.success(newStatus === 1 ? '用户已启用' : '用户已禁用');
      fetchUserList();
    } catch (error) {
      message.error('操作失败');
    }
  };

  /**
   * 重置密码
   */
  const handleResetPassword = async (newPassword: string) => {
    if (!selectedUser) return;
    
    try {
      // await userApi.resetPassword(selectedUser.id, newPassword);
      message.success('密码重置成功');
      setResetPasswordModalVisible(false);
    } catch (error) {
      message.error('密码重置失败');
    }
  };

  /**
   * 表格列定义
   */
  const columns: ColumnsType<User> = [
    {
      title: '用户',
      key: 'user',
      width: 200,
      render: (_, record) => (
        <Space>
          <Avatar 
            icon={<UserOutlined />} 
            src={record.avatar}
            style={{ backgroundColor: record.status === 1 ? '#52c41a' : '#d9d9d9' }}
          />
          <Space direction="vertical" size={0}>
            <Text strong>{record.realName}</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>@{record.username}</Text>
          </Space>
        </Space>
      )
    },
    {
      title: '联系方式',
      key: 'contact',
      width: 250,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text><PhoneOutlined /> {record.phone}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>
            <MailOutlined /> {record.email}
          </Text>
        </Space>
      )
    },
    {
      title: '角色',
      key: 'roles',
      width: 150,
      render: (_, record) => (
        <Space>
          {record.roles.map(role => (
            <Tag key={role} color={role === 'ADMIN' ? 'red' : 'blue'}>
              {role === 'ADMIN' ? '管理员' : '操作员'}
            </Tag>
          ))}
        </Space>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag color={status === 1 ? 'success' : 'default'}>
          {status === 1 ? '正常' : '禁用'}
        </Tag>
      )
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 180
    },
    {
      title: '最后登录',
      dataIndex: 'lastLoginTime',
      key: 'lastLoginTime',
      width: 180,
      render: (time) => time || '-'
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="编辑">
            <Button 
              icon={<EditOutlined />} 
              size="small"
              onClick={() => navigate(`/user/edit/${record.id}`)}
            />
          </Tooltip>
          <Tooltip title="重置密码">
            <Button 
              icon={<LockOutlined />} 
              size="small"
              onClick={() => {
                setSelectedUser(record);
                setResetPasswordModalVisible(true);
              }}
            />
          </Tooltip>
          <Popconfirm
            title={record.status === 1 ? '确认禁用该用户？' : '确认启用该用户？'}
            onConfirm={() => handleToggleStatus(record)}
          >
            <Tooltip title={record.status === 1 ? '禁用' : '启用'}>
              <Button 
                icon={<DeleteOutlined />} 
                size="small"
                danger={record.status === 1}
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      )
    }
  ];

  /**
   * 过滤后的数据
   */
  const filteredData = data.filter(item => {
    const matchKeyword = !searchKeyword || 
      item.username.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.realName.includes(searchKeyword) ||
      item.phone.includes(searchKeyword);
    
    const matchStatus = filterStatus === '' || item.status.toString() === filterStatus;
    
    return matchKeyword && matchStatus;
  });

  return (
    <div className="user-list-page">
      {/* 页面标题 */}
      <Card style={{ marginBottom: 16 }}>
        <Space style={{ justifyContent: 'space-between', width: '100%' }}>
          <Title level={4} style={{ margin: 0 }}>
            <UserOutlined /> 用户管理
          </Title>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={() => navigate('/user/create')}
          >
            新建用户
          </Button>
        </Space>
      </Card>

      {/* 搜索栏 */}
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Input.Search
            placeholder="搜索用户名/姓名/手机号"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            style={{ width: 250 }}
            allowClear
          />
          <Select
            placeholder="筛选状态"
            value={filterStatus}
            onChange={setFilterStatus}
            style={{ width: 120 }}
            allowClear
          >
            <Option value="1">正常</Option>
            <Option value="0">禁用</Option>
          </Select>
          <Button icon={<ReloadOutlined />} onClick={fetchUserList}>
            刷新
          </Button>
        </Space>
      </Card>

      {/* 用户列表 */}
      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredData}
          loading={loading}
          scroll={{ x: 1200 }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`
          }}
        />
      </Card>

      {/* 重置密码弹窗 */}
      <Modal
        title="重置密码"
        open={resetPasswordModalVisible}
        onCancel={() => setResetPasswordModalVisible(false)}
        footer={null}
      >
        {selectedUser && (
          <Space direction="vertical" style={{ width: '100%' }}>
            <Text>为用户 <Text strong>{selectedUser.realName}</Text> 重置密码</Text>
            <Input.Password placeholder="请输入新密码" />
            <Input.Password placeholder="请确认新密码" />
            <Button 
              type="primary" 
              block
              onClick={() => handleResetPassword('newpassword123')}
            >
              确认重置
            </Button>
          </Space>
        )}
      </Modal>
    </div>
  );
};

export default UserList;
