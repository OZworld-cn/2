/**
 * 预约日历页面
 * 
 * 功能说明：
 * 1. 以日历形式展示预约
 * 2. 支持月视图和周视图
 * 3. 点击日期查看当天预约
 * 4. 快速创建预约
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Calendar,
  Badge,
  List,
  Tag,
  Button,
  Space,
  Modal,
  Typography,
  Tooltip,
  Radio
} from 'antd';
import {
  PlusOutlined,
  CalendarOutlined,
  UnorderedListOutlined,
  ExperimentOutlined,
  MedicineBoxOutlined,
  SwapOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

/**
 * 预约数据接口
 */
interface Appointment {
  id: number;
  appointmentNo: string;
  appointmentType: string;
  appointmentTypeName: string;
  executeDate: string;
  executeTime: string;
  landName: string;
  cropName: string;
  status: string;
  statusName: string;
  materialName?: string;
}

/**
 * 预约日历页面组件
 */
const AppointmentCalendar: React.FC = () => {
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');

  /**
   * 页面加载时获取预约数据
   */
  useEffect(() => {
    fetchAppointments();
  }, []);

  /**
   * 获取预约列表
   */
  const fetchAppointments = async () => {
    setLoading(true);
    try {
      // 模拟数据
      const mockData: Appointment[] = [
        {
          id: 1,
          appointmentNo: 'APT-20240115-0001',
          appointmentType: 'FERTILIZING',
          appointmentTypeName: '施肥',
          executeDate: '2024-01-20',
          executeTime: '08:00:00',
          landName: 'A地块',
          cropName: '番茄',
          status: 'PENDING',
          statusName: '待执行',
          materialName: '有机肥'
        },
        {
          id: 2,
          appointmentNo: 'APT-20240115-0002',
          appointmentType: 'PEST_CONTROL',
          appointmentTypeName: '除虫',
          executeDate: '2024-01-22',
          executeTime: '09:00:00',
          landName: 'B地块',
          cropName: '黄瓜',
          status: 'PENDING',
          statusName: '待执行',
          materialName: '吡虫啉'
        },
        {
          id: 3,
          appointmentNo: 'APT-20240115-0003',
          appointmentType: 'WEEDING',
          appointmentTypeName: '除草',
          executeDate: '2024-01-20',
          executeTime: '14:00:00',
          landName: 'C地块',
          cropName: '辣椒',
          status: 'PENDING',
          statusName: '待执行'
        }
      ];
      
      setAppointments(mockData);
    } catch (error) {
      // 错误处理
    } finally {
      setLoading(false);
    }
  };

  /**
   * 获取某一天的预约列表
   */
  const getAppointmentsByDate = (date: Dayjs) => {
    const dateStr = date.format('YYYY-MM-DD');
    return appointments.filter(app => app.executeDate === dateStr);
  };

  /**
   * 获取预约类型颜色
   */
  const getTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      'FERTILIZING': 'green',
      'PEST_CONTROL': 'red',
      'WEEDING': 'cyan',
      'WATERING': 'blue',
      'PRUNING': 'orange',
      'HARVESTING': 'purple'
    };
    return colorMap[type] || 'default';
  };

  /**
   * 获取预约类型图标
   */
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'FERTILIZING': return <ExperimentOutlined />;
      case 'PEST_CONTROL': return <MedicineBoxOutlined />;
      case 'WEEDING': return <SwapOutlined />;
      default: return <CheckCircleOutlined />;
    }
  };

  /**
   * 日历单元格渲染
   */
  const dateCellRender = (date: Dayjs) => {
    const dayAppointments = getAppointmentsByDate(date);
    
    return (
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {dayAppointments.slice(0, 3).map(app => (
          <li key={app.id} style={{ marginBottom: 2 }}>
            <Badge
              color={getTypeColor(app.appointmentType)}
              text={
                <Tooltip title={`${app.appointmentTypeName} - ${app.landName} ${app.cropName}`}>
                  <Text style={{ fontSize: 12 }} ellipsis>
                    {app.executeTime?.substring(0, 5)} {app.appointmentTypeName}
                  </Text>
                </Tooltip>
              }
            />
          </li>
        ))}
        {dayAppointments.length > 3 && (
          <li>
            <Text type="secondary" style={{ fontSize: 12 }}>
              +{dayAppointments.length - 3} 更多
            </Text>
          </li>
        )}
      </ul>
    );
  };

  /**
   * 选择日期
   */
  const handleSelectDate = (date: Dayjs) => {
    setSelectedDate(date);
    const dayAppointments = getAppointmentsByDate(date);
    if (dayAppointments.length > 0) {
      setDetailModalVisible(true);
    }
  };

  /**
   * 获取选中日期的预约列表
   */
  const selectedDateAppointments = getAppointmentsByDate(selectedDate);

  return (
    <div className="appointment-calendar-page">
      {/* 页面标题 */}
      <Card style={{ marginBottom: 16 }}>
        <Space style={{ justifyContent: 'space-between', width: '100%' }}>
          <Title level={4} style={{ margin: 0 }}>
            <CalendarOutlined /> 预约日历
          </Title>
          <Space>
            <Radio.Group value={viewMode} onChange={(e) => setViewMode(e.target.value)}>
              <Radio.Button value="month">月视图</Radio.Button>
              <Radio.Button value="week">周视图</Radio.Button>
            </Radio.Group>
            <Button 
              icon={<UnorderedListOutlined />}
              onClick={() => navigate('/appointment')}
            >
              列表视图
            </Button>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              onClick={() => navigate('/appointment/create')}
            >
              新建预约
            </Button>
          </Space>
        </Space>
      </Card>

      {/* 日历 */}
      <Card loading={loading}>
        <Calendar
          mode={viewMode}
          dateCellRender={dateCellRender}
          onSelect={handleSelectDate}
          value={selectedDate}
          onChange={setSelectedDate}
        />
      </Card>

      {/* 选中日期详情弹窗 */}
      <Modal
        title={`${selectedDate.format('YYYY年MM月DD日')} 预约详情`}
        open={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={[
          <Button key="create" type="primary" icon={<PlusOutlined />} onClick={() => {
            setDetailModalVisible(false);
            navigate('/appointment/create');
          }}>
            新建预约
          </Button>,
          <Button key="close" onClick={() => setDetailModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {selectedDateAppointments.length === 0 ? (
          <Text type="secondary">该日期暂无预约</Text>
        ) : (
          <List
            dataSource={selectedDateAppointments}
            renderItem={item => (
              <List.Item
                actions={[
                  <Button 
                    type="link" 
                    onClick={() => navigate(`/appointment/edit/${item.id}`)}
                  >
                    编辑
                  </Button>
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Tag color={getTypeColor(item.appointmentType)} style={{ fontSize: 16, padding: '4px 8px' }}>
                      {getTypeIcon(item.appointmentType)}
                    </Tag>
                  }
                  title={
                    <Space>
                      <Text strong>{item.appointmentTypeName}</Text>
                      <Tag color="processing">{item.statusName}</Tag>
                    </Space>
                  }
                  description={
                    <Space direction="vertical" size={0}>
                      <Text type="secondary">
                        {item.executeTime?.substring(0, 5)} · {item.landName} · {item.cropName}
                      </Text>
                      {item.materialName && (
                        <Text type="secondary">使用物资：{item.materialName}</Text>
                      )}
                    </Space>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Modal>
    </div>
  );
};

export default AppointmentCalendar;
