# 市值分析网站开发计划

## 🎯 项目目标

基于当前前端项目，开发云端数据库的市值分析专用网站。

## 📊 技术架构图

```
┌─────────────────────────────────────────────────────────┐
│                    用户浏览器                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │  React前端应用 (当前项目)                          │  │
│  │  - 侧边栏导航                                     │  │
│  │  - 列表页面                                       │  │
│  │  - 数据可视化页面                                 │  │
│  └────────────┬─────────────────────────────────────┘  │
└───────────────┼─────────────────────────────────────────┘
                │ HTTPS/REST API
                ↓
┌─────────────────────────────────────────────────────────┐
│              阿里云ECS服务器 (60.205.93.53)              │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Nginx (反向代理)                                 │  │
│  │  - 静态文件服务 (React构建产物)                    │  │
│  │  - API代理到Flask                                 │  │
│  └────────────┬─────────────────────────────────────┘  │
│               │                                         │
│  ┌────────────┴─────────────────────────────────────┐  │
│  │  Flask API服务器 (已存在)                         │  │
│  │  /var/www/app260108/app.py                       │  │
│  │  - /api/market_value                             │  │
│  │  - /api/data                                     │  │
│  │  - /api/stats                                    │  │
│  └────────────┬─────────────────────────────────────┘  │
│               │                                         │
│  ┌────────────┴─────────────────────────────────────┐  │
│  │  PostgreSQL数据库                                 │  │
│  │  - db260108                                       │  │
│  │  - table260108                                    │  │
│  │  - 市值管理（2025）                                │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 🛠️ 技术栈总览

### 前端（当前项目）
- ✅ React 18.3.1 + TypeScript
- ✅ Vite 6.3.5
- ✅ Tailwind CSS
- ✅ Radix UI (48个组件)
- ✅ Recharts (图表库)
- ⚠️ 需要添加: React Router
- ⚠️ 需要添加: API客户端 (axios)
- ⚠️ 需要添加: 状态管理 (React Query推荐)

### 后端（已存在）
- ✅ Flask (Python)
- ✅ PostgreSQL 13
- ✅ psycopg2
- ✅ 已有API端点

### 部署
- ✅ 阿里云ECS
- ⚠️ 需要配置: Nginx反向代理
- ⚠️ 需要配置: PM2或systemd服务管理

## 📁 项目结构规划

```
Minimalist sidebar component/
├── src/
│   ├── api/                    # 新增：API服务层
│   │   ├── client.ts          # HTTP客户端配置
│   │   ├── marketValue.ts     # 市值数据API
│   │   └── types.ts           # API类型定义
│   ├── components/
│   │   ├── SidebarDemo.tsx    # 主布局（已有）
│   │   ├── IndustryTree.tsx   # 行业结构图（已有）
│   │   ├── MarketOverview.tsx # 新增：市场概览
│   │   ├── IndustryAnalysis.tsx # 新增：行业分析
│   │   ├── StockRanking.tsx   # 新增：股票排名
│   │   └── ui/                # UI组件（已有）
│   ├── hooks/                  # 新增：自定义Hooks
│   │   ├── useMarketValue.ts  # 市值数据Hook
│   │   └── useIndustry.ts     # 行业数据Hook
│   ├── store/                  # 新增：状态管理（可选）
│   │   └── marketValueStore.ts
│   ├── utils/                  # 新增：工具函数
│   │   ├── format.ts          # 数据格式化
│   │   └── validation.ts      # 数据验证
│   └── App.tsx                 # 根组件
├── public/
│   └── 行业结构图.html         # 已有
├── package.json                # 需要添加依赖
└── vite.config.ts             # 需要配置代理
```

## 🔧 需要添加的依赖

```json
{
  "dependencies": {
    // 路由
    "react-router-dom": "^6.26.0",
    
    // API客户端
    "axios": "^1.7.0",
    
    // 数据获取和缓存（推荐）
    "@tanstack/react-query": "^5.51.0",
    
    // 数据验证
    "zod": "^3.23.0",
    
    // 状态管理（可选，轻量级）
    "zustand": "^4.5.0"
  }
}
```

## 📝 开发步骤

### Step 1: 环境配置

#### 1.1 安装新依赖
```bash
npm install react-router-dom axios @tanstack/react-query zod
```

#### 1.2 配置Vite代理（开发环境）
```typescript
// vite.config.ts
export default defineConfig({
  // ... 现有配置
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://60.205.93.53:5000',
        changeOrigin: true,
      },
    },
  },
});
```

#### 1.3 配置环境变量
```bash
# .env
VITE_API_BASE_URL=http://60.205.93.53:5000
VITE_API_TIMEOUT=30000
```

### Step 2: 创建API服务层

#### 2.1 API客户端
```typescript
// src/api/client.ts
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://60.205.93.53:5000',
  timeout: import.meta.env.VITE_API_TIMEOUT || 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

#### 2.2 市值数据API
```typescript
// src/api/marketValue.ts
import { apiClient } from './client';

export const marketValueApi = {
  // 获取行业统计数据
  getIndustryStats: () => apiClient.get('/api/market_value'),
  
  // 获取股票列表
  getStocks: (filters?: { industry?: string }) => 
    apiClient.post('/api/market_value/stocks', filters),
  
  // 获取排名数据
  getRanking: (industry: string, type: '2025' | '2024' | 'growth') =>
    apiClient.get(`/api/market_value/ranking`, {
      params: { industry, type }
    }),
};
```

### Step 3: 添加路由

```typescript
// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Frame760 } from './components/SidebarDemo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Frame760 />} />
        <Route path="/industry-tree" element={<Frame760 />} />
        <Route path="/market-overview" element={<Frame760 />} />
      </Routes>
    </BrowserRouter>
  );
}
```

### Step 4: 集成React Query

```typescript
// src/main.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
```

## 🚀 部署方案

### 选项A: 静态文件 + Nginx（推荐）

1. **构建前端**
```bash
npm run build
# 生成 build/ 目录
```

2. **部署到服务器**
```bash
# 复制构建产物到Nginx目录
scp -r build/* root@60.205.93.53:/var/www/app260108/frontend/
```

3. **配置Nginx**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    # 前端静态文件
    location / {
        root /var/www/app260108/frontend;
        try_files $uri $uri/ /index.html;
    }
    
    # API代理
    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 选项B: 与Flask集成（简单）

```python
# app.py
from flask import send_from_directory

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_frontend(path):
    if path != "" and os.path.exists(app.static_folder + '/' + path):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')
```

## ✅ 开发可行性评估

### 可行性: ⭐⭐⭐⭐⭐ (5/5)

**优势**:
1. ✅ 技术栈现代化
2. ✅ UI组件完整
3. ✅ 已有后端API基础
4. ✅ 类型安全（TypeScript）
5. ✅ 数据可视化库已就绪

**工作量**:
- **API集成**: 2-3天
- **功能开发**: 5-7天
- **测试优化**: 2-3天
- **总计**: 约10-15天

**建议**: **强烈推荐**基于此项目继续开发。架构清晰，扩展性强，技术栈成熟。
