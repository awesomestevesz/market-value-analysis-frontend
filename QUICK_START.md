# GitHub 部署快速开始

## 🎯 三步完成设置

### 1. 创建 GitHub 仓库

```bash
cd "Minimalist sidebar component"

# 初始化Git
git init
git add .
git commit -m "Initial commit: 市值分析网站"

# 在GitHub创建仓库，然后：
git remote add origin https://github.com/your-username/your-repo.git
git branch -M main
git push -u origin main
```

### 2. 启用 GitHub Pages（可选）

- 仓库 → Settings → Pages
- Source: `gh-pages` branch
- 保存后，访问：`https://your-username.github.io/your-repo`

### 3. 配置自动部署到 ECS（可选）

1. 复制SSH私钥内容：
   ```bash
   cat ../scripts/ssh/newkey260108-2.pem
   ```

2. 在GitHub添加Secrets：
   - Settings → Secrets → Actions → New secret
   - 添加：
     - `SERVER_HOST`: `60.205.93.53`
     - `SERVER_USER`: `root`
     - `SERVER_PORT`: `22`
     - `SERVER_SSH_KEY`: (粘贴私钥内容)

3. 推送到main分支：
   ```bash
   git push origin main
   ```
   GitHub Actions会自动部署！

## ✅ 完成！

- ✅ 代码已推送
- ✅ 自动部署已配置
- ✅ 每次推送都会自动构建和部署

