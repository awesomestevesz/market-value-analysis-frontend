# GitHub Actions 工作流说明

## 工作流文件

### 1. deploy.yml
**完整部署工作流** - 同时支持GitHub Pages和ECS部署
- 触发: 推送到main/master分支
- 功能: 
  - 构建项目
  - 部署到GitHub Pages
  - 部署到阿里云ECS（如果配置了Secrets）

### 2. deploy-ecs-only.yml
**ECS专用部署工作流** - 只部署到阿里云ECS
- 触发: 推送到main分支，且只有指定文件变更
- 功能:
  - 只构建和部署到ECS
  - 更快的部署速度
  - 设置正确的文件权限

### 3. local-optimization.yml
**代码质量检查** - 在PR时运行
- 触发: Pull Request和推送
- 功能:
  - TypeScript类型检查
  - 构建验证

## 使用建议

- **快速部署**: 使用 `deploy-ecs-only.yml`
- **同时部署多个平台**: 使用 `deploy.yml`
- **代码审查**: `local-optimization.yml` 自动运行
