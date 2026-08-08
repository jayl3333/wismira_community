<p align="center">
  <img src="./assets/images/wismira-logo.svg" alt="wismira logo" width="80" />
</p>

<h1 align="center">wismira 具身数据社区</h1>

<p align="center">
  面向机器人、具身智能行业的数据协作社区<br/>
  展示入驻企业、供应商、数据集资源，连接产业各方力量
</p>

<p align="center">
  <a href="https://jayl3333.github.io/prosthetics-hero/" target="_blank">🌐 演示网址（GitHub Pages）</a>
</p>

---

## 技术栈

| 类别 | 选型 |
|---|---|
| 框架 | React 18 + TypeScript 5.6 |
| 构建 | Vite 6 |
| 样式 | Tailwind CSS 3（深色/浅色双主题） |
| 图标 | lucide-react |
| 轮播 | swiper |
| 部署 | GitHub Pages（gh-pages 分支） |

## 功能模块

- **企业名录** — 展示入驻合作企业与科研机构，支持卡片浏览与详情查看
- **供应商** — 数据采集、标注、仿真与场地服务商展示，电商式详情页
- **知识库** — 公开数据集、技术论文、教程与社区讨论
- **后台管理（预埋）** — 路由、类型定义、状态管理占位

## 本地开发

```bash
npm install
npm run dev
```

## 构建与部署

```bash
# 构建
npm run build

# 部署到 gh-pages
.\deploy.ps1
```

## 环境变量

复制 `.env.example` 为 `.env`，根据需要修改：

| 变量 | 说明 | 默认值 |
|---|---|---|
| `VITE_DATA_MODE` | `mock` 使用本地数据；`api` 请求后端接口 | `mock` |
| `VITE_API_BASE_URL` | API 基础路径 | `/api/v1` |

## 项目结构

```
src/
├── types/          # TypeScript 类型定义
├── data/           # Mock 数据
├── utils/          # 工具函数（saveImage, api, env）
├── hooks/          # 自定义 Hooks（useDarkMode）
├── components/     # 可复用组件
├── pages/          # 页面组件
│   └── admin/      # 后台管理占位页面
└── App.tsx         # 路由入口
```
