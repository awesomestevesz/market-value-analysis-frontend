# 市值分析网站前端

基于 React + TypeScript + Vite 构建的现代化市值分析网站前端应用。

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
```

构建产物在 `build/` 目录。

### 预览构建结果

```bash
npm run preview
```

## 📁 项目结构

```
├── src/
│   ├── components/          # React组件
│   │   ├── SidebarDemo.tsx  # 主布局组件
│   │   ├── IndustryTree.tsx # 行业结构图组件
│   │   └── ui/              # UI组件库（Radix UI）
│   ├── api/                 # API服务层（待添加）
│   └── App.tsx              # 根组件
├── public/                  # 静态资源
│   └── 行业结构图.html      # 行业结构图HTML
├── .github/                 # GitHub Actions工作流
│   └── workflows/
│       ├── deploy.yml       # 自动部署工作流
│       └── deploy-ecs-only.yml  # ECS专用部署
└── vite.config.ts           # Vite配置
```

## 🔧 技术栈

- **React 18.3** - UI框架
- **TypeScript** - 类型安全
- **Vite 6** - 构建工具
- **Tailwind CSS** - 样式框架
- **Radix UI** - 组件库
- **Recharts** - 数据可视化

## 🌐 部署

### GitHub Pages（自动）

推送代码到 `main` 分支，GitHub Actions会自动部署到GitHub Pages。

### 阿里云 ECS

1. 配置GitHub Secrets（见 GITHUB_DEPLOYMENT_GUIDE.md）
2. 推送代码，自动部署到服务器

## 📖 文档

- [架构分析](./ARCHITECTURE_ANALYSIS.md)
- [开发计划](./DEVELOPMENT_PLAN.md)
- [GitHub部署指南](./GITHUB_DEPLOYMENT_GUIDE.md)

## 🔗 相关链接

- **后端API**: http://60.205.93.53:5000
- **数据库**: PostgreSQL on 60.205.93.53:5432

## 📝 License

Private
