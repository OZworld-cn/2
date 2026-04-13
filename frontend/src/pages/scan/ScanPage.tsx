/**
 * ========================================
 * 扫码页面
 * ========================================
 * 
 * 【功能说明】
 * 扫描二维码查看农资信息
 * 支持种子、农药、肥料的扫码查询
 * 
 * 【使用场景】
 * 员工扫码查看农资详细信息
 * 不识字的员工也能快速获取信息
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Card,
  Descriptions,
  Tag,
  Button,
  Spin,
  Result,
  Image,
  Typography,
  Space,
  Divider,
} from 'antd'
import {
  ArrowLeftOutlined,
  QrcodeOutlined,
  MedicineBoxOutlined,
  AppstoreOutlined,
  DatabaseOutlined,
} from '@ant-design/icons'
import { get } from '../../utils/request'

const { Title, Text } = Typography

// 物品信息接口
interface ItemInfo {
  id: number
  name: string
  type: string
  images?: string[]
  [key: string]: any
}

const ScanPage = () => {
  const { type, id } = useParams<{ type: string; id: string }>()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [itemInfo, setItemInfo] = useState<ItemInfo | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchItemInfo()
  }, [type, id])

  // 获取物品信息
  const fetchItemInfo = async () => {
    if (!type || !id) {
      setError('无效的二维码')
      setLoading(false)
      return
    }

    try {
      const response = await get<any>(`/scan/${type}/${id}`)
      if (response.code === 200) {
        setItemInfo(response.data)
      } else {
        setError(response.message || '获取信息失败')
      }
    } catch (err) {
      setError('网络错误,请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  // 获取类型图标
  const getTypeIcon = () => {
    switch (type) {
      case 'seed':
        return <AppstoreOutlined className="text-4xl text-emerald-500" />
      case 'pesticide':
        return <MedicineBoxOutlined className="text-4xl text-red-500" />
      case 'fertilizer':
        return <DatabaseOutlined className="text-4xl text-blue-500" />
      default:
        return <QrcodeOutlined className="text-4xl text-gray-500" />
    }
  }

  // 获取类型名称
  const getTypeName = () => {
    switch (type) {
      case 'seed':
        return '种子'
      case 'pesticide':
        return '农药'
      case 'fertilizer':
        return '肥料'
      default:
        return '未知'
    }
  }

  // 获取类型颜色
  const getTypeColor = () => {
    switch (type) {
      case 'seed':
        return 'green'
      case 'pesticide':
        return 'red'
      case 'fertilizer':
        return 'blue'
      default:
        return 'default'
    }
  }

  // 渲染种子信息
  const renderSeedInfo = () => {
    if (!itemInfo) return null
    return (
      <>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="品种">{itemInfo.variety || '-'}</Descriptions.Item>
          <Descriptions.Item label="作物类型">{itemInfo.cropType || '-'}</Descriptions.Item>
          <Descriptions.Item label="库存数量">
            {itemInfo.stock} {itemInfo.unit}
          </Descriptions.Item>
          <Descriptions.Item label="发芽率">{itemInfo.germinationRate}%</Descriptions.Item>
          <Descriptions.Item label="生长周期">{itemInfo.growthCycle}天</Descriptions.Item>
          <Descriptions.Item label="适宜温度">{itemInfo.suitableTemperature}</Descriptions.Item>
          <Descriptions.Item label="适宜湿度">{itemInfo.suitableHumidity}</Descriptions.Item>
          <Descriptions.Item label="供应商">{itemInfo.supplier || '-'}</Descriptions.Item>
        </Descriptions>
        {itemInfo.description && (
          <>
            <Divider />
            <Text strong>描述</Text>
            <p className="mt-2">{itemInfo.description}</p>
          </>
        )}
      </>
    )
  }

  // 渲染农药信息
  const renderPesticideInfo = () => {
    if (!itemInfo) return null
    return (
      <>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="类型">{itemInfo.type}</Descriptions.Item>
          <Descriptions.Item label="有效成分">{itemInfo.activeIngredient}</Descriptions.Item>
          <Descriptions.Item label="规格">{itemInfo.specification}</Descriptions.Item>
          <Descriptions.Item label="库存">
            {itemInfo.stock} {itemInfo.unit}
          </Descriptions.Item>
          <Descriptions.Item label="防治对象">{itemInfo.targetPests}</Descriptions.Item>
          <Descriptions.Item label="稀释倍数">{itemInfo.dilutionRatio}</Descriptions.Item>
          <Descriptions.Item label="安全间隔期">{itemInfo.safetyInterval}天</Descriptions.Item>
          <Descriptions.Item label="毒性等级">
            <Tag color={itemInfo.toxicityLevel === 'HIGH' ? 'red' : 'orange'}>
              {itemInfo.toxicityLevel}
            </Tag>
          </Descriptions.Item>
        </Descriptions>
        {itemInfo.precautions && (
          <>
            <Divider />
            <Text strong type="danger">注意事项</Text>
            <p className="mt-2 text-red-600">{itemInfo.precautions}</p>
          </>
        )}
      </>
    )
  }

  // 渲染肥料信息
  const renderFertilizerInfo = () => {
    if (!itemInfo) return null
    return (
      <>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="类型">{itemInfo.type}</Descriptions.Item>
          <Descriptions.Item label="N-P-K">{itemInfo.npk}</Descriptions.Item>
          <Descriptions.Item label="规格">{itemInfo.specification}</Descriptions.Item>
          <Descriptions.Item label="库存">
            {itemInfo.stock} {itemInfo.unit}
          </Descriptions.Item>
          <Descriptions.Item label="适用作物">{itemInfo.applicableCrops}</Descriptions.Item>
          <Descriptions.Item label="推荐用量">{itemInfo.recommendedDosage}</Descriptions.Item>
          <Descriptions.Item label="使用时期">{itemInfo.applicationPeriod}</Descriptions.Item>
          <Descriptions.Item label="使用方法">{itemInfo.usageMethod}</Descriptions.Item>
        </Descriptions>
        {itemInfo.precautions && (
          <>
            <Divider />
            <Text strong>注意事项</Text>
            <p className="mt-2">{itemInfo.precautions}</p>
          </>
        )}
      </>
    )
  }

  // 渲染信息内容
  const renderInfoContent = () => {
    switch (type) {
      case 'seed':
        return renderSeedInfo()
      case 'pesticide':
        return renderPesticideInfo()
      case 'fertilizer':
        return renderFertilizerInfo()
      default:
        return <Text>未知类型</Text>
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spin size="large" tip="加载中..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4">
        <Result
          status="error"
          title="获取信息失败"
          subTitle={error}
          extra={[
            <Button type="primary" key="back" onClick={() => navigate(-1)}>
              返回
            </Button>,
          ]}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 顶部导航 */}
      <div className="bg-white px-4 py-3 flex items-center sticky top-0 z-10 shadow-sm">
        <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} />
        <Title level={5} className="m-0 ml-2">扫码结果</Title>
      </div>

      {/* 内容区域 */}
      <div className="p-4">
        <Card className="mb-4">
          <div className="flex items-center mb-4">
            {getTypeIcon()}
            <div className="ml-4">
              <Tag color={getTypeColor()}>{getTypeName()}</Tag>
              <Title level={4} className="m-0 mt-1">{itemInfo?.name}</Title>
            </div>
          </div>

          {/* 图片展示 */}
          {itemInfo?.images && itemInfo.images.length > 0 && (
            <div className="mb-4">
              <Image.PreviewGroup>
                <Space wrap>
                  {itemInfo.images.map((img: string, index: number) => (
                    <Image key={index} src={img} width={100} height={100} className="object-cover rounded" />
                  ))}
                </Space>
              </Image.PreviewGroup>
            </div>
          )}

          {/* 详细信息 */}
          {renderInfoContent()}
        </Card>

        {/* 操作按钮 */}
        <Space direction="vertical" className="w-full">
          <Button type="primary" block size="large" onClick={() => navigate(`/${type}`)}>
            查看完整信息
          </Button>
          <Button block size="large" onClick={() => navigate(-1)}>
            返回
          </Button>
        </Space>
      </div>
    </div>
  )
}

export default ScanPage
