/**
 * 二维码管理页面
 * 
 * 功能说明：
 * 1. 展示所有作物的二维码列表
 * 2. 支持生成新二维码
 * 3. 支持批量生成二维码
 * 4. 提供二维码打印功能
 * 5. 扫码预览功能
 * 
 * 使用场景：
 * - 为作物生成追溯二维码
 * - 打印二维码标签
 * - 管理二维码状态
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Button,
  Space,
  Tag,
  Modal,
  message,
  Image,
  Typography,
  Row,
  Col,
  Statistic,
  Tooltip,
  Popconfirm,
  Input,
  Select
} from 'antd';
import {
  QrcodeOutlined,
  PrinterOutlined,
  EyeOutlined,
  ReloadOutlined,
  PlusOutlined,
  DownloadOutlined,
  ScanOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Option } = Select;

/**
 * 二维码数据接口
 */
interface QrCodeData {
  id: number;
  qrCodeNo: string;
  landName: string;
  cropName: string;
  variety: string;
  plantingDate: string;
  qrCodeImage: string;
  qrCodeUrl: string;
  scanCount: number;
  lastScanTime?: string;
  status: number;
  createTime: string;
}

/**
 * 二维码管理页面组件
 */
const QrCodeManage: React.FC = () => {
  // 状态定义
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<QrCodeData[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [previewModalVisible, setPreviewModalVisible] = useState(false);
  const [previewData, setPreviewData] = useState<QrCodeData | null>(null);
  const [printModalVisible, setPrintModalVisible] = useState(false);
  const [printData, setPrintData] = useState<QrCodeData | null>(null);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterLand, setFilterLand] = useState<string>('');

  /**
   * 页面加载时获取二维码列表
   */
  useEffect(() => {
    fetchQrCodeList();
  }, []);

  /**
   * 获取二维码列表
   */
  const fetchQrCodeList = async () => {
    setLoading(true);
    try {
      // 实际项目中调用API
      // const response = await qrCodeApi.getList();
      // setData(response.data);
      
      // 模拟数据
      const mockData: QrCodeData[] = [
        {
          id: 1,
          qrCodeNo: 'CROP-20240110-000001',
          landName: 'A地块',
          cropName: '番茄',
          variety: '红宝石',
          plantingDate: '2024-01-10',
          qrCodeImage: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://farm.example.com/crop/CROP-20240110-000001',
          qrCodeUrl: 'https://farm.example.com/crop/CROP-20240110-000001',
          scanCount: 25,
          lastScanTime: '2024-01-15 14:30:00',
          status: 1,
          createTime: '2024-01-10 09:00:00'
        },
        {
          id: 2,
          qrCodeNo: 'CROP-20240112-000002',
          landName: 'B地块',
          cropName: '黄瓜',
          variety: '绿宝石',
          plantingDate: '2024-01-12',
          qrCodeImage: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://farm.example.com/crop/CROP-20240112-000002',
          qrCodeUrl: 'https://farm.example.com/crop/CROP-20240112-000002',
          scanCount: 18,
          lastScanTime: '2024-01-14 10:15:00',
          status: 1,
          createTime: '2024-01-12 10:30:00'
        },
        {
          id: 3,
          qrCodeNo: 'CROP-20240115-000003',
          landName: 'C地块',
          cropName: '辣椒',
          variety: '朝天椒',
          plantingDate: '2024-01-15',
          qrCodeImage: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://farm.example.com/crop/CROP-20240115-000003',
          qrCodeUrl: 'https://farm.example.com/crop/CROP-20240115-000003',
          scanCount: 5,
          lastScanTime: '2024-01-16 09:00:00',
          status: 1,
          createTime: '2024-01-15 14:00:00'
        }
      ];
      
      setData(mockData);
    } catch (error) {
      message.error('获取二维码列表失败');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 生成二维码
   */
  const handleGenerate = async (landCropId: number) => {
    try {
      // await qrCodeApi.generate(landCropId);
      message.success('二维码生成成功');
      fetchQrCodeList();
    } catch (error) {
      message.error('生成失败');
    }
  };

  /**
   * 批量生成二维码
   */
  const handleBatchGenerate = async () => {
    if (selectedRowKeys.length === 0) {
      message.warning('请选择要生成二维码的作物');
      return;
    }
    
    try {
      // await qrCodeApi.batchGenerate(selectedRowKeys);
      message.success(`成功生成 ${selectedRowKeys.length} 个二维码`);
      fetchQrCodeList();
      setSelectedRowKeys([]);
    } catch (error) {
      message.error('批量生成失败');
    }
  };

  /**
   * 重新生成二维码
   */
  const handleRegenerate = async (record: QrCodeData) => {
    try {
      // await qrCodeApi.regenerate(record.id);
      message.success('二维码重新生成成功');
      fetchQrCodeList();
    } catch (error) {
      message.error('重新生成失败');
    }
  };

  /**
   * 预览二维码
   */
  const handlePreview = (record: QrCodeData) => {
    setPreviewData(record);
    setPreviewModalVisible(true);
  };

  /**
   * 打印二维码
   */
  const handlePrint = (record: QrCodeData) => {
    setPrintData(record);
    setPrintModalVisible(true);
  };

  /**
   * 下载二维码
   */
  const handleDownload = (record: QrCodeData) => {
    const link = document.createElement('a');
    link.href = record.qrCodeImage;
    link.download = `${record.qrCodeNo}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    message.success('下载成功');
  };

  /**
   * 扫码模拟
   */
  const handleScan = async (record: QrCodeData) => {
    try {
      // const response = await qrCodeApi.scan(record.qrCodeNo);
      message.success('扫码成功，已记录扫描次数');
      fetchQrCodeList();
    } catch (error) {
      message.error('扫码失败');
    }
  };

  /**
   * 表格列定义
   */
  const columns: ColumnsType<QrCodeData> = [
    {
      title: '二维码编号',
      dataIndex: 'qrCodeNo',
      key: 'qrCodeNo',
      width: 200,
      render: (text) => (
        <Text copyable style={{ fontFamily: 'monospace' }}>{text}</Text>
      )
    },
    {
      title: '二维码',
      dataIndex: 'qrCodeImage',
      key: 'qrCodeImage',
      width: 120,
      render: (image) => (
        <Image 
          src={image} 
          alt="二维码" 
          width={80} 
          height={80}
          style={{ objectFit: 'contain' }}
          preview={false}
        />
      )
    },
    {
      title: '地块',
      dataIndex: 'landName',
      key: 'landName',
      width: 100
    },
    {
      title: '作物',
      dataIndex: 'cropName',
      key: 'cropName',
      width: 100,
      render: (text, record) => (
        <Space direction="vertical" size={0}>
          <Text strong>{text}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.variety}</Text>
        </Space>
      )
    },
    {
      title: '种植日期',
      dataIndex: 'plantingDate',
      key: 'plantingDate',
      width: 120
    },
    {
      title: '扫码统计',
      key: 'scanStats',
      width: 150,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <Text>扫码 {record.scanCount} 次</Text>
          {record.lastScanTime && (
            <Text type="secondary" style={{ fontSize: 12 }}>
              最近：{record.lastScanTime}
            </Text>
          )}
        </Space>
      )
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status) => (
        <Tag icon={status === 1 ? <CheckCircleOutlined /> : <CloseCircleOutlined />}
             color={status === 1 ? 'success' : 'error'}>
          {status === 1 ? '有效' : '失效'}
        </Tag>
      )
    },
    {
      title: '操作',
      key: 'action',
      width: 250,
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="预览">
            <Button 
              icon={<EyeOutlined />} 
              size="small"
              onClick={() => handlePreview(record)}
            />
          </Tooltip>
          <Tooltip title="打印">
            <Button 
              icon={<PrinterOutlined />} 
              size="small"
              onClick={() => handlePrint(record)}
            />
          </Tooltip>
          <Tooltip title="下载">
            <Button 
              icon={<DownloadOutlined />} 
              size="small"
              onClick={() => handleDownload(record)}
            />
          </Tooltip>
          <Tooltip title="扫码测试">
            <Button 
              icon={<ScanOutlined />} 
              size="small"
              onClick={() => handleScan(record)}
            />
          </Tooltip>
          <Tooltip title="重新生成">
            <Button 
              icon={<ReloadOutlined />} 
              size="small"
              onClick={() => handleRegenerate(record)}
            />
          </Tooltip>
        </Space>
      )
    }
  ];

  /**
   * 表格行选择配置
   */
  const rowSelection = {
    selectedRowKeys,
    onChange: (newSelectedRowKeys: React.Key[]) => {
      setSelectedRowKeys(newSelectedRowKeys);
    }
  };

  /**
   * 过滤后的数据
   */
  const filteredData = data.filter(item => {
    const matchKeyword = !searchKeyword || 
      item.qrCodeNo.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.cropName.includes(searchKeyword) ||
      item.landName.includes(searchKeyword);
    
    const matchLand = !filterLand || item.landName === filterLand;
    
    return matchKeyword && matchLand;
  });

  return (
    <div className="qrcode-manage-page">
      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic 
              title="二维码总数" 
              value={data.length} 
              prefix={<QrcodeOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic 
              title="总扫码次数" 
              value={data.reduce((sum, item) => sum + item.scanCount, 0)}
              prefix={<ScanOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic 
              title="今日扫码" 
              value={data.filter(item => 
                item.lastScanTime?.startsWith(new Date().toISOString().split('T')[0])
              ).length}
              prefix={<EyeOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* 操作栏 */}
      <Card style={{ marginBottom: 16 }}>
        <Space wrap>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={() => handleGenerate(0)}
          >
            生成二维码
          </Button>
          <Button 
            icon={<ReloadOutlined />}
            onClick={handleBatchGenerate}
            disabled={selectedRowKeys.length === 0}
          >
            批量生成 ({selectedRowKeys.length})
          </Button>
          <Input.Search
            placeholder="搜索编号/作物/地块"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            style={{ width: 200 }}
            allowClear
          />
          <Select
            placeholder="筛选地块"
            value={filterLand}
            onChange={setFilterLand}
            style={{ width: 120 }}
            allowClear
          >
            <Option value="A地块">A地块</Option>
            <Option value="B地块">B地块</Option>
            <Option value="C地块">C地块</Option>
          </Select>
        </Space>
      </Card>

      {/* 二维码列表 */}
      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredData}
          loading={loading}
          rowSelection={rowSelection}
          scroll={{ x: 1200 }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`
          }}
        />
      </Card>

      {/* 预览弹窗 */}
      <Modal
        title="二维码预览"
        open={previewModalVisible}
        onCancel={() => setPreviewModalVisible(false)}
        footer={[
          <Button key="print" icon={<PrinterOutlined />} onClick={() => previewData && handlePrint(previewData)}>
            打印
          </Button>,
          <Button key="download" icon={<DownloadOutlined />} onClick={() => previewData && handleDownload(previewData)}>
            下载
          </Button>,
          <Button key="close" onClick={() => setPreviewModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={500}
      >
        {previewData && (
          <Space direction="vertical" style={{ width: '100%', textAlign: 'center' }} size="large">
            <Image 
              src={previewData.qrCodeImage} 
              alt="二维码"
              style={{ maxWidth: 300 }}
            />
            <div>
              <Title level={5}>{previewData.cropName}（{previewData.variety}）</Title>
              <Text type="secondary">{previewData.landName} · {previewData.plantingDate}</Text>
            </div>
            <div>
              <Text copyable style={{ fontFamily: 'monospace' }}>{previewData.qrCodeNo}</Text>
            </div>
            <div>
              <Text type="secondary">扫码 {previewData.scanCount} 次</Text>
            </div>
          </Space>
        )}
      </Modal>

      {/* 打印弹窗 */}
      <Modal
        title="打印二维码"
        open={printModalVisible}
        onCancel={() => setPrintModalVisible(false)}
        footer={[
          <Button key="print" type="primary" icon={<PrinterOutlined />} onClick={() => {
            window.print();
            message.success('请使用浏览器的打印功能');
          }}>
            打印
          </Button>,
          <Button key="close" onClick={() => setPrintModalVisible(false)}>
            关闭
          </Button>
        ]}
        width={600}
      >
        {printData && (
          <div className="print-area" style={{ textAlign: 'center', padding: 20 }}>
            <Image 
              src={printData.qrCodeImage} 
              alt="二维码"
              style={{ width: 400, height: 400 }}
              preview={false}
            />
            <div style={{ marginTop: 20 }}>
              <Title level={4}>{printData.cropName}（{printData.variety}）</Title>
              <Text style={{ fontSize: 16 }}>{printData.landName}</Text>
            </div>
            <div style={{ marginTop: 10 }}>
              <Text style={{ fontFamily: 'monospace', fontSize: 14 }}>{printData.qrCodeNo}</Text>
            </div>
            <div style={{ marginTop: 10 }}>
              <Text type="secondary">扫码查看完整种植档案</Text>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default QrCodeManage;
