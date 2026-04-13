/**
 * ========================================
 * 农药列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示农药列表,支持二维码追溯
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, Table, Tag, Typography, Space, Tooltip, Popconfirm } from 'antd'
import { PlusOutlined, QrcodeOutlined, EditOutlined, DeleteOutlined, WarningOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const pesticideData = [
  { id: 1, name: '敌敌畏', type: 'INSECTICIDE', stock: 2, unit: 'L', alertThreshold: 1, toxicityLevel: 'HIGH', targetPests: '蚜虫、红蜘蛛', safetyInterval: 7 },
  { id: 2, name: '百菌清', type: 'FUNGICIDE', stock: 5, unit: 'kg', alertThreshold: 2, toxicityLevel: 'LOW', targetPests: '白粉病、霜霉病', safetyInterval: 3 },
]

const PesticideList = () => {
  const navigate = useNavigate()

  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      INSECTICIDE: { color: 'red', label: '杀虫剂' },
      FUNGICIDE: { color: 'orange', label: '杀菌剂' },
      HERBICIDE: { color: 'green', label: '除草剂' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const getToxicityTag = (level: string) => {
    const config: Record<string, { color: string; label: string }> = {
      HIGH: { color: 'red', label: '剧毒' },
      MEDIUM: { color: 'orange', label: '中毒' },
      LOW: { color: 'green', label: '低毒' },
      NONE: { color: 'blue', label: '微毒' },
    }
    const { color, label } = config[level] || { color: 'default', label: level }
    return <Tag color={color}>{label}</Tag>
  }

  const columns = [
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '类型', dataIndex: 'type', key: 'type', render: (t: string) => getTypeTag(t) },
    { title: '库存', dataIndex: 'stock', key: 'stock', render: (s: number, r: any) => (
      <Space>
        <Text>{s} {r.unit}</Text>
        {s <= r.alertThreshold && <Tooltip title="库存不足"><WarningOutlined className="text-red-500" /></Tooltip>}
      </Space>
    )},
    { title: '毒性', dataIndex: 'toxicityLevel', key: 'toxicityLevel', render: (t: string) => getToxicityTag(t) },
    { title: '防治对象', dataIndex: 'targetPests', key: 'targetPests', ellipsis: true },
    { title: '安全期', dataIndex: 'safetyInterval', key: 'safetyInterval', render: (d: number) => `${d}天` },
    { title: '操作', key: 'action', render: (_: any) => (
      <Space>
        <Button type="text" icon={<QrcodeOutlined />} />
        <Button type="text" icon={<EditOutlined />} />
        <Popconfirm title="确认删除?" onConfirm={() => {}}><Button type="text" danger icon={<DeleteOutlined />} /></Popconfirm>
      </Space>
    )},
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>农药管理</Title>
          <Text type="secondary">管理农药库存,支持二维码追溯</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          添加农药
        </Button>
      </div>

      <Card>
        <Table columns={columns} dataSource={pesticideData} rowKey="id" />
      </Card>
    </div>
  )
}

export default PesticideList
