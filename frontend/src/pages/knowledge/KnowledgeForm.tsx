/**
 * 知识库表单页面
 * 
 * 功能说明：
 * 1. 创建新知识
 * 2. 编辑已有知识
 * 3. 支持富文本编辑
 * 4. 添加操作步骤和关键参数
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  Form,
  Input,
  Select,
  Button,
  Space,
  message,
  Steps,
  Divider,
  Typography,
  Row,
  Col,
  InputNumber,
  Tag
} from 'antd';
import {
  ArrowLeftOutlined,
  SaveOutlined,
  PlusOutlined,
  MinusCircleOutlined,
  BookOutlined,
  ExperimentOutlined,
  SafetyOutlined,
  FileTextOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

/**
 * 知识库表单页面组件
 */
const KnowledgeForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const isEdit = !!id;

  // 知识类型选项
  const knowledgeTypes = [
    { value: 'NURSERY', label: '育苗知识', color: 'green' },
    { value: 'PLANTING', label: '种植知识', color: 'blue' },
    { value: 'FERTILIZING', label: '施肥知识', color: 'orange' },
    { value: 'PEST_CONTROL', label: '除虫知识', color: 'red' },
    { value: 'WEEDING', label: '除草知识', color: 'cyan' },
    { value: 'SAFETY', label: '安全期管理', color: 'purple' },
    { value: 'OTHER', label: '其他知识', color: 'default' }
  ];

  useEffect(() => {
    if (isEdit) {
      fetchKnowledgeDetail();
    }
  }, [id]);

  const fetchKnowledgeDetail = async () => {
    setLoading(true);
    try {
      // 模拟数据
      const data = {
        title: '番茄育苗技术要点',
        knowledgeType: 'NURSERY',
        content: '番茄育苗是种植成功的关键步骤...',
        applicableCrop: '番茄',
        applicableRegion: '全国',
        suitableSeason: '春季、秋季',
        operationSteps: [
          { step: 1, title: '种子处理', content: '温水浸泡6-8小时' },
          { step: 2, title: '基质准备', content: '营养土:珍珠岩=3:1' }
        ],
        keyParameters: {
          temperature: { day: '25-28', night: '18-20' },
          humidity: '60-70',
          light: '8-10'
        }
      };
      form.setFieldsValue(data);
    } catch (error) {
      message.error('获取知识详情失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      if (isEdit) {
        message.success('知识更新成功，等待审核');
      } else {
        message.success('知识创建成功，等待审核');
      }
      navigate('/knowledge');
    } catch (error) {
      message.error(isEdit ? '更新失败' : '创建失败');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    try {
      await form.validateFields();
      setCurrentStep(currentStep + 1);
    } catch (error) {}
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <Form.Item
              name="title"
              label="知识标题"
              rules={[{ required: true, message: '请输入知识标题' }]}
            >
              <Input placeholder="例如：番茄育苗技术要点" size="large" />
            </Form.Item>

            <Form.Item
              name="knowledgeType"
              label="知识类型"
              rules={[{ required: true, message: '请选择知识类型' }]}
            >
              <Select placeholder="请选择知识类型" size="large">
                {knowledgeTypes.map(type => (
                  <Option key={type.value} value={type.value}>
                    <Tag color={type.color}>{type.label}</Tag>
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name="applicableCrop"
                  label="适用作物"
                >
                  <Input placeholder="例如：番茄" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="applicableRegion"
                  label="适用地区"
                >
                  <Input placeholder="例如：全国" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="suitableSeason"
                  label="适用季节"
                >
                  <Input placeholder="例如：春季、秋季" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="content"
              label="知识内容"
              rules={[{ required: true, message: '请输入知识内容' }]}
            >
              <TextArea 
                rows={8} 
                placeholder="请详细描述知识内容..."
              />
            </Form.Item>
          </Space>
        );
      
      case 1:
        return (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <Title level={5}>操作步骤</Title>
            <Form.List name="operationSteps">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                      <Form.Item
                        {...restField}
                        name={[name, 'step']}
                        rules={[{ required: true, message: '请输入步骤序号' }]}
                      >
                        <InputNumber min={1} placeholder="序号" style={{ width: 80 }} />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'title']}
                        rules={[{ required: true, message: '请输入步骤标题' }]}
                      >
                        <Input placeholder="步骤标题" style={{ width: 150 }} />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'content']}
                        rules={[{ required: true, message: '请输入步骤内容' }]}
                      >
                        <Input placeholder="步骤内容" style={{ width: 300 }} />
                      </Form.Item>
                      <MinusCircleOutlined onClick={() => remove(name)} />
                    </Space>
                  ))}
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    添加步骤
                  </Button>
                </>
              )}
            </Form.List>

            <Divider />

            <Title level={5}>关键参数</Title>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name={['keyParameters', 'temperature', 'day']}
                  label="白天温度"
                >
                  <Input placeholder="25-28" suffix="℃" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={['keyParameters', 'temperature', 'night']}
                  label="夜间温度"
                >
                  <Input placeholder="18-20" suffix="℃" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name={['keyParameters', 'humidity']}
                  label="湿度"
                >
                  <Input placeholder="60-70" suffix="%" />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item
                  name={['keyParameters', 'light']}
                  label="光照"
                >
                  <Input placeholder="8-10" suffix="小时/天" />
                </Form.Item>
              </Col>
            </Row>
          </Space>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="knowledge-form-page">
      <Card style={{ marginBottom: 16 }}>
        <Space>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/knowledge')}>
            返回
          </Button>
          <Title level={4} style={{ margin: 0 }}>
            {isEdit ? '编辑知识' : '创建知识'}
          </Title>
        </Space>
      </Card>

      <Card style={{ marginBottom: 16 }}>
        <Steps current={currentStep}>
          <Steps.Step title="基本信息" icon={<BookOutlined />} />
          <Steps.Step title="操作步骤" icon={<ExperimentOutlined />} />
        </Steps>
      </Card>

      <Card loading={loading}>
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          {renderStepContent()}

          <Divider />

          <Form.Item>
            <Space>
              {currentStep > 0 && (
                <Button onClick={handlePrev}>上一步</Button>
              )}
              {currentStep < 1 && (
                <Button type="primary" onClick={handleNext}>下一步</Button>
              )}
              {currentStep === 1 && (
                <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                  {isEdit ? '保存修改' : '提交审核'}
                </Button>
              )}
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default KnowledgeForm;
