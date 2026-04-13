/**
 * ========================================
 * 田地列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示地块列表,支持高德地图圈地
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, List, Tag, Typography, Space, Badge } from 'antd'
import { PlusOutlined, EnvironmentOutlined, ArrowRightOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const farmLandData = [
  { id: 1, name: '1号大棚', code: 'DK001', type: 'GREENHOUSE', area: 500, status: 'PLANTING', cropCount: 3 },
  { id: 2, name: '东侧露天区', code: 'DK002', type: 'OPEN_FIELD', area: 1200, status: 'IDLE', cropCount: 0 },
  { id: 3, name: '育苗温室', code: 'DK003', type: 'NURSERY', area: 300, status: 'PLANTING', cropCount: 5 },
]

const FarmLandList = () => {
  const navigate = useNavigate()

  const getTypeTag = (type: string) => {
    const config: Record<string, { color: string; label: string }> = {
      GREENHOUSE: { color: 'green', label: '温室' },
      OPEN_FIELD: { color: 'blue', label: '露天' },
      NURSERY: { color: 'orange', label: '育苗区' },
    }
    const { color, label } = config[type] || { color: 'default', label: type }
    return <Tag color={color}>{label}</Tag>
  }

  const getStatusBadge = (status: string) => {
    const config: Record<string, { status: 'processing' | 'default' | 'success'; text: string }> = {
      PLANTING: { status: 'processing', text: '种植中' },
      IDLE: { status: 'default', text: '空闲' },
      HARVESTED: { status: 'success', text: '已收获' },
    }
    const { status: badgeStatus, text } = config[status] || { status: 'default', text: status }
    return <Badge status={badgeStatus} text={text} />
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>田地管理</Title>
          <Text type="secondary">管理农田地块,支持高德地图圈地</Text>
        </div>
        <Space>
          <Button onClick={() => navigate('/farmland/map')} icon={<EnvironmentOutlined />}>
            地图模式
          </Button>
          <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
            添加地块
          </Button>
        </Space>
      </div>

      <List
        grid={{ gutter: 16, xs: 1, sm: 2, lg: 3 }}
        dataSource={farmLandData}
        renderItem={(item) => (
          <List.Item>
            <Card
              hoverable
              onClick={() => navigate(`/farmland/${item.id}`)}
              actions={[
                <Button type="link" icon={<ArrowRightOutlined />}>查看详情</Button>,
              ]}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <Title level={5} className="m-0">{item.name}</Title>
                  <Text type="secondary" className="text-xs">{item.code}</Text>
                </div>
                {getTypeTag(item.type)}
              </div>
              <div className="mt-4">
                <Space direction="vertical" className="w-full">
                  <div className="flex justify-between">
                    <Text type="secondary">面积</Text>
                    <Text>{item.area} 平方米</Text>
                  </div>
                  <div className="flex justify-between">
                    <Text type="secondary">状态</Text>
                    {getStatusBadge(item.status)}
                  </div>
                  <div className="flex justify-between">
                    <Text type="secondary">种植作物</Text>
                    <Text>{item.cropCount} 种</Text>
                  </div>
                </Space>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  )
}

export default FarmLandList
