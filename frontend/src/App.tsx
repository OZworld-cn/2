/**
 * 智能种植管理系统 - 前端主应用
 * 
 * 功能说明：
 * 1. 提供路由配置
 * 2. 集成状态管理
 * 3. 配置主题和国际化
 * 
 * @author 智能种植管理系统
 * @since 1.0.0
 */
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';

// 布局组件
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';

// 页面组件
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import SeedList from './pages/seed/SeedList';
import SeedForm from './pages/seed/SeedForm';
import FarmLandList from './pages/farmland/FarmLandList';
import FarmLandForm from './pages/farmland/FarmLandForm';
import NurseryList from './pages/nursery/NurseryList';
import NurseryForm from './pages/nursery/NurseryForm';
import PesticideList from './pages/pesticide/PesticideList';
import PesticideForm from './pages/pesticide/PesticideForm';
import FertilizerList from './pages/fertilizer/FertilizerList';
import FertilizerForm from './pages/fertilizer/FertilizerForm';
import FarmingRecordList from './pages/farming/FarmingRecordList';
import FarmingRecordForm from './pages/farming/FarmingRecordForm';
import AlertRecordList from './pages/alert/AlertRecordList';
import KnowledgeList from './pages/knowledge/KnowledgeList';
import KnowledgeDetail from './pages/knowledge/KnowledgeDetail';
import KnowledgeForm from './pages/knowledge/KnowledgeForm';
import AppointmentList from './pages/appointment/AppointmentList';
import AppointmentForm from './pages/appointment/AppointmentForm';
import AppointmentCalendar from './pages/appointment/AppointmentCalendar';
import QrCodeManage from './pages/qrcode/QrCodeManage';
import UserList from './pages/user/UserList';
import UserForm from './pages/user/UserForm';
import Profile from './pages/user/Profile';
import Settings from './pages/settings/Settings';

/**
 * 应用主组件
 */
const App: React.FC = () => {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#52c41a', // 农业绿色主题
          borderRadius: 6,
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          {/* 认证路由 */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
          </Route>

          {/* 主布局路由 */}
          <Route element={<MainLayout />}>
            {/* 首页 */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* 种子管理 */}
            <Route path="/seed" element={<SeedList />} />
            <Route path="/seed/create" element={<SeedForm />} />
            <Route path="/seed/edit/:id" element={<SeedForm />} />

            {/* 地块管理 */}
            <Route path="/farmland" element={<FarmLandList />} />
            <Route path="/farmland/create" element={<FarmLandForm />} />
            <Route path="/farmland/edit/:id" element={<FarmLandForm />} />

            {/* 育苗管理 */}
            <Route path="/nursery" element={<NurseryList />} />
            <Route path="/nursery/create" element={<NurseryForm />} />
            <Route path="/nursery/edit/:id" element={<NurseryForm />} />

            {/* 农药管理 */}
            <Route path="/pesticide" element={<PesticideList />} />
            <Route path="/pesticide/create" element={<PesticideForm />} />
            <Route path="/pesticide/edit/:id" element={<PesticideForm />} />

            {/* 肥料管理 */}
            <Route path="/fertilizer" element={<FertilizerList />} />
            <Route path="/fertilizer/create" element={<FertilizerForm />} />
            <Route path="/fertilizer/edit/:id" element={<FertilizerForm />} />

            {/* 农事记录 */}
            <Route path="/farming" element={<FarmingRecordList />} />
            <Route path="/farming/create" element={<FarmingRecordForm />} />
            <Route path="/farming/edit/:id" element={<FarmingRecordForm />} />

            {/* 预警记录 */}
            <Route path="/alert" element={<AlertRecordList />} />

            {/* 知识库 */}
            <Route path="/knowledge" element={<KnowledgeList />} />
            <Route path="/knowledge/create" element={<KnowledgeForm />} />
            <Route path="/knowledge/edit/:id" element={<KnowledgeForm />} />
            <Route path="/knowledge/detail/:id" element={<KnowledgeDetail />} />

            {/* 预约管理 */}
            <Route path="/appointment" element={<AppointmentList />} />
            <Route path="/appointment/create" element={<AppointmentForm />} />
            <Route path="/appointment/edit/:id" element={<AppointmentForm />} />
            <Route path="/appointment/calendar" element={<AppointmentCalendar />} />

            {/* 二维码管理 */}
            <Route path="/qrcode" element={<QrCodeManage />} />

            {/* 用户管理 */}
            <Route path="/user" element={<UserList />} />
            <Route path="/user/create" element={<UserForm />} />
            <Route path="/user/edit/:id" element={<UserForm />} />
            <Route path="/profile" element={<Profile />} />

            {/* 系统设置 */}
            <Route path="/settings" element={<Settings />} />
          </Route>

          {/* 404页面 */}
          <Route path="*" element={<div>404 - 页面不存在</div>} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
