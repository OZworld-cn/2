/**
 * ========================================
 * 预约管理列表页面
 * ========================================
 * 
 * 【功能说明】
 * 管理农事活动预约,支持提前提醒
 * 
 * 【特性】
 * - 预约列表展示
 * - 日历视图
 * - 提醒设置
 * - 安全期检查
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Card,
  Button,
  Table,
  Tag,
  Typography,
  Space,
  Badge,
  Calendar,
  Tabs,
  Tooltip,
  Popconfirm,
  message,
  Alert,
} from 'antd'
import {
  PlusOutlined,
  CalendarOutlined,
  UnorderedListOutlined,
  BellOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  WarningOutlined,
  MedicineBoxOutlined,
  DatabaseOutlined,
  ScissorOutlined,
  ToolOutlined,
  DeleteOutlined,
  EditOutlined,
} from '@ant-design/icons'

const { Title, Text } = Typography
const { TabPane } = Tabs

// 预约数据
const appointmentData = [
  {
    id: 1,
    appointmentNo: 'AP-20240116-001',
    title: '1号大棚西红柿追肥',
    appointmentType: 'FERTILIZE',
    landName: '1号大棚',
    cropName: '西红柿-普罗旺斯',
    executeDate: '2024-01-16',
    executeTime: '08:00',
    status: 'PENDING',
    priority: 'NORMAL',
    materialName: '复合肥(15-15-15)',
    safetyIntervalChecked: 1,
  },
  {
    id: 2,
    appointmentNo: 'AP-20240116-002',
    title: '东侧露天区蚜虫防治',
    appointmentType: 'PEST_CONTROL',
    landName: '东侧露天区',
    cropName: '黄瓜-津优35号',
    executeDate: '2024-01-16',
    executeTime: '10:00',
    status: 'REMINDED_1DAY',
    priority: 'HIGH',
    materialName: '吡虫啉',
    safetyIntervalChecked: 1,
    safetyIntervalDays: 7,
    expectedHarvestDate: '2024-01-23',
  },
  {
    id: 3,
    appointmentNo: 'AP-20240117-001',
    title: '育苗温室除草',
    appointmentType: 'WEED_CONTROL',
    landName: '育苗温室',
    cropName: '西红柿苗',
    executeDate: '2024-01-17',
    executeTime: '14:00',
    status: 'PENDING',
    priority: 'LOW',
    materialName: null,
    safetyIntervalChecked: 0,
  },
]

const AppointmentList = () => {
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')

  // 获取类型标签
  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string; icon: React.ReactNode }> = {
      FERTILIZE: { color: 'green', label: '施肥', icon: <DatabaseOutlined /> },
      PEST_CONTROL: { color: 'red', label: '除虫', icon: <MedicineBoxOutlined /> },
      WEED_CONTROL: { color: 'cyan', label: '除草', icon: <ScissorOutlined /> },
      IRRIGATE: { color: 'blue', label: '灌溉', icon: <ToolOutlined /> },
      PRUNE: { color: 'purple', label: '修剪', icon: <ToolOutlined /> },
      HARVEST: { color: 'orange', label: '收获', icon: <CheckCircleOutlined /> },
    }
    const { color, label, icon } = config[type] || { color: 'default', label: type, icon: null }
    return <Tag color={color} icon={icon}>{label}</Tag>
  }

  // 获取状态标签
  const getStatusTag = (status: string) => {
    const config: Record<string, { status: 'processing' | 'warning' | 'success' | 'error' | 'default'; text: string }> = {
      PENDING: { status: 'default', text: '待执行' },
      REMINDED_1DAY: { status: 'warning', text: '已提醒(1天)' },
      REMINDED_2HOUR: { status: 'warning', text: '已提醒(2小时)' },
      IN_PROGRESS: { status: 'processing', text: '执行中' },
      COMPLETED: { status: 'success', text: '已完成' },
      CANCELLED: { status: 'default', text: '已取消' },
      OVERDUE: { status: 'error', text: '已逾期' },
    }
    const { status: badgeStatus, text } = config[status] || { status: 'default', text: status }
    return <Badge status={badgeStatus} text={text} />
  }

  // 获取优先级标签
  const getPriorityTag = (priority: string) => {
    const config: Record<string, { color: string; label: string }> = {
      HIGH: { color: 'red', label: '高' },
      NORMAL: { color: 'blue', label: '普通' },
      LOW: { color: 'green', label: '低' },
    }
    const { color, label } = config[priority] || { color: 'default', label: priority }
    return <Tag color={color}>{label}</Tag>
  }

  // 表格列定义
  const columns = [
    { title: '预约编号', dataIndex: 'appointmentNo', key: 'appointmentNo', width: 150 },
    { title: '类型', dataIndex: 'appointmentType', key: 'appointmentType', width: 100, render: (t: string) => getTypeTag(t) },
    { title: '标题', dataIndex: 'title', key: 'title' },
    { title: '地块', dataIndex: 'landName', key: 'landName', width: 120 },
    { title: '执行时间', dataIndex: 'executeDate', key: 'executeDate', width: 150, render: (d: string, r: any) => `${d} ${r.executeTime}` },
    { title: '状态', dataIndex: 'status', key: 'status', width: 120, render: (s: string) => getStatusTag(s) },
    { title: '优先级', dataIndex: 'priority', key: 'priority', width: 80, render: (p: string) => getPriorityTag(p) },
    { 
      title: '安全期', 
      key: 'safety', 
      width: 120, 
      render: (_: any, r: any) => (
        r.appointmentType === 'PEST_CONTROL' ? (
          r.safetyIntervalChecked === 1 ? (
            <Tooltip title={`安全间隔期${r.safetyIntervalDays}天,预计${r.expectedHarvestDate}可收获`}>
              <Tag color="green" icon={<CheckCircleOutlined />}>已检查</Tag>
            </Tooltip>
          ) : (
            <Tag color="orange" icon={<WarningOutlined />}>未检查</Tag>
          )
        ) : '-'
      )
    },
    { 
      title: '操作', 
      key: 'action', 
      width: 150,
      render: (_: any, record: any) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} onClick={() => navigate(`/appointment/${record.id}`)} />
          <Popconfirm title="确认取消此预约?" onConfirm={() => message.success('预约已取消')}>
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    },
  ]

  // 日历单元格渲染
  const dateCellRender = (value: any) => {
    const dateStr = value.format('YYYY-MM-DD')
    const dayAppointments = appointmentData.filter(a => a.executeDate === dateStr)
    
    return (
      <ul className="text-xs">
        {dayAppointments.map(item => (
          <li key={item.id} className="mb-1">
            <Badge 
              color={item.priority === 'HIGH' ? 'red' : item.priority === 'NORMAL' ? 'blue' : 'green'} 
              text={item.title}
            />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>预约管理</Title>
          <Text type="secondary">提前规划农事活动,到时间自动提醒</Text>
        </div>
        <Space>
          <Button 
            icon={viewMode === 'list' ? <CalendarOutlined /> : <UnorderedListOutlined />}
            onClick={() => setViewMode(viewMode === 'list' ? 'calendar' : 'list')}
          >
            {viewMode === 'list' ? '日历视图' : '列表视图'}
          </Button>
          <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
            新建预约
          </Button>
        </Space>
      </div>

      {/* 提醒说明 */}
      <Alert
        message="提醒策略"
        description="系统会在预约执行前1天和前2小时自动发送提醒通知,支持短信和邮件通知方式。"
        type="info"
        showIcon
        icon={<BellOutlined />}
        className="mb-4"
      />

      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <Card><Statistic title="今日待办" value={2} suffix="项" /></Card>
        <Card><Statistic title="本周预约" value={5} suffix="项" /></Card>
        <Card><Statistic title="已完成" value={12} suffix="项" /></Card>
        <Card><Statistic title="已逾期" value={0} suffix="项" /></Card>
      </div>

      {/* 内容区域 */}
      {viewMode === 'list' ? (
        <Tabs defaultActiveKey="all">
          <TabPane tab="全部预约" key="all">
            <Card>
              <Table columns={columns} dataSource={appointmentData} rowKey="id" />
            </Card>
          </TabPane>
          <TabPane tab={<span><Badge count={2} size="small" offset={[5, -5]}>待执行</Badge></span>} key="pending">
            <Card>
              <Table columns={columns} dataSource={appointmentData.filter(a => a.status === 'PENDING')} rowKey="id" />
            </Card>
          </TabPane>
          <TabPane tab="已完成" key="completed">
            <Card>
              <Table columns={columns} dataSource={[]} rowKey="id" />
            </Card>
          </TabPane>
        </Tabs>
      ) : (
        <Card>
          <Calendar dateCellRender={dateCellRender} />
        </Card>
      )}
    </div>
  )
}

// 统计组件
const Statistic = ({ title, value, suffix }: { title: string; value: number; suffix: string }) => (
  <div className="text-center">
    <div className="text-gray-500 text-sm mb-1">{title}</div>
    <div className="text-2xl font-bold text-emerald-600">{value}<span className="text-sm text-gray-400 ml-1">{suffix}</span></div>
  </div>
)

export default AppointmentList
