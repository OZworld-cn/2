/**
 * ========================================
 * 虫害灾害记录页面
 * ========================================
 * 
 * 【功能说明】
 * 展示虫害和自然灾害记录,支持预警设置
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, Table, Tag, Typography, Space, Badge } from 'antd'
import { PlusOutlined, BellOutlined, CheckCircleOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const pestData = [
  { id: 1, recordNo: 'PD-20240110-001', type: 'PEST', name: '蚜虫', occurDate: '2024-01-10', severity: 'MODERATE', affectedArea: 200, resolved: 1, alertEnabled: 1 },
  { id: 2, recordNo: 'PD-20231220-001', type: 'DISASTER', name: '霜冻', occurDate: '2023-12-20', severity: 'SEVERE', affectedArea: 500, resolved: 1, alertEnabled: 1 },
]

const PestDisasterList = () => {
  const navigate = useNavigate()

  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      PEST: { color: 'orange', label: '虫害' },
      DISEASE: { color: 'red', label: '病害' },
      DISASTER: { color: 'purple', label: '灾害' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const getSeverityTag = (severity: string) => {
    const config: Record<string, { color: string; label: string }> = {
      SLIGHT: { color: 'green', label: '轻微' },
      LIGHT: { color: 'blue', label: '轻度' },
      MODERATE: { color: 'orange', label: '中度' },
      SEVERE: { color: 'red', label: '重度' },
      EXTREME: { color: 'purple', label: '极重度' },
    }
    const { color, label } = config[severity] || { color: 'default', label: severity }
    return <Tag color={color}>{label}</Tag>
  }

  const columns = [
    { title: '记录编号', dataIndex: 'recordNo', key: 'recordNo' },
    { title: '类型', dataIndex: 'type', key: 'type', render: (t: string) => getTypeTag(t) },
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '发生日期', dataIndex: 'occurDate', key: 'occurDate' },
    { title: '危害程度', dataIndex: 'severity', key: 'severity', render: (s: string) => getSeverityTag(s) },
    { title: '受害面积', dataIndex: 'affectedArea', key: 'affectedArea', render: (a: number) => `${a}m²` },
    { title: '状态', dataIndex: 'resolved', key: 'resolved', render: (r: number) => r === 1 ? <Badge status="success" text="已解决" /> : <Badge status="processing" text="处理中" /> },
    { title: '预警', dataIndex: 'alertEnabled', key: 'alertEnabled', render: (a: number) => a === 1 ? <Tag icon={<BellOutlined />} color="blue">已启用</Tag> : <Tag>未启用</Tag> },
    { title: '操作', key: 'action', render: (_: any) => <Button type="text">查看</Button> },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>虫害灾害</Title>
          <Text type="secondary">记录虫害和自然灾害,设置来年预警</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          新增记录
        </Button>
      </div>

      <Card>
        <Table columns={columns} dataSource={pestData} rowKey="id" />
      </Card>
    </div>
  )
}

export default PestDisasterList
