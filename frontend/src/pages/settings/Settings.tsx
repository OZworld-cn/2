/**
 * 系统设置页面
 * 
 * 功能说明：
 * 1. 系统基础设置
 * 2. MQTT配置
 * 3. 短信/邮件通知配置
 * 4. 高德地图API配置
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Space,
  message,
  Tabs,
  Switch,
  InputNumber,
  Divider,
  Typography,
  Alert
} from 'antd';
import {
  SettingOutlined,
  SaveOutlined,
  CloudOutlined,
  MessageOutlined,
  MailOutlined,
  EnvironmentOutlined,
  BellOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { TabPane } = Tabs;
const { TextArea } = Input;

/**
 * 系统设置页面组件
 */
const Settings: React.FC = () => {
  const [basicForm] = Form.useForm();
  const [mqttForm] = Form.useForm();
  const [smsForm] = Form.useForm();
  const [emailForm] = Form.useForm();
  const [mapForm] = Form.useForm();
  
  const [loading, setLoading] = useState(false);

  const handleSave = async (formName: string, values: any) => {
    setLoading(true);
    try {
      // await settingsApi.save(formName, values);
      message.success('设置保存成功');
    } catch (error) {
      message.error('保存失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-page">
      <Card style={{ marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>
          <SettingOutlined /> 系统设置
        </Title>
      </Card>

      <Tabs defaultActiveKey="basic">
        {/* 基础设置 */}
        <TabPane 
          tab={<span><SettingOutlined /> 基础设置</span>} 
          key="basic"
        >
          <Card>
            <Form
              form={basicForm}
              layout="vertical"
              onFinish={(values) => handleSave('basic', values)}
              initialValues={{
                systemName: '智能种植管理系统',
                companyName: '智慧农业科技有限公司',
                recordRetentionDays: 365,
                enableRegistration: false
              }}
            >
              <Form.Item
                name="systemName"
                label="系统名称"
                rules={[{ required: true, message: '请输入系统名称' }]}
              >
                <Input placeholder="请输入系统名称" />
              </Form.Item>
              
              <Form.Item
                name="companyName"
                label="公司名称"
              >
                <Input placeholder="请输入公司名称" />
              </Form.Item>
              
              <Form.Item
                name="recordRetentionDays"
                label="记录保留天数"
                rules={[{ required: true, message: '请输入记录保留天数' }]}
              >
                <InputNumber min={30} max={3650} style={{ width: '100%' }} />
              </Form.Item>
              
              <Form.Item
                name="enableRegistration"
                label="允许用户注册"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item>
                <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                  保存设置
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </TabPane>

        {/* MQTT配置 */}
        <TabPane 
          tab={<span><CloudOutlined /> MQTT配置</span>} 
          key="mqtt"
        >
          <Card>
            <Alert
              message="MQTT配置说明"
              description="配置MQTT服务器连接信息，用于接收传感器数据（温度、湿度、图片等）"
              type="info"
              showIcon
              style={{ marginBottom: 16 }}
            />
            <Form
              form={mqttForm}
              layout="vertical"
              onFinish={(values) => handleSave('mqtt', values)}
              initialValues={{
                enabled: true,
                host: 'mqtt.farm.com',
                port: 1883,
                username: '',
                password: '',
                clientId: 'smart-farming-client'
              }}
            >
              <Form.Item
                name="enabled"
                label="启用MQTT"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item
                name="host"
                label="服务器地址"
                rules={[{ required: true, message: '请输入MQTT服务器地址' }]}
              >
                <Input placeholder="例如：mqtt.farm.com" />
              </Form.Item>
              
              <Form.Item
                name="port"
                label="端口号"
                rules={[{ required: true, message: '请输入端口号' }]}
              >
                <InputNumber min={1} max={65535} style={{ width: '100%' }} />
              </Form.Item>
              
              <Form.Item
                name="username"
                label="用户名"
              >
                <Input placeholder="MQTT服务器用户名（可选）" />
              </Form.Item>
              
              <Form.Item
                name="password"
                label="密码"
              >
                <Input.Password placeholder="MQTT服务器密码（可选）" />
              </Form.Item>
              
              <Form.Item
                name="clientId"
                label="客户端ID"
                rules={[{ required: true, message: '请输入客户端ID' }]}
              >
                <Input placeholder="MQTT客户端ID" />
              </Form.Item>
              
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                    保存配置
                  </Button>
                  <Button>测试连接</Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </TabPane>

        {/* 短信配置 */}
        <TabPane 
          tab={<span><MessageOutlined /> 短信配置</span>} 
          key="sms"
        >
          <Card>
            <Alert
              message="短信配置说明"
              description="配置短信服务商信息，用于发送预约提醒、预警通知等"
              type="info"
              showIcon
              style={{ marginBottom: 16 }}
            />
            <Form
              form={smsForm}
              layout="vertical"
              onFinish={(values) => handleSave('sms', values)}
              initialValues={{
                enabled: false,
                provider: 'aliyun',
                accessKeyId: '',
                accessKeySecret: '',
                signName: '',
                templateCode: ''
              }}
            >
              <Form.Item
                name="enabled"
                label="启用短信通知"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item
                name="provider"
                label="服务商"
                rules={[{ required: true, message: '请选择服务商' }]}
              >
                <Input placeholder="例如：aliyun、tencent" />
              </Form.Item>
              
              <Form.Item
                name="accessKeyId"
                label="AccessKey ID"
                rules={[{ required: true, message: '请输入AccessKey ID' }]}
              >
                <Input placeholder="短信服务商AccessKey ID" />
              </Form.Item>
              
              <Form.Item
                name="accessKeySecret"
                label="AccessKey Secret"
                rules={[{ required: true, message: '请输入AccessKey Secret' }]}
              >
                <Input.Password placeholder="短信服务商AccessKey Secret" />
              </Form.Item>
              
              <Form.Item
                name="signName"
                label="短信签名"
                rules={[{ required: true, message: '请输入短信签名' }]}
              >
                <Input placeholder="例如：智慧农业" />
              </Form.Item>
              
              <Form.Item
                name="templateCode"
                label="模板CODE"
                rules={[{ required: true, message: '请输入模板CODE' }]}
              >
                <Input placeholder="短信模板CODE" />
              </Form.Item>
              
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                    保存配置
                  </Button>
                  <Button>发送测试短信</Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </TabPane>

        {/* 邮件配置 */}
        <TabPane 
          tab={<span><MailOutlined /> 邮件配置</span>} 
          key="email"
        >
          <Card>
            <Alert
              message="邮件配置说明"
              description="配置SMTP服务器信息，用于发送邮件通知"
              type="info"
              showIcon
              style={{ marginBottom: 16 }}
            />
            <Form
              form={emailForm}
              layout="vertical"
              onFinish={(values) => handleSave('email', values)}
              initialValues={{
                enabled: false,
                host: 'smtp.qq.com',
                port: 587,
                username: '',
                password: '',
                fromAddress: ''
              }}
            >
              <Form.Item
                name="enabled"
                label="启用邮件通知"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item
                name="host"
                label="SMTP服务器"
                rules={[{ required: true, message: '请输入SMTP服务器地址' }]}
              >
                <Input placeholder="例如：smtp.qq.com" />
              </Form.Item>
              
              <Form.Item
                name="port"
                label="端口号"
                rules={[{ required: true, message: '请输入端口号' }]}
              >
                <InputNumber min={1} max={65535} style={{ width: '100%' }} />
              </Form.Item>
              
              <Form.Item
                name="username"
                label="邮箱账号"
                rules={[{ required: true, message: '请输入邮箱账号' }]}
              >
                <Input placeholder="发件人邮箱账号" />
              </Form.Item>
              
              <Form.Item
                name="password"
                label="邮箱密码/授权码"
                rules={[{ required: true, message: '请输入邮箱密码或授权码' }]}
              >
                <Input.Password placeholder="邮箱密码或授权码" />
              </Form.Item>
              
              <Form.Item
                name="fromAddress"
                label="发件人地址"
                rules={[{ required: true, message: '请输入发件人地址' }]}
              >
                <Input placeholder="例如：noreply@farm.com" />
              </Form.Item>
              
              <Form.Item>
                <Space>
                  <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                    保存配置
                  </Button>
                  <Button>发送测试邮件</Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </TabPane>

        {/* 高德地图配置 */}
        <TabPane 
          tab={<span><EnvironmentOutlined /> 地图配置</span>} 
          key="map"
        >
          <Card>
            <Alert
              message="高德地图配置说明"
              description="配置高德地图API Key，用于地块圈地、位置展示等功能"
              type="info"
              showIcon
              style={{ marginBottom: 16 }}
            />
            <Form
              form={mapForm}
              layout="vertical"
              onFinish={(values) => handleSave('map', values)}
              initialValues={{
                enabled: true,
                amapKey: '',
                amapSecurityConfig: ''
              }}
            >
              <Form.Item
                name="enabled"
                label="启用地图功能"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item
                name="amapKey"
                label="高德地图Key"
                rules={[{ required: true, message: '请输入高德地图Key' }]}
              >
                <Input placeholder="请从高德开放平台获取" />
              </Form.Item>
              
              <Form.Item
                name="amapSecurityConfig"
                label="安全密钥"
              >
                <Input.Password placeholder="高德地图安全密钥（可选）" />
              </Form.Item>
              
              <Form.Item>
                <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
                  保存配置
                </Button>
              </Form.Item>
            </Form>
            
            <Divider />
            
            <Text type="secondary">
              还没有高德地图Key？
              <a href="https://lbs.amap.com/" target="_blank" rel="noopener noreferrer">
                前往高德开放平台申请
              </a>
            </Text>
          </Card>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default Settings;
