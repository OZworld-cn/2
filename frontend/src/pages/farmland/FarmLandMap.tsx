/**
 * ========================================
 * 田地地图页面
 * ========================================
 * 
 * 【功能说明】
 * 使用高德地图展示地块,支持圈地功能
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useNavigate } from 'react-router-dom'
import { Card, Button, Typography, Alert } from 'antd'
import { ArrowLeftOutlined, EnvironmentOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const FarmLandMap = () => {
  const navigate = useNavigate()

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <Title level={4}>
            <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} />
            地图圈地
          </Title>
        </div>
        <Button type="primary" icon={<EnvironmentOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          开始圈地
        </Button>
      </div>

      <Alert
        message="功能说明"
        description="在地图上点击多个点形成多边形,圈出地块边界。系统会自动计算地块面积。"
        type="info"
        showIcon
        className="mb-4"
      />

      <Card style={{ height: 'calc(100vh - 250px)' }}>
        <div className="flex items-center justify-center h-full bg-gray-100 rounded">
          <div className="text-center">
            <EnvironmentOutlined className="text-6xl text-gray-300 mb-4" />
            <Text type="secondary" className="block">高德地图组件</Text>
            <Text type="secondary" className="text-xs">需要配置高德地图Key</Text>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default FarmLandMap
