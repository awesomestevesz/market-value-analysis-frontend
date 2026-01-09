# 环境变量配置

## 本地开发

创建 `.env.local` 文件（不会被Git跟踪）：

```bash
# API配置
VITE_API_BASE_URL=http://localhost:5000
VITE_API_TIMEOUT=30000

# 环境标识
VITE_ENV=development

# 是否启用调试
VITE_DEBUG=true
```

## 生产环境

在GitHub Secrets中配置：

```
VITE_API_BASE_URL=http://60.205.93.53:5000
VITE_API_TIMEOUT=30000
VITE_ENV=production
VITE_DEBUG=false
```

## 在代码中使用

```typescript
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://60.205.93.53:5000';
const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;
```

## 注意事项

- `.env.local` 文件应添加到 `.gitignore`
- 生产环境变量在GitHub Secrets中配置
- Vite要求环境变量以 `VITE_` 开头才能在客户端使用
