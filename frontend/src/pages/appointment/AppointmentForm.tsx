/**
 * 预约创建/编辑页面
 * 
 * 功能说明：
 * 1. 创建新的农事活动预约
 * 2. 编辑已有的预约信息
 * 3. 自动检查安全间隔期和抗性轮换
 * 4. 设置提醒方式和时间
 * 
 * 使用场景：
 * - 提前预约施肥、除虫、除草等农事活动
 * - 系统根据预约时间自动发送提醒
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
  DatePicker,
  TimePicker,
  Button,
  Space,
  message,
  Alert,
  Steps,
  Radio,
  Divider,
  Typography,
  Row,
  Col,
  Tag,
  Tooltip,
  Checkbox
} from 'antd';
import {
  ArrowLeftOutlined,
  SaveOutlined,
  SafetyOutlined,
  SwapOutlined,
  BellOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  CalendarOutlined,
  MedicineBoxOutlined,
  ExperimentOutlined
} from '@ant-design/icons';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

/**
 * 预约表单数据接口
 */
interface AppointmentFormData {
  appointmentType: string;
  executeDate: Dayjs;
  executeTime: Dayjs;
  landCropId: number;
  materialType?: string;
  materialId?: number;
  dosage?: string;
  operationContent?: string;
  remindMethod: string;
  remindTime: string[];
  remark?: string;
}

/**
 * 预约创建/编辑页面组件
 */
const AppointmentForm: React.FC = () => {
  // 获取路由参数
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  
  // 状态定义
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [safetyCheckResult, setSafetyCheckResult] = useState<boolean | null>(null);
  const [rotationCheckResult, setRotationCheckResult] = useState<any>(null);
  const [formData, setFormData] = useState<Partial<AppointmentFormData>>({});

  // 是否为编辑模式
  const isEdit = !!id;

  /**
   * 预约类型选项
   */
  const appointmentTypes = [
    { value: 'FERTILIZING', label: '施肥', icon: <ExperimentOutlined />, color: 'green' },
    { value: 'PEST_CONTROL', label: '除虫', icon: <MedicineBoxOutlined />, color: 'red' },
    { value: 'WEEDING', label: '除草', icon: <SwapOutlined />, color: 'cyan' },
    { value: 'WATERING', label: '浇水', icon: <ExperimentOutlined />, color: 'blue' },
    { value: 'PRUNING', label: '修剪', icon: <ExperimentOutlined />, color: 'orange' },
    { value: 'HARVESTING', label: '采收', icon: <CheckCircleOutlined />, color: 'purple' },
    { value: 'OTHER', label: '其他', icon: <CalendarOutlined />, color: 'default' }
  ];

  /**
   * 物资类型选项
   */
  const materialTypes = [
    { value: 'FERTILIZER', label: '肥料' },
    { value: 'PESTICIDE', label: '农药' },
    { value: 'SEED', label: '种子' }
  ];

  /**
   * 提醒方式选项
   */
  const remindMethods = [
    { value: 'SMS', label: '短信提醒' },
    { value: 'EMAIL', label: '邮件提醒' },
    { value: 'BOTH', label: '短信+邮件' }
  ];

  /**
   * 提醒时间选项
   */
  const remindTimes = [
    { value: 'ONE_DAY', label: '提前1天', description: '执行前一天发送提醒' },
    { value: 'TWO_HOUR', label: '提前2小时', description: '执行前2小时发送提醒' },
    { value: 'ON_TIME', label: '准时提醒', description: '执行时间准时发送提醒' }
  ];

  /**
   * 页面加载时获取预约详情（编辑模式）
   */
  useEffect(() => {
    if (isEdit) {
      fetchAppointmentDetail();
    }
  }, [id]);

  /**
   * 获取预约详情
   */
  const fetchAppointmentDetail = async () => {
    setLoading(true);
    try {
      // 实际项目中调用API
      // const response = await appointmentApi.getDetail(Number(id));
      // const data = response.data;
      
      // 模拟数据
      const data = {
        appointmentType: 'FERTILIZING',
        executeDate: dayjs('2024-01-20'),
        executeTime: dayjs('08:00:00', 'HH:mm:ss'),
        landCropId: 1,
        materialType: 'FERTILIZER',
        materialId: 1,
        dosage: '5kg',
        operationContent: '根部追肥',
        remindMethod: 'SMS',
        remindTime: ['ONE_DAY', 'TWO_HOUR'],
        remark: '注意均匀撒施'
      };
      
      form.setFieldsValue(data);
      setFormData(data);
    } catch (error) {
      message.error('获取预约详情失败');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 检查安全间隔期
   */
  const checkSafetyInterval = async () => {
    const values = form.getFieldsValue(['landCropId', 'materialType', 'materialId']);
    
    if (!values.landCropId || !values.materialType || !values.materialId) {
      return;
    }
    
    try {
      // 实际项目中调用API
      // const response = await appointmentApi.checkSafetyInterval(values);
      // setSafetyCheckResult(response.data);
      
      // 模拟检查结果
      setSafetyCheckResult(true);
    } catch (error) {
      message.error('安全期检查失败');
    }
  };

  /**
   * 检查抗性轮换
   */
  const checkRotation = async () => {
    const values = form.getFieldsValue(['landCropId', 'materialId']);
    
    if (!values.landCropId || !values.materialId) {
      return;
    }
    
    try {
      // 实际项目中调用API
      // const response = await appointmentApi.checkRotation(values);
      // setRotationCheckResult(response.data);
      
      // 模拟检查结果
      setRotationCheckResult({
        passed: true,
        message: '抗性轮换检查通过'
      });
    } catch (error) {
      message.error('抗性轮换检查失败');
    }
  };

  /**
   * 表单值变化时的处理
   */
  const handleValuesChange = (changedValues: any) => {
    setFormData({ ...formData, ...changedValues });
    
    // 当物资相关字段变化时，重新检查安全期和抗性
    if (changedValues.materialType || changedValues.materialId || changedValues.landCropId) {
      const values = form.getFieldsValue(['landCropId', 'materialType', 'materialId']);
      if (values.landCropId && values.materialType && values.materialId) {
        checkSafetyInterval();
        if (values.materialType === 'PESTICIDE') {
          checkRotation();
        }
      }
    }
  };

  /**
   * 提交表单
   */
  const handleSubmit = async (values: AppointmentFormData) => {
    setLoading(true);
    try {
      // 构建提交数据
      const submitData = {
        ...values,
        executeDate: values.executeDate.format('YYYY-MM-DD'),
        executeTime: values.executeTime.format('HH:mm:ss'),
        remindSettings: JSON.stringify({
          remindMethod: values.remindMethod,
          remindTime: values.remindTime
        })
      };
      
      // 实际项目中调用API
      if (isEdit) {
        // await appointmentApi.update(Number(id), submitData);
        message.success('预约更新成功');
      } else {
        // await appointmentApi.create(submitData);
        message.success('预约创建成功');
      }
      
      navigate('/appointment');
    } catch (error) {
      message.error(isEdit ? '更新失败' : '创建失败');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 下一步
   */
  const handleNext = async () => {
    try {
      if (currentStep === 0) {
        // 验证基本信息
        await form.validateFields(['appointmentType', 'executeDate', 'executeTime', 'landCropId']);
      } else if (currentStep === 1) {
        // 验证物资信息
        const values = form.getFieldsValue(['materialType', 'materialId']);
        if (values.materialType && !values.materialId) {
          message.warning('请选择具体物资');
          return;
        }
      }
      
      setCurrentStep(currentStep + 1);
    } catch (error) {
      // 验证失败
    }
  };

  /**
   * 上一步
   */
  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  /**
   * 渲染步骤内容
   */
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* 预约类型 */}
            <Form.Item
              name="appointmentType"
              label="预约类型"
              rules={[{ required: true, message: '请选择预约类型' }]}
            >
              <Select placeholder="请选择预约类型" size="large">
                {appointmentTypes.map(type => (
                  <Option key={type.value} value={type.value}>
                    <Space>
                      {type.icon}
                      <Tag color={type.color}>{type.label}</Tag>
                    </Space>
                  </Option>
                ))}
              </Select>
            </Form.Item>

            {/* 执行日期和时间 */}
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="executeDate"
                  label="执行日期"
                  rules={[{ required: true, message: '请选择执行日期' }]}
                >
                  <DatePicker 
                    style={{ width: '100%' }} 
                    placeholder="选择日期"
                    size="large"
                    disabledDate={(current) => current && current < dayjs().startOf('day')}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="executeTime"
                  label="执行时间"
                  rules={[{ required: true, message: '请选择执行时间' }]}
                >
                  <TimePicker 
                    style={{ width: '100%' }} 
                    placeholder="选择时间"
                    size="large"
                    format="HH:mm"
                  />
                </Form.Item>
              </Col>
            </Row>

            {/* 选择地块作物 */}
            <Form.Item
              name="landCropId"
              label="选择作物"
              rules={[{ required: true, message: '请选择作物' }]}
            >
              <Select 
                placeholder="请选择要操作的作物" 
                size="large"
                showSearch
                optionFilterProp="children"
              >
                <Option value={1}>A地块 - 番茄（红宝石品种）</Option>
                <Option value={2}>B地块 - 黄瓜（绿宝石品种）</Option>
                <Option value={3}>C地块 - 辣椒（朝天椒品种）</Option>
              </Select>
            </Form.Item>
          </Space>
        );
      
      case 1:
        return (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* 物资类型 */}
            <Form.Item
              name="materialType"
              label="物资类型"
            >
              <Select placeholder="请选择物资类型（可选）" size="large" allowClear>
                {materialTypes.map(type => (
                  <Option key={type.value} value={type.value}>
                    {type.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            {/* 选择物资 */}
            {formData.materialType && (
              <Form.Item
                name="materialId"
                label={`选择${materialTypes.find(t => t.value === formData.materialType)?.label}`}
              >
                <Select 
                  placeholder={`请选择${materialTypes.find(t => t.value === formData.materialType)?.label}`}
                  size="large"
                  showSearch
                >
                  {formData.materialType === 'FERTILIZER' && (
                    <>
                      <Option value={1}>有机肥（库存：50kg）</Option>
                      <Option value={2}>复合肥（库存：30kg）</Option>
                      <Option value={3}>尿素（库存：20kg）</Option>
                    </>
                  )}
                  {formData.materialType === 'PESTICIDE' && (
                    <>
                      <Option value={1}>敌敌畏（库存：5瓶）</Option>
                      <Option value={2}>吡虫啉（库存：3瓶）</Option>
                    </>
                  )}
                </Select>
              </Form.Item>
            )}

            {/* 用量 */}
            <Form.Item
              name="dosage"
              label="用量"
            >
              <Input placeholder="例如：5kg、100ml" size="large" />
            </Form.Item>

            {/* 操作内容 */}
            <Form.Item
              name="operationContent"
              label="操作内容"
            >
              <TextArea 
                rows={3} 
                placeholder="请详细描述操作内容..."
              />
            </Form.Item>

            {/* 安全期检查提示 */}
            {formData.materialType && formData.materialId && (
              <>
                <Alert
                  message={
                    <Space>
                      <SafetyOutlined />
                      安全间隔期检查
                      {safetyCheckResult === null && <Text type="secondary">检查中...</Text>}
                      {safetyCheckResult === true && <Text type="success">已通过</Text>}
                      {safetyCheckResult === false && <Text type="danger">未通过</Text>}
                    </Space>
                  }
                  type={safetyCheckResult === false ? 'error' : 'info'}
                  showIcon={false}
                />
                
                {formData.materialType === 'PESTICIDE' && rotationCheckResult && (
                  <Alert
                    message={
                      <Space>
                        <SwapOutlined />
                        抗性轮换检查
                        {rotationCheckResult.passed ? (
                          <Text type="success">已通过 - {rotationCheckResult.message}</Text>
                        ) : (
                          <Text type="warning">{rotationCheckResult.message}</Text>
                        )}
                      </Space>
                    }
                    type={rotationCheckResult.passed ? 'info' : 'warning'}
                    showIcon={false}
                  />
                )}
              </>
            )}
          </Space>
        );
      
      case 2:
        return (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* 提醒方式 */}
            <Form.Item
              name="remindMethod"
              label="提醒方式"
              rules={[{ required: true, message: '请选择提醒方式' }]}
              initialValue="SMS"
            >
              <Radio.Group>
                <Space direction="vertical">
                  {remindMethods.map(method => (
                    <Radio key={method.value} value={method.value}>
                      <BellOutlined /> {method.label}
                    </Radio>
                  ))}
                </Space>
              </Radio.Group>
            </Form.Item>

            <Divider />

            {/* 提醒时间 */}
            <Form.Item
              name="remindTime"
              label="提醒时间"
              rules={[{ required: true, message: '请选择提醒时间' }]}
              initialValue={['ONE_DAY']}
            >
              <Checkbox.Group>
                <Space direction="vertical">
                  {remindTimes.map(time => (
                    <Checkbox key={time.value} value={time.value}>
                      <Space>
                        {time.label}
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          ({time.description})
                        </Text>
                      </Space>
                    </Checkbox>
                  ))}
                </Space>
              </Checkbox.Group>
            </Form.Item>

            <Divider />

            {/* 备注 */}
            <Form.Item
              name="remark"
              label="备注"
            >
              <TextArea 
                rows={3} 
                placeholder="添加备注信息（可选）..."
              />
            </Form.Item>
          </Space>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="appointment-form-page">
      {/* 页面标题 */}
      <Card style={{ marginBottom: 16 }}>
        <Space>
          <Button 
            icon={<ArrowLeftOutlined />} 
            onClick={() => navigate('/appointment')}
          >
            返回
          </Button>
          <Title level={4} style={{ margin: 0 }}>
            {isEdit ? '编辑预约' : '新建预约'}
          </Title>
        </Space>
      </Card>

      {/* 步骤条 */}
      <Card style={{ marginBottom: 16 }}>
        <Steps current={currentStep}>
          <Steps.Step title="基本信息" icon={<CalendarOutlined />} />
          <Steps.Step title="物资信息" icon={<ExperimentOutlined />} />
          <Steps.Step title="提醒设置" icon={<BellOutlined />} />
        </Steps>
      </Card>

      {/* 表单内容 */}
      <Card loading={loading}>
        <Form
          form={form}
          layout="vertical"
          onValuesChange={handleValuesChange}
          onFinish={handleSubmit}
        >
          {renderStepContent()}

          <Divider />

          {/* 操作按钮 */}
          <Form.Item>
            <Space>
              {currentStep > 0 && (
                <Button onClick={handlePrev}>
                  上一步
                </Button>
              )}
              {currentStep < 2 && (
                <Button type="primary" onClick={handleNext}>
                  下一步
                </Button>
              )}
              {currentStep === 2 && (
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  icon={<SaveOutlined />}
                  loading={loading}
                >
                  {isEdit ? '保存修改' : '创建预约'}
                </Button>
              )}
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AppointmentForm;
