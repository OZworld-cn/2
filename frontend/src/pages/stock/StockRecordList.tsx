/**
 * ========================================
 * 库存记录页面
 * ========================================
 * 
 * 【功能说明】
 * 展示库存变动记录,支持入库/出库/盘点
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { Card, Button, Table, Tag, Typography, Space, Tabs } from 'antd'
import { PlusOutlined, ArrowUpOutlined, ArrowDownOutlined, EditOutlined } from '@ant-design/icons'

const { Title, Text } = Typography
const { TabPane } = Tabs

const stockData = [
  { id: 1, recordNo: 'ST-20240115-001', itemType: 'SEED', itemName: '西红柿-普罗旺斯', changeType: 'IN', quantity: 100, stockAfter: 150, operatorName: '张三', operateTime: '2024-01-15 10:00:00' },
  { id: 2, recordNo: 'ST-20240114-001', itemType: 'PESTICIDE', itemName: '敌敌畏', changeType: 'OUT', quantity: -0.5, stockAfter: 2, operatorName: '李四', operateTime: '2024-01-14 15:30:00' },
]

const StockRecordList = () => {
  const getItemTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      SEED: { color: 'green', label: '种子' },
      PESTICIDE: { color: 'red', label: '农药' },
      FERTILIZER: { color: 'blue', label: '肥料' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const getChangeTypeTag = (type: string, quantity: number) => {
    const isIn = type === 'IN' || quantity > 0
    return (
      <Tag color={isIn ? 'green' : 'red'} icon={isIn ? <ArrowUpOutlined /> : <ArrowDownOutlined />}>
        {isIn ? '入库' : '出库'}
      </Tag>
    )
  }

  const columns = [
    { title: '记录编号', dataIndex: 'recordNo', key: 'recordNo' },
    { title: '物品类型', dataIndex: 'itemType', key: 'itemType', render: (t: string) => getItemTypeTag(t) },
    { title: '物品名称', dataIndex: 'itemName', key: 'itemName' },
    { title: '变动类型', dataIndex: 'changeType', key: 'changeType', render: (t: string, r: any) => getChangeTypeTag(t, r.quantity) },
    { title: '变动数量', dataIndex: 'quantity', key: 'quantity', render: (q: number) => <Text type={q > 0 ? 'success' : 'danger'}>{q > 0 ? '+' : ''}{q}</Text> },
    { title: '变动后库存', dataIndex: 'stockAfter', key: 'stockAfter' },
    { title: '操作人员', dataIndex: 'operatorName', key: 'operatorName' },
    { title: '操作时间', dataIndex: 'operateTime', key: 'operateTime' },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>库存记录</Title>
          <Text type="secondary">查看库存变动记录,支持入库/出库/盘点</Text>
        </div>
        <Space>
          <Button icon={<EditOutlined />}>盘点</Button>
          <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
            入库
          </Button>
        </Space>
      </div>

      <Tabs defaultActiveKey="all">
        <TabPane tab="全部记录" key="all">
          <Card>
            <Table columns={columns} dataSource={stockData} rowKey="id" />
          </Card>
        </TabPane>
        <TabPane tab="入库记录" key="in">
          <Card>
            <Table columns={columns} dataSource={stockData.filter(s => s.changeType === 'IN')} rowKey="id" />
          </Card>
        </TabPane>
        <TabPane tab="出库记录" key="out">
          <Card>
            <Table columns={columns} dataSource={stockData.filter(s => s.changeType === 'OUT')} rowKey="id" />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  )
}

export default StockRecordList
