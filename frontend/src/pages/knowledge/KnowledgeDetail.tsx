/**
 * 知识库详情页面
 * 
 * 功能说明：
 * 1. 展示知识详细信息
 * 2. 支持点赞、收藏功能
 * 3. 支持知识验证和反馈
 * 4. 显示操作步骤和关键参数
 * 
 * 使用场景：
 * - 查看农业经验知识的详细内容
 * - 学习育苗、种植、施肥等操作指导
 * - 验证知识效果并反馈
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Descriptions,
  Tag,
  Button,
  Space,
  Rate,
  Modal,
  Form,
  Input,
  message,
  Divider,
  Statistic,
  Row,
  Col,
  Timeline,
  Avatar,
  Typography
} from 'antd';
import {
  LikeOutlined,
  LikeFilled,
  StarOutlined,
  StarFilled,
  CheckCircleOutlined,
  ArrowLeftOutlined,
  ExperimentOutlined,
  SafetyOutlined,
  CalendarOutlined,
  UserOutlined
} from '@ant-design/icons';
import { knowledgeApi } from '../../services/api';
import type { KnowledgeBase } from '../../types';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

/**
 * 知识库详情页面组件
 */
const KnowledgeDetail: React.FC = () => {
  // 获取路由参数
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // 状态定义
  const [knowledge, setKnowledge] = useState<KnowledgeBase | null>(null);
  const [loading, setLoading] = useState(false);
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [verifyModalVisible, setVerifyModalVisible] = useState(false);
  const [verifyForm] = Form.useForm();

  /**
   * 页面加载时获取知识详情
   */
  useEffect(() => {
    if (id) {
      fetchKnowledgeDetail();
    }
  }, [id]);

  /**
   * 获取知识详情
   */
  const fetchKnowledgeDetail = async () => {
    setLoading(true);
    try {
      // 实际项目中调用API
      // const response = await knowledgeApi.getDetail(Number(id));
      // setKnowledge(response.data);
      
      // 模拟数据
      setKnowledge({
        id: Number(id),
        title: '番茄育苗技术要点',
        knowledgeType: 'NURSERY',
        knowledgeTypeName: '育苗知识',
        content: '番茄育苗是种植成功的关键步骤，需要注意以下几点：\n\n1. 种子处理：播种前用温水浸泡种子6-8小时，促进发芽。\n2. 基质准备：使用营养土和珍珠岩按3:1混合，保证透气性。\n3. 播种深度：种子覆土厚度约0.5-1cm，不宜过深。\n4. 温度控制：白天保持25-28℃，夜间保持18-20℃。\n5. 湿度管理：保持基质湿润但不积水，空气湿度60-70%。\n6. 光照要求：每天保证8-10小时光照，可使用补光灯。',
        applicableCrop: '番茄',
        applicableRegion: '全国',
        suitableSeason: '春季、秋季',
        operationSteps: JSON.stringify([
          { step: 1, title: '种子处理', content: '温水浸泡6-8小时' },
          { step: 2, title: '基质准备', content: '营养土:珍珠岩=3:1' },
          { step: 3, title: '播种', content: '覆土0.5-1cm' },
          { step: 4, title: '温度控制', content: '白天25-28℃，夜间18-20℃' },
          { step: 5, title: '湿度管理', content: '保持湿润不积水' },
          { step: 6, title: '光照管理', content: '每天8-10小时光照' }
        ]),
        keyParameters: JSON.stringify({
          temperature: { day: '25-28℃', night: '18-20℃' },
          humidity: '60-70%',
          light: '8-10小时/天',
          germinationTime: '5-7天',
          seedlingAge: '25-30天'
        }),
        successRate: 92.5,
        verifyCount: 156,
        effectScore: 4.6,
        likeCount: 328,
        favoriteCount: 189,
        viewCount: 2156,
        auditStatus: 'APPROVED',
        auditStatusName: '已通过',
        creatorName: '张农技',
        createTime: '2024-01-10 09:30:00',
        auditTime: '2024-01-11 14:20:00',
        auditorName: '李管理员'
      });
    } catch (error) {
      message.error('获取知识详情失败');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 点赞知识
   */
  const handleLike = async () => {
    try {
      // await knowledgeApi.like(Number(id));
      setLiked(!liked);
      if (knowledge) {
        setKnowledge({
          ...knowledge,
          likeCount: liked ? knowledge.likeCount - 1 : knowledge.likeCount + 1
        });
      }
      message.success(liked ? '取消点赞' : '点赞成功');
    } catch (error) {
      message.error('操作失败');
    }
  };

  /**
   * 收藏知识
   */
  const handleFavorite = async () => {
    try {
      // await knowledgeApi.favorite(Number(id));
      setFavorited(!favorited);
      if (knowledge) {
        setKnowledge({
          ...knowledge,
          favoriteCount: favorited ? knowledge.favoriteCount - 1 : knowledge.favoriteCount + 1
        });
      }
      message.success(favorited ? '取消收藏' : '收藏成功');
    } catch (error) {
      message.error('操作失败');
    }
  };

  /**
   * 提交验证反馈
   */
  const handleVerifySubmit = async (values: any) => {
    try {
      // await knowledgeApi.verify(Number(id), values);
      message.success('验证反馈提交成功');
      setVerifyModalVisible(false);
      verifyForm.resetFields();
      fetchKnowledgeDetail(); // 刷新数据
    } catch (error) {
      message.error('提交失败');
    }
  };

  /**
   * 获取知识类型标签颜色
   */
  const getTypeColor = (type?: string) => {
    const colorMap: Record<string, string> = {
      'NURSERY': 'green',
      'PLANTING': 'blue',
      'FERTILIZING': 'orange',
      'PEST_CONTROL': 'red',
      'WEEDING': 'cyan',
      'SAFETY': 'purple'
    };
    return colorMap[type || ''] || 'default';
  };

  /**
   * 解析操作步骤
   */
  const parseOperationSteps = () => {
    if (!knowledge?.operationSteps) return [];
    try {
      return JSON.parse(knowledge.operationSteps);
    } catch {
      return [];
    }
  };

  /**
   * 解析关键参数
   */
  const parseKeyParameters = () => {
    if (!knowledge?.keyParameters) return {};
    try {
      return JSON.parse(knowledge.keyParameters);
    } catch {
      return {};
    }
  };

  if (!knowledge) {
    return null;
  }

  const operationSteps = parseOperationSteps();
  const keyParameters = parseKeyParameters();

  return (
    <div className="knowledge-detail-page">
      {/* 返回按钮 */}
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate('/knowledge')}
        style={{ marginBottom: 16 }}
      >
        返回列表
      </Button>

      {/* 标题卡片 */}
      <Card loading={loading} style={{ marginBottom: 16 }}>
        <Space direction="vertical" style={{ width: '100%' }}>
          <Space>
            <Tag color={getTypeColor(knowledge.knowledgeType)}>
              {knowledge.knowledgeTypeName}
            </Tag>
            <Tag color={knowledge.auditStatus === 'APPROVED' ? 'success' : 'warning'}>
              {knowledge.auditStatusName}
            </Tag>
          </Space>
          
          <Title level={3} style={{ margin: '8px 0' }}>
            {knowledge.title}
          </Title>
          
          <Space split={<Divider type="vertical" />}>
            <Text type="secondary">
              <UserOutlined /> {knowledge.creatorName}
            </Text>
            <Text type="secondary">
              <CalendarOutlined /> {knowledge.createTime}
            </Text>
            <Text type="secondary">
              浏览 {knowledge.viewCount} 次
            </Text>
          </Space>
        </Space>
      </Card>

      <Row gutter={16}>
        {/* 左侧内容 */}
        <Col xs={24} lg={18}>
          {/* 知识内容 */}
          <Card title="知识内容" style={{ marginBottom: 16 }}>
            <Paragraph style={{ fontSize: 14, lineHeight: 2 }}>
              {knowledge.content?.split('\n').map((line, index) => (
                <span key={index}>
                  {line}
                  <br />
                </span>
              ))}
            </Paragraph>
          </Card>

          {/* 操作步骤 */}
          {operationSteps.length > 0 && (
            <Card title="操作步骤" style={{ marginBottom: 16 }}>
              <Timeline
                items={operationSteps.map((step: any) => ({
                  dot: <ExperimentOutlined />,
                  children: (
                    <div>
                      <Text strong>步骤 {step.step}：{step.title}</Text>
                      <br />
                      <Text type="secondary">{step.content}</Text>
                    </div>
                  )
                }))}
              />
            </Card>
          )}

          {/* 关键参数 */}
          {Object.keys(keyParameters).length > 0 && (
            <Card title="关键参数" style={{ marginBottom: 16 }}>
              <Descriptions bordered column={{ xs: 1, sm: 2, md: 3 }}>
                {keyParameters.temperature && (
                  <Descriptions.Item label="温度">
                    白天 {keyParameters.temperature.day} / 夜间 {keyParameters.temperature.night}
                  </Descriptions.Item>
                )}
                {keyParameters.humidity && (
                  <Descriptions.Item label="湿度">{keyParameters.humidity}</Descriptions.Item>
                )}
                {keyParameters.light && (
                  <Descriptions.Item label="光照">{keyParameters.light}</Descriptions.Item>
                )}
                {keyParameters.germinationTime && (
                  <Descriptions.Item label="发芽时间">{keyParameters.germinationTime}</Descriptions.Item>
                )}
                {keyParameters.seedlingAge && (
                  <Descriptions.Item label="苗龄">{keyParameters.seedlingAge}</Descriptions.Item>
                )}
              </Descriptions>
            </Card>
          )}
        </Col>

        {/* 右侧信息 */}
        <Col xs={24} lg={6}>
          {/* 统计信息 */}
          <Card title="数据统计" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col span={12}>
                <Statistic 
                  title="验证次数" 
                  value={knowledge.verifyCount} 
                  suffix="次"
                />
              </Col>
              <Col span={12}>
                <Statistic 
                  title="成功率" 
                  value={knowledge.successRate} 
                  suffix="%"
                />
              </Col>
            </Row>
            <Divider />
            <div style={{ textAlign: 'center' }}>
              <Text type="secondary">效果评分</Text>
              <br />
              <Rate disabled value={knowledge.effectScore} allowHalf />
              <br />
              <Text strong style={{ fontSize: 24 }}>{knowledge.effectScore}</Text>
              <Text type="secondary"> / 5</Text>
            </div>
          </Card>

          {/* 适用信息 */}
          <Card title="适用信息" style={{ marginBottom: 16 }}>
            <Descriptions column={1} size="small">
              <Descriptions.Item label="适用作物">
                {knowledge.applicableCrop || '不限'}
              </Descriptions.Item>
              <Descriptions.Item label="适用地区">
                {knowledge.applicableRegion || '全国'}
              </Descriptions.Item>
              <Descriptions.Item label="适用季节">
                {knowledge.suitableSeason || '全年'}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* 操作按钮 */}
          <Card>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button 
                type="primary" 
                icon={liked ? <LikeFilled /> : <LikeOutlined />}
                onClick={handleLike}
                block
              >
                {liked ? '已点赞' : '点赞'} ({knowledge.likeCount})
              </Button>
              <Button 
                icon={favorited ? <StarFilled /> : <StarOutlined />}
                onClick={handleFavorite}
                block
              >
                {favorited ? '已收藏' : '收藏'} ({knowledge.favoriteCount})
              </Button>
              <Button 
                icon={<CheckCircleOutlined />}
                onClick={() => setVerifyModalVisible(true)}
                block
              >
                验证效果
              </Button>
            </Space>
          </Card>

          {/* 审核信息 */}
          {knowledge.auditStatus === 'APPROVED' && (
            <Card title="审核信息" style={{ marginTop: 16 }}>
              <Space direction="vertical" size="small">
                <Text type="secondary">
                  <SafetyOutlined /> 审核人：{knowledge.auditorName}
                </Text>
                <Text type="secondary">
                  <CalendarOutlined /> 审核时间：{knowledge.auditTime}
                </Text>
              </Space>
            </Card>
          )}
        </Col>
      </Row>

      {/* 验证反馈弹窗 */}
      <Modal
        title="验证知识效果"
        open={verifyModalVisible}
        onCancel={() => setVerifyModalVisible(false)}
        footer={null}
      >
        <Form form={verifyForm} onFinish={handleVerifySubmit} layout="vertical">
          <Form.Item
            name="effectScore"
            label="效果评分"
            rules={[{ required: true, message: '请选择效果评分' }]}
          >
            <Rate allowHalf />
          </Form.Item>
          <Form.Item
            name="feedback"
            label="使用反馈"
            rules={[{ required: true, message: '请输入使用反馈' }]}
          >
            <TextArea 
              rows={4} 
              placeholder="请描述您按照该知识操作后的实际效果..."
            />
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                提交验证
              </Button>
              <Button onClick={() => setVerifyModalVisible(false)}>
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default KnowledgeDetail;
