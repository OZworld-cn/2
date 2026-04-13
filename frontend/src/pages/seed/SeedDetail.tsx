/**
 * ========================================
 * 种子详情页面
 * ========================================
 * 
 * 【功能说明】
 * 展示种子详细信息,支持编辑
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Descriptions, Tag, Typography, Space, Image } from 'antd'
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons'

const { Title } = Typography

const SeedDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div>
      <Card
        title={
          <Space>
            <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} />
            <span>种子详情</span>
          </Space>
        }
        extra={
          <Button type="primary" icon={<EditOutlined />} onClick={() => navigate(`/seed/${id}?edit=true`)}>
            编辑
          </Button>
        }
      >
        <Descriptions column={2} bordered>
          <Descriptions.Item label="种子名称">西红柿-普罗旺斯</Descriptions.Item>
          <Descriptions.Item label="品种">普罗旺斯</Descriptions.Item>
          <Descriptions.Item label="作物类型">
            <Tag color="green">蔬菜</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="库存数量">50 g</Descriptions.Item>
          <Descriptions.Item label="库存编号">SEED-001</Descriptions.Item>
          <Descriptions.Item label="发芽率">95%</Descriptions.Item>
          <Descriptions.Item label="供应商">某某种子公司</Descriptions.Item>
          <Descriptions.Item label="联系电话">13800138000</Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  )
}

export default SeedDetail
