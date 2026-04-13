/**
 * ========================================
 * 种子列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示种子列表,支持搜索、筛选、分页
 * 
 * 【特性】
 * - 响应式表格
 * - 搜索筛选
 * - 分页加载
 * - 快捷操作
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Table,
  Button,
  Input,
  Select,
  Space,
  Tag,
  Card,
  Typography,
  Tooltip,
  Badge,
  Image,
  QRCode,
  Modal,
  message,
  Popconfirm,
} from 'antd'
import {
  PlusOutlined,
  SearchOutlined,
  QrcodeOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  WarningOutlined,
} from '@ant-design/icons'
import { get, del } from '../../utils/request'

const { Title, Text } = Typography
const { Option } = Select

// 种子数据接口
interface Seed {
  id: number
  name: string
  variety: string
  cropType: string
  stock: number
  unit: string
  alertThreshold: number
  stockCode: string
  supplier: string
  germinationRate: number
  images?: string[]
  qrCodeUrl?: string
}

// 作物类型选项
const cropTypeOptions = [
  { value: 'VEGETABLE', label: '蔬菜' },
  { value: 'FRUIT', label: '水果' },
  { value: 'GRAIN', label: '粮食' },
  { value: 'FLOWER', label: '花卉' },
  { value: 'HERB', label: '药材' },
  { value: 'OTHER', label: '其他' },
]

const SeedList = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<Seed[]>([])
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  })
  const [searchParams, setSearchParams] = useState({
    name: '',
    cropType: undefined as string | undefined,
  })
  const [qrModalVisible, setQrModalVisible] = useState(false)
  const [selectedSeed, setSelectedSeed] = useState<Seed | null>(null)

  // 获取种子列表
  const fetchData = async (page = 1, pageSize = 10) => {
    setLoading(true)
    try {
      const response = await get<any>('/seed', {
        page,
        size: pageSize,
        ...searchParams,
      })
      if (response.code === 200) {
        setData(response.data.records || [])
        setPagination({
          current: response.data.current || 1,
          pageSize: response.data.size || 10,
          total: response.data.total || 0,
        })
      }
    } catch (error) {
      // 使用模拟数据
      setData([
        {
          id: 1,
          name: '西红柿-普罗旺斯',
          variety: '普罗旺斯',
          cropType: 'VEGETABLE',
          stock: 50,
          unit: 'g',
          alertThreshold: 10,
          stockCode: 'SEED-001',
          supplier: '某某种子公司',
          germinationRate: 95,
        },
        {
          id: 2,
          name: '黄瓜-津优35号',
          variety: '津优35号',
          cropType: 'VEGETABLE',
          stock: 8,
          unit: 'g',
          alertThreshold: 10,
          stockCode: 'SEED-002',
          supplier: '某某农资店',
          germinationRate: 92,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // 搜索
  const handleSearch = () => {
    fetchData(1, pagination.pageSize)
  }

  // 重置搜索
  const handleReset = () => {
    setSearchParams({ name: '', cropType: undefined })
    fetchData(1, pagination.pageSize)
  }

  // 分页变化
  const handleTableChange = (newPagination: any) => {
    fetchData(newPagination.current, newPagination.pageSize)
  }

  // 删除种子
  const handleDelete = async (id: number) => {
    try {
      const response = await del<any>(`/seed/${id}`)
      if (response.code === 200) {
        message.success('删除成功')
        fetchData(pagination.current, pagination.pageSize)
      }
    } catch (error) {
      message.error('删除失败')
    }
  }

  // 显示二维码
  const showQrCode = (seed: Seed) => {
    setSelectedSeed(seed)
    setQrModalVisible(true)
  }

  // 获取作物类型标签
  const getCropTypeTag = (type: string) => {
    const colors: Record<string, string> = {
      VEGETABLE: 'green',
      FRUIT: 'orange',
      GRAIN: 'yellow',
      FLOWER: 'pink',
      HERB: 'cyan',
      OTHER: 'default',
    }
    const labels: Record<string, string> = {
      VEGETABLE: '蔬菜',
      FRUIT: '水果',
      GRAIN: '粮食',
      FLOWER: '花卉',
      HERB: '药材',
      OTHER: '其他',
    }
    return <Tag color={colors[type] || 'default'}>{labels[type] || type}</Tag>
  }

  // 表格列定义
  const columns = [
    {
      title: '库存编号',
      dataIndex: 'stockCode',
      key: 'stockCode',
      width: 120,
    },
    {
      title: '种子名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Seed) => (
        <Space>
          {record.images && record.images.length > 0 && (
            <Image src={record.images[0]} width={40} height={40} className="object-cover rounded" />
          )}
          <div>
            <Text strong>{text}</Text>
            <br />
            <Text type="secondary" className="text-xs">{record.variety}</Text>
          </div>
        </Space>
      ),
    },
    {
      title: '作物类型',
      dataIndex: 'cropType',
      key: 'cropType',
      width: 100,
      render: (type: string) => getCropTypeTag(type),
    },
    {
      title: '库存',
      dataIndex: 'stock',
      key: 'stock',
      width: 120,
      render: (stock: number, record: Seed) => (
        <Space>
          <Text>{stock} {record.unit}</Text>
          {stock <= record.alertThreshold && (
            <Tooltip title="库存不足">
              <WarningOutlined className="text-red-500" />
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: '发芽率',
      dataIndex: 'germinationRate',
      key: 'germinationRate',
      width: 100,
      render: (rate: number) => `${rate}%`,
    },
    {
      title: '供应商',
      dataIndex: 'supplier',
      key: 'supplier',
      ellipsis: true,
    },
    {
      title: '操作',
      key: 'action',
      width: 200,
      render: (_: any, record: Seed) => (
        <Space size="small">
          <Tooltip title="查看详情">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/seed/${record.id}`)}
            />
          </Tooltip>
          <Tooltip title="二维码">
            <Button
              type="text"
              icon={<QrcodeOutlined />}
              onClick={() => showQrCode(record)}
            />
          </Tooltip>
          <Tooltip title="编辑">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => navigate(`/seed/${record.id}?edit=true`)}
            />
          </Tooltip>
          <Popconfirm
            title="确认删除"
            description="删除后不可恢复,是否继续?"
            onConfirm={() => handleDelete(record.id)}
            okText="删除"
            cancelText="取消"
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>种子管理</Title>
          <Text type="secondary">管理种子品种、库存和购买信息</Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/seed/create')}
          className="bg-emerald-500 hover:bg-emerald-600"
        >
          添加种子
        </Button>
      </div>

      {/* 搜索筛选 */}
      <Card className="mb-4">
        <Space wrap>
          <Input
            placeholder="搜索种子名称"
            value={searchParams.name}
            onChange={(e) => setSearchParams({ ...searchParams, name: e.target.value })}
            prefix={<SearchOutlined />}
            style={{ width: 200 }}
            allowClear
          />
          <Select
            placeholder="作物类型"
            value={searchParams.cropType}
            onChange={(value) => setSearchParams({ ...searchParams, cropType: value })}
            style={{ width: 150 }}
            allowClear
          >
            {cropTypeOptions.map((opt) => (
              <Option key={opt.value} value={opt.value}>{opt.label}</Option>
            ))}
          </Select>
          <Button type="primary" onClick={handleSearch} className="bg-emerald-500 hover:bg-emerald-600">
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </Space>
      </Card>

      {/* 数据表格 */}
      <Card>
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          pagination={pagination}
          onChange={handleTableChange}
          scroll={{ x: 800 }}
        />
      </Card>

      {/* 二维码弹窗 */}
      <Modal
        title={`${selectedSeed?.name} - 二维码`}
        open={qrModalVisible}
        onCancel={() => setQrModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setQrModalVisible(false)}>
            关闭
          </Button>,
          <Button key="print" type="primary" className="bg-emerald-500 hover:bg-emerald-600">
            打印二维码
          </Button>,
        ]}
        centered
      >
        <div className="flex flex-col items-center py-4">
          <QRCode
            value={selectedSeed?.qrCodeUrl || `https://example.com/scan/seed/${selectedSeed?.id}`}
            size={200}
          />
          <Text className="mt-4 text-center">
            库存编号: {selectedSeed?.stockCode}
          </Text>
          <Text type="secondary" className="mt-2 text-center">
            扫码查看详细信息
          </Text>
        </div>
      </Modal>
    </div>
  )
}

export default SeedList
