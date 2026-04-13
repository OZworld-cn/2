/**
 * ========================================
 * 育苗列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示育苗批次列表,支持MQTT数据同步
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, Table, Tag, Typography, Space, Badge, Progress } from 'antd'
import { PlusOutlined, EyeOutlined, SyncOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const nurseryData = [
  { id: 1, batchNo: 'YM-20240115-001', seedName: '黄瓜-津优35号', quantity: 500, status: 'GERMINATED', germinationRate: 92, currentTemperature: 25, currentHumidity: 70, syncType: 'MQTT' },
  { id: 2, batchNo: 'YM-20240110-002', seedName: '西红柿-普罗旺斯', quantity: 300, status: 'SEEDLING', germinationRate: 95, currentTemperature: 26, currentHumidity: 65, syncType: 'MANUAL' },
]

const NurseryList = () => {
  const navigate = useNavigate()

  const getStatusTag = (status: string) => {
    const config: Record<string, { color: string; label: string }> = {
      SOWED: { color: 'default', label: '已播种' },
      GERMINATED: { color: 'processing', label: '已发芽' },
      SEEDLING: { color: 'success', label: '幼苗期' },
      HARDENING: { color: 'warning', label: '炼苗期' },
      TRANSPLANTED: { color: 'success', label: '已移栽' },
    }
    const { color, label } = config[status] || { color: 'default', label: status }
    return <Tag color={color}>{label}</Tag>
  }

  const columns = [
    { title: '批次号', dataIndex: 'batchNo', key: 'batchNo' },
    { title: '种子', dataIndex: 'seedName', key: 'seedName' },
    { title: '数量', dataIndex: 'quantity', key: 'quantity', render: (q: number) => `${q}穴` },
    { title: '状态', dataIndex: 'status', key: 'status', render: (s: string) => getStatusTag(s) },
    { title: '发芽率', dataIndex: 'germinationRate', key: 'germinationRate', render: (r: number) => <Progress percent={r} size="small" /> },
    { title: '温度', dataIndex: 'currentTemperature', key: 'currentTemperature', render: (t: number) => <Badge color={t > 30 ? 'red' : 'green'} text={`${t}°C`} /> },
    { title: '湿度', dataIndex: 'currentHumidity', key: 'currentHumidity', render: (h: number) => `${h}%` },
    { title: '同步', dataIndex: 'syncType', key: 'syncType', render: (s: string) => <Tag icon={<SyncOutlined />} color={s === 'MQTT' ? 'blue' : 'default'}>{s}</Tag> },
    { title: '操作', key: 'action', render: (_: any, record: any) => <Button type="text" icon={<EyeOutlined />} onClick={() => navigate(`/nursery/${record.id}`)} /> },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>育苗管理</Title>
          <Text type="secondary">记录育苗过程,支持MQTT自动同步环境数据</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          新建育苗
        </Button>
      </div>

      <Card>
        <Table columns={columns} dataSource={nurseryData} rowKey="id" />
      </Card>
    </div>
  )
}

export default NurseryList
