/**
 * ========================================
 * 农事记录列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示农事活动记录,支持效果对比
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, Table, Tag, Typography, Space, Image } from 'antd'
import { PlusOutlined, EyeOutlined, CheckCircleOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const farmingData = [
  { id: 1, recordNo: 'FS-20240115-001', farmingType: 'FERTILIZE', landName: '1号大棚', farmingDate: '2024-01-15', fertilizerName: '复合肥(15-15-15)', effectEvaluation: 'GOOD', beforeImages: [], afterImages: [] },
  { id: 2, recordNo: 'FS-20240114-002', farmingType: 'PEST_CONTROL', landName: '东侧露天区', farmingDate: '2024-01-14', pesticideName: '敌敌畏', effectEvaluation: 'EXCELLENT', beforeImages: [], afterImages: [] },
]

const FarmingRecordList = () => {
  const navigate = useNavigate()

  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      FERTILIZE: { color: 'green', label: '施肥' },
      WEED: { color: 'orange', label: '除草' },
      PEST_CONTROL: { color: 'red', label: '除虫' },
      IRRIGATE: { color: 'blue', label: '灌溉' },
      PRUNE: { color: 'purple', label: '修剪' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const getEffectTag = (effect: string) => {
    const config: Record<string, { color: string; label: string }> = {
      EXCELLENT: { color: 'green', label: '效果很好' },
      GOOD: { color: 'blue', label: '效果良好' },
      NORMAL: { color: 'default', label: '效果一般' },
      POOR: { color: 'orange', label: '效果较差' },
    }
    const { color, label } = config[effect] || { color: 'default', label: effect }
    return <Tag color={color} icon={<CheckCircleOutlined />}>{label}</Tag>
  }

  const columns = [
    { title: '记录编号', dataIndex: 'recordNo', key: 'recordNo' },
    { title: '类型', dataIndex: 'farmingType', key: 'farmingType', render: (t: string) => getTypeTag(t) },
    { title: '地块', dataIndex: 'landName', key: 'landName' },
    { title: '日期', dataIndex: 'farmingDate', key: 'farmingDate' },
    { title: '使用农资', dataIndex: 'fertilizerName', key: 'fertilizerName', render: (_: any, r: any) => r.fertilizerName || r.pesticideName || '-' },
    { title: '效果评估', dataIndex: 'effectEvaluation', key: 'effectEvaluation', render: (e: string) => getEffectTag(e) },
    { title: '操作', key: 'action', render: (_: any) => (
      <Space>
        <Button type="text" icon={<EyeOutlined />}>查看</Button>
      </Space>
    )},
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>农事记录</Title>
          <Text type="secondary">记录施肥、除草、除虫等农事活动</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          新增记录
        </Button>
      </div>

      <Card>
        <Table columns={columns} dataSource={farmingData} rowKey="id" />
      </Card>
    </div>
  )
}

export default FarmingRecordList
