/**
 * ========================================
 * 主布局组件
 * ========================================
 * 
 * 【功能说明】
 * 应用的主布局,包含侧边栏导航和顶部栏
 * 
 * 【特性】
 * - 响应式设计(移动端抽屉菜单)
 * - 折叠菜单
 * - 用户下拉菜单
 * - 面包屑导航
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 * ========================================
 */

import { useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Layout,
  Menu,
  Button,
  Avatar,
  Dropdown,
  Badge,
  Drawer,
  Typography,
  Space,
} from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  AppstoreOutlined,
  EnvironmentOutlined,
  ExperimentOutlined,
  MedicineBoxOutlined,
  FileTextOutlined,
  BugOutlined,
  BellOutlined,
  DatabaseOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  QrcodeOutlined,
  MenuOutlined,
} from '@ant-design/icons'
import { useAuthStore } from '../store/authStore'

const { Header, Sider, Content } = Layout
const { Text } = Typography

// 菜单项配置
const menuItems = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '数据看板',
  },
  {
    key: '/seed',
    icon: <AppstoreOutlined />,
    label: '种子管理',
  },
  {
    key: '/farmland',
    icon: <EnvironmentOutlined />,
    label: '田地管理',
  },
  {
    key: '/nursery',
    icon: <ExperimentOutlined />,
    label: '育苗管理',
  },
  {
    key: '/pesticide',
    icon: <MedicineBoxOutlined />,
    label: '农药管理',
  },
  {
    key: '/fertilizer',
    icon: <DatabaseOutlined />,
    label: '肥料管理',
  },
  {
    key: '/farming',
    icon: <FileTextOutlined />,
    label: '农事记录',
  },
  {
    key: '/pest',
    icon: <BugOutlined />,
    label: '虫害灾害',
  },
  {
    key: '/alert',
    icon: <BellOutlined />,
    label: '预警通知',
  },
  {
    key: '/stock',
    icon: <DatabaseOutlined />,
    label: '库存记录',
  },
  {
    key: '/user',
    icon: <UserOutlined />,
    label: '用户管理',
  },
]

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { userInfo, logout } = useAuthStore()

  // 用户下拉菜单项
  const userMenuItems = [
    {
      key: 'profile',
      icon: <SettingOutlined />,
      label: '个人设置',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'scan',
      icon: <QrcodeOutlined />,
      label: '扫码识别',
      onClick: () => navigate('/scan'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      danger: true,
      onClick: () => {
        logout()
        navigate('/login')
      },
    },
  ]

  // 菜单点击处理
  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key)
    setMobileMenuOpen(false)
  }

  // 渲染侧边栏菜单
  const renderSider = (isMobile = false) => (
    <>
      <div className="h-16 flex items-center justify-center bg-emerald-600">
        {(!collapsed || isMobile) && (
          <Text className="text-white text-lg font-bold truncate px-4">
            智能种植系统
          </Text>
        )}
        {collapsed && !isMobile && (
          <AppstoreOutlined className="text-white text-xl" />
        )}
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={handleMenuClick}
        className="bg-emerald-700"
        style={{ borderRight: 0 }}
      />
    </>
  )

  return (
    <Layout className="min-h-screen">
      {/* PC端侧边栏 */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        className="hidden md:block fixed left-0 top-0 bottom-0 z-50"
        style={{ background: '#047857' }}
        width={200}
      >
        {renderSider()}
      </Sider>

      {/* 移动端抽屉菜单 */}
      <Drawer
        placement="left"
        closable={false}
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        width={200}
        bodyStyle={{ padding: 0, background: '#047857' }}
      >
        {renderSider(true)}
      </Drawer>

      <Layout
        className="transition-all duration-300"
        style={{
          marginLeft: typeof window !== 'undefined' && window.innerWidth >= 768
            ? (collapsed ? 80 : 200)
            : 0,
        }}
      >
        {/* 顶部栏 */}
        <Header className="bg-white px-4 md:px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm">
          <Space>
            {/* 移动端菜单按钮 */}
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden"
            />
            {/* PC端折叠按钮 */}
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex"
            />
          </Space>

          <Space size="large">
            {/* 预警通知 */}
            <Badge count={5} size="small">
              <Button
                type="text"
                icon={<BellOutlined />}
                onClick={() => navigate('/alert')}
              />
            </Badge>

            {/* 用户菜单 */}
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Space className="cursor-pointer">
                <Avatar
                  src={userInfo?.avatar}
                  icon={!userInfo?.avatar && <UserOutlined />}
                  className="bg-emerald-500"
                />
                <Text className="hidden sm:inline">
                  {userInfo?.realName || userInfo?.username}
                </Text>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        {/* 内容区域 */}
        <Content className="m-4 md:m-6">
          <div className="bg-white rounded-xl p-4 md:p-6 min-h-[calc(100vh-140px)]">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
