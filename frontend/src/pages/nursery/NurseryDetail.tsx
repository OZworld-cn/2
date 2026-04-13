/**
 * ========================================
 * 育苗详情页面
 * ========================================
 * 
 * 【功能说明】
 * 展示育苗详细信息,包括环境数据、图片记录
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Descriptions, Tag, Typography, Space, Image, Row, Col, Statistic } from 'antd'
import { ArrowLeftOutlined, EditOutlined, SyncOutlined } from '@ant-design/icons'

const { Title, Text } = Typography

const NurseryDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div>
      <Card
        title={
          <Space>
            <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} />
            <span>育苗详情</span>
          </Space>
        }
        extra={
          <Button type="primary" icon={<EditOutlined />}>
            编辑
          </Button>
        }
      >
        <Descriptions column={2} bordered>
          <Descriptions.Item label="批次号">YM-20240115-001</Descriptions.Item>
          <Descriptions.Item label="种子">黄瓜-津优35号</Descriptions.Item>
          <Descriptions.Item label="育苗数量">500穴</Descriptions.Item>
          <Descriptions.Item label="当前状态"><Tag color="processing">已发芽</Tag></Descriptions.Item>
          <Descriptions.Item label="发芽率">92%</Descriptions.Item>
          <Descriptions.Item label="成活率">-</Descriptions.Item>
          <Descriptions.Item label="播种日期">2024-01-15</Descriptions.Item>
          <Descriptions.Item label="预计移栽">2024-02-01</Descriptions.Item>
        </Descriptions>

        <Title level={5} className="mt-6 mb-4">实时环境数据 <Tag icon={<SyncOutlined />} color="blue">MQTT自动同步</Tag></Title>
        <Row gutter={16}>
          <Col span={6}>
            <Card><Statistic title="温度" value={25} suffix="°C" valueStyle={{ color: '#10b981' }} /></Card>
          </Col>
          <Col span={6}>
            <Card><Statistic title="湿度" value={70} suffix="%" valueStyle={{ color: '#3b82f6' }} /></Card>
          </Col>
          <Col span={6}>
            <Card><Statistic title="光照" value={12500} suffix="lux" valueStyle={{ color: '#f59e0b' }} /></Card>
          </Col>
          <Col span={6}>
            <Card><Statistic title="土壤湿度" value={45} suffix="%" valueStyle={{ color: '#8b5cf6' }} /></Card>
          </Col>
        </Row>

        <Title level={5} className="mt-6 mb-4">图片记录</Title>
        <Space wrap>
          <Image src="https://via.placeholder.com/150" width={150} height={150} className="object-cover rounded" />
          <Image src="https://via.placeholder.com/150" width={150} height={150} className="object-cover rounded" />
          <Image src="https://via.placeholder.com/150" width={150} height={150} className="object-cover rounded" />
        </Space>
      </Card>
    </div>
  )
}

export default NurseryDetail
