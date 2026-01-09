# 行业结构图集成总结

## ✅ 完成的工作

### 1. 创建行业结构图组件
- **文件**: `src/components/IndustryTree.tsx`
- **功能**: 使用iframe加载行业结构图HTML文件
- **路径**: `/行业结构图.html` (位于public目录)

### 2. 更新MV菜单
- **文件**: `src/components/SidebarDemo.tsx`
- **修改内容**:
  - MV菜单的第一个项目从"数据概览"改为"行业结构图"
  - 添加页面状态管理 (`activePage`)
  - 点击第一个菜单项时切换到行业结构图页面
  - 菜单项的激活状态会根据当前页面自动更新

### 3. 文件结构
```
Minimalist sidebar component/
├── public/
│   └── 行业结构图.html        # HTML文件（已复制）
├── src/
│   ├── components/
│   │   ├── IndustryTree.tsx   # 行业结构图组件（新建）
│   │   └── SidebarDemo.tsx    # 侧边栏组件（已更新）
│   └── ...
└── ...
```

## 🎯 功能说明

1. **菜单项**: MV菜单的第一个项目显示为"行业结构图"
2. **页面切换**: 点击该菜单项后，内容区域会显示行业结构图
3. **激活状态**: 当显示行业结构图时，菜单项会显示为激活状态（高亮）
4. **加载方式**: 使用iframe加载HTML文件，保持原有功能不变

## 🚀 使用方法

1. **安装依赖**:
   ```bash
   cd "Minimalist sidebar component"
   npm install
   ```

2. **启动开发服务器**:
   ```bash
   npm run dev
   ```

3. **访问应用**:
   - 浏览器会自动打开 (默认端口: 3000)
   - 点击左侧MV菜单
   - 点击第一个菜单项"行业结构图"
   - 行业结构图会在内容区域显示

## 📝 注意事项

- 确保 `public/行业结构图.html` 文件存在
- 行业结构图通过iframe加载，保持了原有的交互功能（展开/收起、排名切换等）
- 如果需要修改行业结构图，直接更新 `public/行业结构图.html` 文件即可

## 🔧 技术细节

- **组件**: React + TypeScript
- **构建工具**: Vite
- **加载方式**: iframe (保持HTML原有功能)
- **状态管理**: React useState
- **路由**: 简单的条件渲染（无路由库）

