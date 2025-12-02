# AI-First App

使用 AI-First 编码规范构建的 Next.js 项目。

## ⚠️ 重要：开发前必读

**使用 AI 开发此项目前，请先让 AI 阅读：**

```
AI-FIRST-CODING-GUIDE.md
```

这份文档包含了本项目的核心编码规范，AI 必须按照这些规则协作开发。

## 快速开始

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## 项目特点

- **功能内聚**: 200-500 行功能放一个文件
- **扁平结构**: 目录深度 ≤ 3 层
- **类型就近**: 类型定义在使用处
- **渐进式**: 从简单开始，需要再拆

## 目录结构

```
├── AI-FIRST-CODING-GUIDE.md  # 👈 AI 开发必读
├── src/
│   ├── app/
│   │   ├── page.tsx          # 首页
│   │   ├── layout.tsx        # 布局
│   │   └── globals.css       # 全局样式
│   ├── user.tsx              # 用户功能 (含 API 请求)
│   ├── todo.tsx              # 待办功能 (含本地状态)
│   ├── product.tsx           # 商品功能 (含列表/详情)
│   ├── api.tsx               # API 工具封装
│   └── shared.tsx            # 共享工具函数
```

## 示例功能

本模板包含以下示例：

### 1. 用户管理 (`user.tsx`)
- CRUD 操作
- API 请求封装
- 表单处理
- 错误处理

### 2. 待办事项 (`todo.tsx`)
- 本地状态管理
- 列表渲染
- 交互逻辑

### 3. 商品模块 (`product.tsx`)
- 列表 + 详情
- 数据加载状态
- API 集成

### 4. API 工具 (`api.tsx`)
- fetch 封装
- 错误处理
- 类型安全

## AI 协作最佳实践

1. **新功能**: 先问 AI "这个功能放哪个文件？"
2. **重构**: 文件 > 500 行再拆分
3. **复用**: 逻辑用 3 次才抽取到 shared.tsx
4. **类型**: 优先在使用处定义，复用 ≥ 3 次才抽取

## 详细规范

完整的 AI-First 编码规范请阅读：`AI-FIRST-CODING-GUIDE.md`

