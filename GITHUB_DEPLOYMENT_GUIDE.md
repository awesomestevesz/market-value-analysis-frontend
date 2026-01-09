# GitHub 云端发布和本地优化指南

## 📋 目录

1. [GitHub 仓库设置](#github-仓库设置)
2. [本地开发优化](#本地开发优化)
3. [自动部署配置](#自动部署配置)
4. [部署方案选择](#部署方案选择)
5. [开发工作流](#开发工作流)

---

## 🚀 GitHub 仓库设置

### 步骤 1: 创建 GitHub 仓库

1. 在 GitHub 上创建新仓库
2. 初始化并推送代码：

```bash
cd "Minimalist sidebar component"

# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: 市值分析网站前端"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/your-username/your-repo-name.git

# 推送到main分支
git branch -M main
git push -u origin main
```

### 步骤 2: 配置 GitHub Secrets

在仓库设置中添加以下 Secrets：

**Settings → Secrets and variables → Actions → New repository secret**

#### 部署到阿里云 ECS（可选）

```
SERVER_HOST=60.205.93.53
SERVER_USER=root
SERVER_PORT=22
SERVER_SSH_KEY=<你的SSH私钥内容>
```

#### API配置（可选）

```
VITE_API_BASE_URL=http://60.205.93.53:5000
```

---

## 💻 本地开发优化

### 1. 环境变量配置

创建 `.env.local` 文件（已创建 `.env.example` 作为模板）：

```bash
# 开发环境API地址
VITE_API_BASE_URL=http://localhost:5000
VITE_API_TIMEOUT=30000
VITE_ENV=development
VITE_DEBUG=true
```

### 2. 开发脚本优化

已添加以下npm脚本：

```bash
# 开发模式（热更新）
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 类型检查
npm run lint

# 代码格式化
npm run format
```

### 3. Git Hooks（可选）

创建 `.husky/pre-commit`：

```bash
#!/bin/sh
npm run lint
npm run build --if-present
```

---

## 🔄 自动部署配置

### 方案 A: GitHub Pages（推荐用于演示）

**优点**:
- ✅ 免费
- ✅ 自动HTTPS
- ✅ 简单配置

**配置**:
1. GitHub Actions已配置，推送到main分支会自动部署
2. 在仓库设置中启用Pages：
   - Settings → Pages
   - Source: `gh-pages` branch
   - 部署后访问：`https://your-username.github.io/your-repo-name`

**访问地址**:
- GitHub Pages: `https://your-username.github.io/repo-name`
- 自定义域名: 在仓库根目录添加 `CNAME` 文件

### 方案 B: 部署到阿里云 ECS（推荐用于生产）

**优点**:
- ✅ 使用现有服务器
- ✅ 与后端API同一域名
- ✅ 更好的性能

**配置步骤**:

#### 1. 配置 Nginx（在服务器上）

```nginx
# /etc/nginx/conf.d/market-value.conf
server {
    listen 80;
    server_name your-domain.com;  # 或使用IP: 60.205.93.53
    
    # 前端静态文件
    root /var/www/app260108/frontend;
    index index.html;
    
    # SPA路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # API代理到Flask
    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    
    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### 2. 在服务器上创建目录

```bash
mkdir -p /var/www/app260108/frontend
chown -R nginx:nginx /var/www/app260108/frontend
```

#### 3. 配置 GitHub Secrets

添加SSH密钥到GitHub Secrets（见上方配置）

#### 4. 部署流程

推送代码到main分支 → GitHub Actions自动构建 → 自动部署到服务器

---

## 📊 部署方案对比

| 方案 | 优点 | 缺点 | 适用场景 |
|------|------|------|----------|
| **GitHub Pages** | 免费、简单、自动HTTPS | 公共仓库、自定义域名需配置 | 演示、文档、小项目 |
| **阿里云 ECS** | 性能好、与API同域名、私有 | 需要配置Nginx、成本 | 生产环境、企业应用 |
| **Vercel/Netlify** | 零配置、全球CDN、自动HTTPS | 需要绑定GitHub账号 | 快速部署、个人项目 |

---

## 🔧 开发工作流

### 日常开发流程

```bash
# 1. 拉取最新代码
git pull origin main

# 2. 创建功能分支
git checkout -b feature/your-feature-name

# 3. 本地开发
npm run dev
# 在浏览器中测试 http://localhost:3000

# 4. 提交更改
git add .
git commit -m "feat: 添加新功能"

# 5. 推送分支
git push origin feature/your-feature-name

# 6. 创建Pull Request
# 在GitHub上创建PR，CI会自动运行检查
```

### 分支策略

- `main` - 生产分支，自动部署
- `develop` - 开发分支（可选）
- `feature/*` - 功能分支
- `fix/*` - 修复分支

### Pull Request 检查

GitHub Actions会自动检查：
- ✅ TypeScript类型检查
- ✅ 构建是否成功
- ✅ 代码质量

---

## 📝 环境变量管理

### 本地开发
创建 `.env.local`（不提交到Git）：
```bash
VITE_API_BASE_URL=http://localhost:5000
VITE_DEBUG=true
```

### 生产环境
在GitHub Secrets中配置：
```
VITE_API_BASE_URL=http://60.205.93.53:5000
```

### 在代码中使用
```typescript
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://60.205.93.53:5000';
```

---

## 🚀 快速开始

### 首次设置

1. **初始化Git仓库**:
```bash
cd "Minimalist sidebar component"
git init
git add .
git commit -m "Initial commit"
```

2. **创建GitHub仓库并推送**:
```bash
git remote add origin https://github.com/your-username/repo-name.git
git branch -M main
git push -u origin main
```

3. **配置GitHub Secrets**（如需要部署到ECS）

4. **推送代码，自动部署**:
```bash
git push origin main
# GitHub Actions会自动构建和部署
```

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

---

## 🔍 监控和调试

### 查看部署状态

1. 在GitHub仓库点击 "Actions" 标签
2. 查看工作流运行状态
3. 查看构建日志

### 本地调试

```bash
# 构建并预览
npm run build
npm run preview

# 查看构建产物
ls -lh build/
```

---

## 📋 检查清单

### 部署前检查

- [ ] `.gitignore` 已配置
- [ ] `.env.example` 已创建
- [ ] `package.json` 脚本已配置
- [ ] GitHub Actions工作流已创建
- [ ] GitHub Secrets已配置（如需要）
- [ ] 服务器目录已创建（如使用ECS）
- [ ] Nginx配置已更新（如使用ECS）

### 代码质量检查

- [ ] TypeScript类型检查通过
- [ ] 构建成功
- [ ] 无控制台错误
- [ ] 响应式设计测试通过

---

## 🛠️ 故障排除

### 构建失败

```bash
# 清理并重新安装
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 部署失败

1. 检查GitHub Secrets是否正确
2. 检查服务器SSH连接
3. 查看Actions日志

### API连接失败

1. 检查环境变量配置
2. 检查CORS设置（后端）
3. 检查网络连接

---

**完成配置后，每次推送代码到main分支，GitHub Actions会自动构建并部署！** 🎉
