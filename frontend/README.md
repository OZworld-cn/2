# 智能种植管理系统 - 前端

## 项目介绍

智能种植管理系统前端,基于React + TypeScript + Ant Design开发

## 技术栈

- **框架**: React 18
- **语言**: TypeScript
- **UI库**: Ant Design 5
- **路由**: React Router 6
- **状态管理**: Zustand
- **数据获取**: React Query
- **构建工具**: Vite
- **样式**: Tailwind CSS

## 功能模块

### 1. 登录模块
- 用户名/手机号/邮箱登录
- 表单验证
- 记住密码

### 2. 数据看板
- 统计卡片
- 环境数据展示
- 待办事项
- 快捷操作

### 3. 种子管理
- 种子列表
- 种子详情
- 二维码生成
- 库存管理

### 4. 田地管理
- 地块列表
- 高德地图圈地
- 种植记录

### 5. 育苗管理
- 育苗列表
- 环境监控
- 图片记录
- MQTT数据同步

### 6. 农资管理
- 农药管理
- 肥料管理
- 二维码追溯
- 库存预警

### 7. 农事记录
- 施肥记录
- 除草记录
- 除虫记录
- 效果对比

### 8. 预警通知
- 预警列表
- 短信/邮件通知
- 预警设置

### 9. 扫码功能
- 二维码扫描
- 农资信息查看
- 快速操作

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 配置环境变量
创建 `.env.local` 文件:
```
VITE_API_URL=http://localhost:8080/api
```

### 3. 启动开发服务器
```bash
npm run dev
```

### 4. 构建生产版本
```bash
npm run build
```

## 项目结构

```
src/
├── api/              # API接口
├── components/       # 公共组件
├── hooks/            # 自定义Hooks
├── layouts/          # 布局组件
├── pages/            # 页面组件
│   ├── seed/         # 种子管理
│   ├── farmland/     # 田地管理
│   ├── nursery/      # 育苗管理
│   ├── pesticide/    # 农药管理
│   ├── fertilizer/   # 肥料管理
│   ├── farming/      # 农事记录
│   ├── pest/         # 虫害灾害
│   ├── alert/        # 预警通知
│   ├── stock/        # 库存记录
│   ├── user/         # 用户管理
│   └── scan/         # 扫码页面
├── store/            # 状态管理
├── utils/            # 工具函数
├── App.tsx           # 根组件
├── main.tsx          # 入口文件
└── index.css         # 全局样式
```

## 响应式断点

- **xs**: < 375px (小屏手机)
- **sm**: 376px - 640px (大屏手机)
- **md**: 768px - 1024px (平板)
- **lg**: 1025px - 1280px (小屏PC)
- **xl**: > 1280px (大屏PC)

## 浏览器支持

- Chrome >= 80
- Firefox >= 75
- Safari >= 13
- Edge >= 80
