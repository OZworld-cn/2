/**
 * ========================================
 * 预警通知页面
 * ========================================
 * 
 * 【功能说明】
 * 展示系统预警通知,支持短信/邮件发送
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { Card, Button, Table, Tag, Typography, Space, Badge, Tabs } from 'antd'
import { CheckOutlined, BellOutlined, MailOutlined, MessageOutlined } from '@ant-design/icons'

const { Title, Text } = Typography
const { TabPane } = Tabs

const alertData = [
  { id: 1, alertNo: 'AL-20240115-001', alertType: 'TEMP_HIGH', alertLevel: 'WARNING', title: '1号大棚温度异常', content: '当前温度32°C,超过预警阈值30°C', sendStatus: 'SUCCESS', notifyType: 'SMS', sendTime: '2024-01-15 10:30:00' },
  { id: 2, alertNo: 'AL-20240115-002', alertType: 'STOCK_LOW', alertLevel: 'ERROR', title: '黄瓜种子库存不足', content: '当前库存8g,低于预警阈值10g', sendStatus: 'SUCCESS', notifyType: 'EMAIL', sendTime: '2024-01-15 09:00:00' },
]

const AlertList = () => {
  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      TEMP_HIGH: { color: 'red', label: '温度过高' },
      TEMP_LOW: { color: 'blue', label: '温度过低' },
      STOCK_LOW: { color: 'orange', label: '库存不足' },
      PEST_WARNING: { color: 'purple', label: '虫害预警' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const getLevelTag = (level: string) => {
    const config: Record<string, { color: string; label: string }> = {
      INFO: { color: 'blue', label: '信息' },
      WARNING: { color: 'orange', label: '警告' },
      ERROR: { color: 'red', label: '严重' },
      CRITICAL: { color: 'purple', label: '紧急' },
    }
    const { color, label } = config[level] || { color: 'default', label: level }
    return <Tag color={color}>{label}</Tag>
  }

  const getNotifyIcon = (type: string) => {
    if (type === 'SMS') return <MessageOutlined />
    if (type === 'EMAIL') return <MailOutlined />
    return <BellOutlined />
  }

  const columns = [
    { title: '预警编号', dataIndex: 'alertNo', key: 'alertNo' },
    { title: '类型', dataIndex: 'alertType', key: 'alertType', render: (t: string) => getTypeTag(t) },
    { title: '级别', dataIndex: 'alertLevel', key: 'alertLevel', render: (l: string) => getLevelTag(l) },
    { title: '标题', dataIndex: 'title', key: 'title', ellipsis: true },
    { title: '通知方式', dataIndex: 'notifyType', key: 'notifyType', render: (t: string) => <Tag icon={getNotifyIcon(t)}>{t}</Tag> },
    { title: '发送状态', dataIndex: 'sendStatus', key: 'sendStatus', render: (s: string) => <Badge status={s === 'SUCCESS' ? 'success' : 'error'} text={s === 'SUCCESS' ? '成功' : '失败'} /> },
    { title: '发送时间', dataIndex: 'sendTime', key: 'sendTime' },
    { title: '操作', key: 'action', render: (_: any) => <Button type="text" icon={<CheckOutlined />}>标记已读</Button> },
  ]

  return (
    <div>
      <div className="mb-6">
        <Title level={4}>预警通知</Title>
        <Text type="secondary">查看系统预警,支持短信/邮件通知</Text>
      </div>

      <Tabs defaultActiveKey="all">
        <TabPane tab="全部预警" key="all">
          <Card>
            <Table columns={columns} dataSource={alertData} rowKey="id" />
          </Card>
        </TabPane>
        <TabPane tab={<span><Badge count={3} size="small" offset={[5, -5]}>未处理</Badge></span>} key="pending">
          <Card>
            <Table columns={columns} dataSource={alertData.filter(a => a.sendStatus === 'SUCCESS')} rowKey="id" />
          </Card>
        </TabPane>
        <TabPane tab="已处理" key="handled">
          <Card>
            <Table columns={columns} dataSource={[]} rowKey="id" />
          </Card>
        </TabPane>
      </Tabs>
    </div>
  )
}

export default AlertList
