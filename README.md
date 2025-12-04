# COSMOS 个人网站

这是一个基于 Next.js 14 构建的现代化个人网站，采用深色主题设计，完全响应式布局。

## 技术栈

- **框架**: Next.js 14
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **部署**: Vercel (推荐)

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 运行开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看网站。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
个人网站3/
├── app/
│   ├── layout.tsx      # 根布局
│   ├── page.tsx        # 首页
│   └── globals.css     # 全局样式
├── public/             # 静态资源
├── package.json        # 依赖配置
├── tailwind.config.js  # Tailwind 配置
├── tsconfig.json       # TypeScript 配置
└── next.config.js      # Next.js 配置
```

## 功能特性

- ✅ 深色主题设计
- ✅ 完全响应式布局
- ✅ 现代化 UI 组件
- ✅ 流畅的动画效果
- ✅ SEO 优化
- ✅ 性能优化

## 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 自动部署完成

### 其他部署方式

项目可以部署到任何支持 Node.js 的平台，如：
- Netlify
- AWS Amplify
- Railway
- 自托管服务器

## 自定义

### 修改颜色主题

编辑 `app/globals.css` 和 `tailwind.config.js` 来自定义颜色方案。

### 添加内容

编辑 `app/page.tsx` 来修改页面内容和布局。

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

MIT License

# my-cosmos-portfolio
