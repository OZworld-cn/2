/**
 * ========================================
 * 数据看板页面
 * ========================================
 * 
 * 【功能说明】
 * 系统首页,展示关键数据统计和图表
 * 
 * 【展示内容】
 * - 统计卡片(种子、地块、农资、预警)
 * - 环境数据图表
 * - 待办事项
 * - 最近活动
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useEffect, useState } from 'react'
import {
  Row,
  Col,
  Card,
  Statistic,
  List,
  Tag,
  Badge,
  Typography,
  Space,
  Button,
} from 'antd'
import {
  AppstoreOutlined,
  EnvironmentOutlined,
  MedicineBoxOutlined,
  BellOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  WarningOutlined,
  CheckCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

const { Title, Text } = Typography

// 统计数据接口
interface DashboardStats {
  seedCount: number
  seedAlert: number
  landCount: number
  landPlanting: number
  pesticideCount: number
  pesticideAlert: number
  fertilizerCount: number
  fertilizerAlert: number
  pendingAlerts: number
}

// 待办事项接口
interface TodoItem {
  id: number
  title: string
  type: 'warning' | 'error' | 'info'
  time: string
}

const Dashboard = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState<DashboardStats>({
    seedCount: 128,
    seedAlert: 3,
    landCount: 15,
    landPlanting: 8,
    pesticideCount: 45,
    pesticideAlert: 2,
    fertilizerCount: 32,
    fertilizerAlert: 1,
    pendingAlerts: 6,
  })

  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, title: '西红柿种子库存不足,请及时补充', type: 'warning', time: '10分钟前' },
    { id: 2, title: '1号大棚温度异常,当前32°C', type: 'error', time: '30分钟前' },
    { id: 3, title: '尿素肥料即将过期,请尽快使用', type: 'warning', time: '1小时前' },
    { id: 4, title: '黄瓜育苗批次YM-20240115-001需要移栽', type: 'info', time: '2小时前' },
    { id: 5, title: '蚜虫高发期提醒,请加强防治', type: 'info', time: '3小时前' },
  ])

  // 统计卡片配置
  const statCards = [
    {
      title: '种子品种',
      value: stats.seedCount,
      suffix: '种',
      alert: stats.seedAlert,
      alertText: '库存预警',
      icon: <AppstoreOutlined className="text-3xl text-white" />,
      bgClass: 'stat-card',
      onClick: () => navigate('/seed'),
    },
    {
      title: '农田地块',
      value: stats.landCount,
      suffix: '块',
      alert: stats.landPlanting,
      alertText: '种植中',
      icon: <EnvironmentOutlined className="text-3xl text-white" />,
      bgClass: 'stat-card blue',
      onClick: () => navigate('/farmland'),
    },
    {
      title: '农资库存',
      value: stats.pesticideCount + stats.fertilizerCount,
      suffix: '种',
      alert: stats.pesticideAlert + stats.fertilizerAlert,
      alertText: '库存预警',
      icon: <MedicineBoxOutlined className="text-3xl text-white" />,
      bgClass: 'stat-card orange',
      onClick: () => navigate('/pesticide'),
    },
    {
      title: '待处理预警',
      value: stats.pendingAlerts,
      suffix: '条',
      alert: 0,
      alertText: '',
      icon: <BellOutlined className="text-3xl text-white" />,
      bgClass: 'stat-card red',
      onClick: () => navigate('/alert'),
    },
  ]

  // 获取标签颜色
  const getTagColor = (type: string) => {
    switch (type) {
      case 'warning':
        return 'orange'
      case 'error':
        return 'red'
      default:
        return 'blue'
    }
  }

  // 获取标签图标
  const getTagIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <WarningOutlined />
      case 'error':
        return <WarningOutlined />
      default:
        return <InfoCircleOutlined />
    }
  }

  return (
    <div>
      {/* 页面标题 */}
      <div className="mb-6">
        <Title level={4}>数据看板</Title>
        <Text type="secondary">欢迎回来,以下是今日概览</Text>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        {statCards.map((card, index) => (
          <Col xs={12} lg={6} key={index}>
            <Card
              className={`${card.bgClass} cursor-pointer transition-transform hover:scale-105`}
              bodyStyle={{ padding: 20 }}
              onClick={card.onClick}
            >
              <div className="flex justify-between items-start">
                <div>
                  <Text className="text-white/80 block mb-1">{card.title}</Text>
                  <Statistic
                    value={card.value}
                    suffix={card.suffix}
                    valueStyle={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}
                  />
                  {card.alert > 0 && (
                    <Badge
                      count={`${card.alert}${card.alertText}`}
                      style={{ backgroundColor: 'rgba(255,255,255,0.3)', color: 'white' }}
                      className="mt-2"
                    />
                  )}
                </div>
                <div className="bg-white/20 p-3 rounded-lg">{card.icon}</div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 主要内容区域 */}
      <Row gutter={[16, 16]}>
        {/* 待办事项 */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <Space>
                <BellOutlined className="text-emerald-500" />
                <span>待办事项</span>
                <Badge count={todos.length} className="ml-2" />
              </Space>
            }
            extra={
              <Button type="link" onClick={() => navigate('/alert')}>
                查看全部
              </Button>
            }
          >
            <List
              dataSource={todos}
              renderItem={(item) => (
                <List.Item
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => navigate('/alert')}
                >
                  <List.Item.Meta
                    avatar={
                      <Tag color={getTagColor(item.type)} className="px-2 py-1">
                        {getTagIcon(item.type)}
                      </Tag>
                    }
                    title={<Text className="text-sm">{item.title}</Text>}
                    description={<Text type="secondary" className="text-xs">{item.time}</Text>}
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* 快捷操作 */}
        <Col xs={24} lg={12}>
          <Card title="快捷操作">
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Button
                  type="primary"
                  block
                  size="large"
                  icon={<AppstoreOutlined />}
                  onClick={() => navigate('/seed')}
                  className="h-16 bg-emerald-500 hover:bg-emerald-600"
                >
                  添加种子
                </Button>
              </Col>
              <Col span={12}>
                <Button
                  type="primary"
                  block
                  size="large"
                  icon={<EnvironmentOutlined />}
                  onClick={() => navigate('/farmland')}
                  className="h-16 bg-blue-500 hover:bg-blue-600"
                >
                  圈地管理
                </Button>
              </Col>
              <Col span={12}>
                <Button
                  type="primary"
                  block
                  size="large"
                  icon={<MedicineBoxOutlined />}
                  onClick={() => navigate('/farming')}
                  className="h-16 bg-orange-500 hover:bg-orange-600"
                >
                  记录农事
                </Button>
              </Col>
              <Col span={12}>
                <Button
                  type="primary"
                  block
                  size="large"
                  icon={<BellOutlined />}
                  onClick={() => navigate('/alert')}
                  className="h-16 bg-red-500 hover:bg-red-600"
                >
                  查看预警
                </Button>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      {/* 环境数据 */}
      <Card className="mt-4" title="环境监测">
        <Row gutter={[16, 16]}>
          <Col xs={12} sm={6}>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Text type="secondary" className="block mb-2">平均温度</Text>
              <Text className="text-2xl font-bold text-orange-500">25.6°C</Text>
              <Text type="secondary" className="block text-xs mt-1">
                <ArrowUpOutlined className="text-red-500" /> 较昨日+1.2°C
              </Text>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Text type="secondary" className="block mb-2">平均湿度</Text>
              <Text className="text-2xl font-bold text-blue-500">68%</Text>
              <Text type="secondary" className="block text-xs mt-1">
                <ArrowDownOutlined className="text-green-500" /> 较昨日-3%
              </Text>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Text type="secondary" className="block mb-2">光照强度</Text>
              <Text className="text-2xl font-bold text-yellow-500">12500 lux</Text>
              <Text type="secondary" className="block text-xs mt-1">
                <ArrowUpOutlined className="text-green-500" /> 适宜
              </Text>
            </div>
          </Col>
          <Col xs={12} sm={6}>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <Text type="secondary" className="block mb-2">土壤湿度</Text>
              <Text className="text-2xl font-bold text-emerald-500">45%</Text>
              <Text type="secondary" className="block text-xs mt-1">
                <CheckCircleOutlined className="text-green-500" /> 正常
              </Text>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

export default Dashboard
