/**
 * ========================================
 * 肥料列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示肥料列表,支持N-P-K含量管理
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, Table, Tag, Typography, Space, Tooltip, Popconfirm } from 'antd'
import { PlusOutlined, QrcodeOutlined, EditOutlined, DeleteOutlined, WarningOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const fertilizerData = [
  { id: 1, name: '复合肥(15-15-15)', type: 'COMPOUND', npk: '15-15-15', stock: 500, unit: 'kg', alertThreshold: 100 },
  { id: 2, name: '尿素', type: 'NITROGEN', npk: '46-0-0', stock: 80, unit: 'kg', alertThreshold: 100 },
]

const FertilizerList = () => {
  const navigate = useNavigate()

  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      ORGANIC: { color: 'green', label: '有机肥' },
      COMPOUND: { color: 'blue', label: '复合肥' },
      NITROGEN: { color: 'cyan', label: '氮肥' },
      PHOSPHATE: { color: 'purple', label: '磷肥' },
      POTASH: { color: 'orange', label: '钾肥' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const columns = [
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '类型', dataIndex: 'type', key: 'type', render: (t: string) => getTypeTag(t) },
    { title: 'N-P-K', dataIndex: 'npk', key: 'npk' },
    { title: '库存', dataIndex: 'stock', key: 'stock', render: (s: number, r: any) => (
      <Space>
        <Text>{s} {r.unit}</Text>
        {s <= r.alertThreshold && <Tooltip title="库存不足"><WarningOutlined className="text-red-500" /></Tooltip>}
      </Space>
    )},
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
          <Title level={4}>肥料管理</Title>
          <Text type="secondary">管理肥料库存,记录N-P-K含量</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          添加肥料
        </Button>
      </div>

      <Card>
        <Table columns={columns} dataSource={fertilizerData} rowKey="id" />
      </Card>
    </div>
  )
}

export default FertilizerList
