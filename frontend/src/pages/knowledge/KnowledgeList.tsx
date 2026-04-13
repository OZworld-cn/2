/**
 * ========================================
 * 知识库列表页面
 * ========================================
 * 
 * 【功能说明】
 * 展示农业知识库,支持分类浏览和搜索
 * 
 * 【特性】
 * - 按类型分类展示
 * - 关键词搜索
 * - 热门知识推荐
 * - 知识点赞收藏
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Card,
  List,
  Tag,
  Typography,
  Space,
  Input,
  Tabs,
  Button,
  Badge,
  Empty,
  Tooltip,
  message,
} from 'antd'
import {
  SearchOutlined,
  FireOutlined,
  LikeOutlined,
  StarOutlined,
  EyeOutlined,
  PlusOutlined,
  BookOutlined,
  ExperimentOutlined,
  MedicineBoxOutlined,
  ToolOutlined,
  ScissorOutlined,
  BranchesOutlined,
} from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography
const { TabPane } = Tabs
const { Search } = Input

// 知识类型配置
const knowledgeTypes = [
  { key: 'ALL', label: '全部', icon: <BookOutlined /> },
  { key: 'SEEDLING', label: '育苗知识', icon: <ExperimentOutlined />, color: 'green' },
  { key: 'PLANTING', label: '种植知识', icon: <ToolOutlined />, color: 'blue' },
  { key: 'FERTILIZE', label: '施肥知识', icon: <MedicineBoxOutlined />, color: 'orange' },
  { key: 'PEST_CONTROL', label: '病虫害防治', icon: <FireOutlined />, color: 'red' },
  { key: 'WEED_CONTROL', label: '除草知识', icon: <ScissorOutlined />, color: 'cyan' },
  { key: 'PRUNE', label: '修剪整枝', icon: <BranchesOutlined />, color: 'purple' },
  { key: 'GRAFT', label: '嫁接技术', icon: <BranchesOutlined />, color: 'magenta' },
]

// 模拟知识数据
const mockKnowledgeData = [
  {
    id: 1,
    title: '西红柿育苗最佳温度控制方法',
    knowledgeType: 'SEEDLING',
    seedName: '西红柿-普罗旺斯',
    content: '西红柿育苗期间温度控制是关键。播种后保持25-30°C促进出苗,出苗后降至20-25°C防止徒长...',
    tags: '西红柿,育苗,温度控制,新手必看',
    viewCount: 1250,
    likeCount: 89,
    favoriteCount: 156,
    useCount: 320,
    effectScore: 4.8,
    difficultyLevel: 'EASY',
    createTime: '2024-01-10',
  },
  {
    id: 2,
    title: '黄瓜霜霉病的综合防治方案',
    knowledgeType: 'PEST_CONTROL',
    seedName: '黄瓜-津优35号',
    content: '霜霉病是黄瓜的主要病害之一。防治要点: 1.选用抗病品种 2.控制田间湿度 3.及时清除病叶...',
    tags: '黄瓜,霜霉病,防治,病害',
    viewCount: 980,
    likeCount: 76,
    favoriteCount: 120,
    useCount: 245,
    effectScore: 4.6,
    difficultyLevel: 'MEDIUM',
    createTime: '2024-01-08',
  },
  {
    id: 3,
    title: '春季大棚施肥技术要点',
    knowledgeType: 'FERTILIZE',
    seedName: null,
    content: '春季大棚施肥要注意以下几点: 1.基肥要足 2.追肥要适时 3.注意氮磷钾配比...',
    tags: '大棚,施肥,春季,技术要点',
    viewCount: 850,
    likeCount: 65,
    favoriteCount: 98,
    useCount: 180,
    effectScore: 4.5,
    difficultyLevel: 'EASY',
    createTime: '2024-01-05',
  },
  {
    id: 4,
    title: '西红柿嫁接砧木筛选实验总结',
    knowledgeType: 'GRAFT',
    seedName: '西红柿-普罗旺斯',
    content: '通过对比5种砧木的嫁接效果,发现托鲁巴姆砧木嫁接成活率最高,抗病性最强...',
    tags: '西红柿,嫁接,砧木,实验',
    viewCount: 650,
    likeCount: 52,
    favoriteCount: 78,
    useCount: 120,
    effectScore: 4.7,
    difficultyLevel: 'HARD',
    createTime: '2024-01-03',
  },
]

const KnowledgeList = () => {
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState('ALL')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [filteredData, setFilteredData] = useState(mockKnowledgeData)

  // 根据类型和关键词过滤数据
  useEffect(() => {
    let result = mockKnowledgeData
    
    // 按类型过滤
    if (activeType !== 'ALL') {
      result = result.filter(item => item.knowledgeType === activeType)
    }
    
    // 按关键词过滤
    if (searchKeyword) {
      result = result.filter(item => 
        item.title.includes(searchKeyword) || 
        item.content.includes(searchKeyword) ||
        (item.tags && item.tags.includes(searchKeyword))
      )
    }
    
    setFilteredData(result)
  }, [activeType, searchKeyword])

  // 获取类型标签
  const getTypeTag = (type: string) => {
    const config = knowledgeTypes.find(t => t.key === type)
    return config ? <Tag color={config.color}>{config.label}</Tag> : <Tag>{type}</Tag>
  }

  // 获取难度标签
  const getDifficultyTag = (level: string) => {
    const config: Record<string, { color: string; label: string }> = {
      EASY: { color: 'green', label: '简单' },
      MEDIUM: { color: 'orange', label: '中等' },
      HARD: { color: 'red', label: '困难' },
    }
    const { color, label } = config[level] || { color: 'default', label: level }
    return <Tag color={color}>{label}</Tag>
  }

  // 处理点赞
  const handleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    message.success('点赞成功')
  }

  // 处理收藏
  const handleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    message.success('收藏成功')
  }

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <Title level={4}>农业知识库</Title>
          <Text type="secondary">积累种植经验,传承农业智慧</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} className="bg-emerald-500 hover:bg-emerald-600">
          分享经验
        </Button>
      </div>

      {/* 搜索栏 */}
      <Card className="mb-4">
        <Search
          placeholder="搜索知识标题、内容或标签"
          allowClear
          enterButton={<><SearchOutlined /> 搜索</>}
          size="large"
          value={searchKeyword}
          onChange={(e) => setSearchKeyword(e.target.value)}
          onSearch={(value) => setSearchKeyword(value)}
        />
      </Card>

      {/* 分类标签 */}
      <Tabs activeKey={activeType} onChange={setActiveType} type="card" className="mb-4">
        {knowledgeTypes.map(type => (
          <TabPane 
            tab={
              <Space>
                {type.icon}
                {type.label}
              </Space>
            } 
            key={type.key}
          />
        ))}
      </Tabs>

      {/* 知识列表 */}
      <List
        grid={{ gutter: 16, xs: 1, sm: 2, lg: 3 }}
        dataSource={filteredData}
        locale={{
          emptyText: <Empty description="暂无相关知识" />,
        }}
        renderItem={(item) => (
          <List.Item>
            <Card
              hoverable
              onClick={() => navigate(`/knowledge/${item.id}`)}
              className="h-full"
              actions={[
                <Tooltip title="浏览">
                  <Space><EyeOutlined /> {item.viewCount}</Space>
                </Tooltip>,
                <Tooltip title="点赞">
                  <Space onClick={(e) => handleLike(item.id, e)}>
                    <LikeOutlined /> {item.likeCount}
                  </Space>
                </Tooltip>,
                <Tooltip title="收藏">
                  <Space onClick={(e) => handleFavorite(item.id, e)}>
                    <StarOutlined /> {item.favoriteCount}
                  </Space>
                </Tooltip>,
              ]}
            >
              <div className="mb-2">
                {getTypeTag(item.knowledgeType)}
                {getDifficultyTag(item.difficultyLevel)}
                {item.effectScore >= 4.5 && (
                  <Tag color="gold" icon={<FireOutlined />}>优质</Tag>
                )}
              </div>
              
              <Title level={5} className="mb-2 line-clamp-2">{item.title}</Title>
              
              {item.seedName && (
                <Text type="secondary" className="block mb-2">
                  适用作物: {item.seedName}
                </Text>
              )}
              
              <Paragraph ellipsis={{ rows: 2 }} className="text-gray-600 mb-3">
                {item.content}
              </Paragraph>
              
              <div className="flex justify-between items-center">
                <Space size="small">
                  {item.tags?.split(',').slice(0, 3).map((tag, idx) => (
                    <Tag key={idx} className="text-xs">{tag.trim()}</Tag>
                  ))}
                </Space>
                <Text type="secondary" className="text-xs">
                  被引用{item.useCount}次
                </Text>
              </div>
              
              <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                <Badge count={`效果评分 ${item.effectScore}分`} style={{ backgroundColor: '#52c41a' }} />
                <Text type="secondary" className="text-xs">{item.createTime}</Text>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  )
}

export default KnowledgeList
