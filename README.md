# Creative Writer Portfolio

A professional portfolio template designed for writers, copywriters, and content creators to showcase their work and services.

## 项目类型
Portfolio/Personal Website - 专为写作专业人士设计的个人作品集模板

## 主要功能特性

- **响应式设计** - 完美适配桌面和移动设备
- **现代化界面** - 简洁优雅的设计风格
- **作品展示** - 专业的作品集展示页面
- **服务页面** - 详细的服务介绍和说明
- **博客系统** - 内置博客功能展示写作能力
- **联系表单** - 客户联系和询价表单
- **动画效果** - 流畅的页面切换和滚动动画
- **SEO优化** - 搜索引擎友好的结构

## 技术栈

- **前端框架**: React 19.0
- **构建工具**: Create React App
- **路由管理**: React Router Dom 7.1
- **样式方案**: Bootstrap 5.3 + 自定义CSS
- **动画库**: AOS (Animate On Scroll)
- **轮播组件**: Swiper 11.2
- **开发语言**: JavaScript/JSX
- **数据库集成**: Supabase (已预配置)

## 项目结构

```
src/
├── component/           # 公共组件
│   ├── FixHeader.jsx   # 头部导航
│   ├── Footer.jsx      # 页脚组件
│   ├── Loader.jsx      # 加载动画
│   └── ...
├── pages/              # 页面组件
│   ├── Home.jsx        # 首页
│   ├── About.jsx       # 关于页面
│   ├── Contact.jsx     # 联系页面
│   ├── Services1.jsx   # 服务页面
│   ├── Project1.jsx    # 项目展示
│   └── Blog1.jsx       # 博客页面
├── assets/             # 静态资源
│   ├── images/         # 图片资源
│   ├── css/           # 样式文件
│   └── video/         # 视频文件
├── integrations/       # 第三方集成
│   └── supabase/      # Supabase配置
└── ...
```

## 页面功能

- **首页 (/)**: 主要展示页面，包含个人介绍、技能展示、客户评价
- **关于页 (/About)**: 详细的个人背景和专业经历
- **服务页 (/Services1, /Services2, /Services3)**: 多种服务展示页面
- **作品集 (/Project1, /Project2, /Project3)**: 项目作品展示页面
- **博客页 (/Blog1, /Blog2, /Blog3)**: 博客文章列表和详情页
- **联系页 (/Contact)**: 联系信息和询价表单
- **FAQ (/Faq)**: 常见问题页面

## 快速开始

1. 安装依赖
```bash
npm install
```

2. 启动开发服务器
```bash
npm start
```

3. 构建生产版本
```bash
npm run build
```

## 环境变量配置

如需使用Supabase功能，请在项目根目录创建 `.env` 文件：

```env
REACT_APP_SUPABASE_URL=your_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 自定义说明

- 所有图片资源位于 `src/assets/images/` 目录
- 主要样式文件在 `src/assets/css/style.css`
- 颜色主题和响应式样式在 `src/assets/css/media_query.css`
- 组件样式使用Bootstrap类名和自定义CSS类

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本) 
- Safari (最新版本)
- Edge (最新版本)

## 许可证

此模板仅供学习和个人项目使用。
