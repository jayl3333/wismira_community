<p align="center">
  <img src="./assets/images/wismira-logo.svg" alt="wismira logo" width="80" />
</p>

<h1 align="center">wismira 具身数据社区</h1>

<p align="center">
  面向机器人、具身智能行业的数据协作社区<br/>
  连接数据采购企业、采集供应商、高校科研团队与开发者学生
</p>

<p align="center">
  <a href="https://jayl3333.github.io/prosthetics-hero/" target="_blank">🌐 GitHub Pages 演示</a>
</p>

---

## 一、技术架构

### 1.1 技术栈

| 类别 | 选型 | 说明 |
|---|---|---|
| 语言 | TypeScript 5.6 | 严格模式，零 `any` |
| 框架 | React 18 | 函数组件 + Hooks |
| 构建 | Vite 6 | HMR 热更新 |
| 样式 | Tailwind CSS 3 | 深色/浅色双主题 `darkMode: "class"` |
| 图标 | lucide-react | 轻量 SVG 图标库 |
| 轮播 | swiper | 供应商图片/视频混排 |
| 截图 | html2canvas | 名片导出 |
| 路由 | Hash 路由 | 自研零依赖解析器 `#/path` |
| 部署 | GitHub Pages | gh-pages 分支静态托管 |

### 1.2 目录结构

```
prosthetics-hero/
├── assets/images/wismira-logo.svg    # 平台 LOGO
├── .env.example                      # 环境变量模板
├── deploy.ps1                        # gh-pages 部署脚本
├── tsconfig.json
├── vite.config.ts                    # base: /prosthetics-hero/
│
├── src/
│   ├── types/                        # 全局 TS 类型
│   │   ├── admin.ts                 # 用户角色/权限/认证
│   │   ├── company.ts               # 企业实体
│   │   ├── supplier.ts              # 供应商(含审核/埋点/分享)
│   │   ├── dataset.ts               # 数据集(含版本/授权/BibTeX)
│   │   ├── knowledge.ts             # 知识文章/咨询消息
│   │   ├── qa.ts                    # 问答社区(8分类/追问)
│   │   └── index.ts
│   │
│   ├── data/                         # Mock 数据 + 全局 Store
│   │   ├── tagPool.ts               # 全局统一标签池(6大类80+标签)
│   │   ├── mockCompanies.ts         # 6 家入驻企业
│   │   ├── mockSuppliers.ts         # 5 家供应商(4审核+1待审)
│   │   ├── mockDatasets.ts          # 6 个数据集(含关联+版本)
│   │   ├── mockKnowledge.ts         # 6 篇知识文章(含关联数据集)
│   │   ├── mockMessages.ts          # 5 条咨询消息
│   │   ├── mockQa.ts                # 5 个问答+4 条回答+3 条追问
│   │   ├── mockLinks.ts             # 7 条可配置快捷链接
│   │   ├── SupplierStore.tsx        # 全局供应商状态(审批/编辑/删除)
│   │   ├── CompanyStore.tsx         # 全局企业状态
│   │   ├── DatasetStore.tsx         # 全局数据集状态
│   │   ├── MessageStore.tsx         # 全局消息状态(咨询实时同步)
│   │   └── index.ts
│   │
│   ├── hooks/                        # 自定义 Hooks
│   │   ├── useAuth.tsx              # 认证(5角色+路由守卫+Token过期)
│   │   ├── useDarkMode.ts           # 深浅主题切换
│   │   └── useScrollReveal.ts       # 滚动入场动画
│   │
│   ├── i18n/                         # 国际化预埋
│   │   ├── zh.ts / en.ts / context.tsx
│   │
│   ├── utils/                        # 工具函数
│   │   ├── saveImage.ts             # 图片下载(跨域降级)
│   │   ├── api.ts                   # Mock/API 双模式切换
│   │   └── env.ts                   # 环境变量
│   │
│   ├── components/                   # 可复用组件
│   │   ├── Navbar.tsx               # 导航栏(搜索/语言/主题/登录)
│   │   ├── Footer.tsx               # 页脚(隐私/合规链接)
│   │   ├── Hero.tsx                 # 首页Hero(光晕+统计)
│   │   ├── MarkdownContent.tsx      # Markdown→JSX 渲染器
│   │   ├── MediaCarousel.tsx         # 图片/视频轮播+全屏
│   │   ├── BusinessCard.tsx         # 供应商名片(9:16/16:9)
│   │   ├── ShareModal.tsx           # 名片分享弹窗
│   │   ├── InquiryModal.tsx         # 咨询询价表单
│   │   ├── LoginModal.tsx           # 登录弹窗
│   │   ├── FavoriteButton.tsx       # 收藏按钮
│   │   ├── LikeButton.tsx           # 点赞按钮
│   │   ├── TableOfContents.tsx      # 文章悬浮目录
│   │   ├── ReportButton.tsx         # 举报按钮
│   │   ├── Toast.tsx                # 全局 Toast 通知
│   │   ├── ConfirmDialog.tsx        # 确认对话框
│   │   ├── LoadingSkeleton.tsx      # 骨架屏(4种)
│   │   ├── EmptyState.tsx           # 空状态(4种)
│   │   ├── SafeImage.tsx            # 图片兜底
│   │   ├── CompanyCard.tsx          # 企业卡片
│   │   ├── SupplierCard.tsx         # 供应商卡片
│   │   ├── PageHeader.tsx           # 页面标题
│   │   └── admin/                   # 后台组件
│   │       ├── AdminLayout.tsx      # 后台布局(动态菜单+角色过滤)
│   │       ├── DataTable.tsx        # 通用数据表格
│   │       ├── CompanyFormModal.tsx  # 企业表单弹窗
│   │       ├── SupplierFormModal.tsx # 供应商表单弹窗
│   │       ├── DatasetFormModal.tsx  # 数据集表单弹窗
│   │       └── UserFormModal.tsx    # 用户表单弹窗
│   │
│   ├── pages/                        # 页面组件
│   │   ├── Home.tsx                 # 首页(Swiper+CTA+展示区)
│   │   ├── CompaniesPage.tsx        # 企业列表
│   │   ├── CompanyDetail.tsx        # 企业详情
│   │   ├── SupplierList.tsx         # 供应商列表(仅已审核)
│   │   ├── SupplierDetail.tsx       # 供应商详情(电商布局+5Tab)
│   │   ├── DatasetsPage.tsx         # 数据集列表(多维筛选+对比)
│   │   ├── DatasetDetail.tsx        # 数据集详情(版本+关联文章)
│   │   ├── DatasetCompare.tsx       # 数据集对比(10维度)
│   │   ├── KnowledgePage.tsx        # 知识库列表(置顶+分类)
│   │   ├── KnowledgeDetail.tsx      # 知识详情(Markdown+目录+关联)
│   │   ├── QaListPage.tsx           # 问答列表(8分类+全文搜索)
│   │   ├── QaDetailPage.tsx         # 问答详情(采纳+追问+身份)
│   │   ├── QaAskPage.tsx            # 提问页(Markdown+草稿)
│   │   ├── LoginPage.tsx            # 登录页
│   │   ├── RegisterPage.tsx         # 供应商入驻(场景+硬件)
│   │   ├── ProfilePage.tsx          # 个人中心(4Tab)
│   │   ├── CompliancePage.tsx       # 合规声明
│   │   ├── ForbiddenPage.tsx        # 403 无权限
│   │   └── admin/
│   │       ├── AdminDashboard.tsx    # 仪表盘(管理员/供应商双视图)
│   │       ├── AdminAudit.tsx        # 审核中心(通过/驳回)
│   │       ├── AdminCompany.tsx      # 企业管理CRUD
│   │       ├── AdminSupplierManage.tsx # 供应商管理CRUD
│   │       ├── AdminDatasetManage.tsx  # 数据集管理CRUD
│   │       ├── AdminDatasetMy.tsx    # 供应商自有数据集
│   │       ├── AdminSupplierMe.tsx   # 供应商资料编辑
│   │       ├── AdminAssets.tsx       # 图片资源库(上传/分类)
│   │       ├── AdminUserManage.tsx   # 用户管理
│   │       ├── AdminKnowledge.tsx    # 知识文章管理
│   │       ├── AdminMessages.tsx     # 消息中心(已读/未读)
│   │       ├── AdminTags.tsx         # 标签池管理
│   │       ├── AdminLinks.tsx        # 快捷链接管理
│   │       └── AdminReports.tsx      # 举报工单中心
│   │
│   └── App.tsx                      # 路由入口(30+路由+守卫)
```

---

## 二、前端架构

### 2.1 路由系统（Hash 路由）

自研零依赖 Hash 路由解析器，支持参数化路由、查询字符串、嵌套管理路由。

```
前台 (20 routes):
  #/                         首页
  #/companies                企业列表
  #/company/:id              企业详情
  #/suppliers                供应商列表
  #/supplier/:id             供应商详情
  #/datasets                 数据集列表
  #/dataset/:id              数据集详情
  #/datasets/compare?ids=    数据集对比
  #/knowledge                知识库列表
  #/knowledge/:id            文章详情
  #/qa                       问答列表
  #/qa/ask                   提问
  #/qa/:id                   问答详情
  #/profile                  个人中心
  #/compliance               合规声明
  #/login                    登录
  #/register                 供应商入驻
  #/403                      无权限

后台 (12 routes, /admin/*):
  #/admin/dashboard           仪表盘
  #/admin/audit               审核中心
  #/admin/company             企业管理
  #/admin/supplier-manage     供应商管理
  #/admin/dataset-manage      数据集管理
  #/admin/assets              图片资源库
  #/admin/user-manage         用户管理
  #/admin/supplier-me         我的供应商资料
  #/admin/dataset-my          我的数据集
  #/admin/knowledge           知识管理
  #/admin/message             消息中心
  #/admin/tags                标签管理
  #/admin/links               链接管理
  #/admin/reports             举报工单
```

### 2.2 权限体系（5 角色）

| 角色 | 枚举值 | 前端权限 | 后台访问 |
|---|---|---|---|
| 游客 | `guest` | 浏览前台所有公开内容 | ❌ 跳转登录 |
| 普通用户 | `user` | 浏览+提问+收藏+咨询 | ❌ 跳转 403 |
| 供应商待审核 | `supplier_pending` | 同普通用户，前台不展示 | 🔶 仅 supplier-me |
| 供应商已审核 | `supplier_approved` | 前台展示+消息中心+知识管理 | ✅ dashboard/supplier-me/dataset-my/knowledge/message |
| 管理员 | `admin` | 全部 | ✅ 全部后台 |

**路由守卫** `adminRouteGuard(childRoute, role)` — 前端 UI 拦截，⚠️ 后端必须二次鉴权。

### 2.3 全局状态管理（React Context）

| Store | 路径 | 能力 |
|---|---|---|
| `SupplierStore` | `src/data/SupplierStore.tsx` | 供应商 CRUD + 审核(approve/reject/setStatus) |
| `CompanyStore` | `src/data/CompanyStore.tsx` | 企业 CRUD |
| `DatasetStore` | `src/data/DatasetStore.tsx` | 数据集 CRUD + bySupplier() |
| `MessageStore` | `src/data/MessageStore.tsx` | 咨询消息 add/markRead/markAllRead/unreadCount |
| `AuthProvider` | `src/hooks/useAuth.tsx` | 登录/登出/角色/Token过期 |
| `ToastProvider` | `src/components/Toast.tsx` | 全局通知 |

**数据同步机制**：后台操作 → Store.update() → 所有消费者自动重渲染 → 前台实时同步。

### 2.4 环境切换

```env
# .env
VITE_DATA_MODE=mock    # mock | api
VITE_API_BASE_URL=/api/v1
```

`src/utils/api.ts` 封装 `fetchData/postData/putData/deleteData`，根据模式自动切换 Mock 返回 / 真实请求。

---

## 三、功能模块

### 3.1 企业名录

- 响应式网格列表（PC 4列 / 平板 2列 / 移动 1列）
- 企业详情：Logo + 标签 + 统计 + 官网跳转 + 数据集关联
- 卡片收藏（❤️ 心形按钮，localStorage 持久化）
- 后台 CRUD：新增/编辑表单弹窗 + 删除确认

### 3.2 供应商模块

- 电商式详情页：左轮播（场地/数据分组）+ 右信息面板
- 5 Tab 切换：介绍 / 数据集 / 场地硬件 / 合作案例 / 知识文章
- 咨询询价表单（不暴露联系方式）
- 名片分享：双版式（9:16竖版 / 16:9横版）→ html2canvas 高清导出
- 审核联动：待审核完全隐藏，通过后前台自动展示
- 驳回重提：审核驳回后可修改资料重新提交

### 3.3 数据集模块

- 多维筛选：授权类型 + 数据模态 + 采集硬件 + 业务场景
- 搜索排序：热度 / 样本量 / 名称
- 详情页：版本历史 + 关联文章 + BibTeX 一键复制
- 开源/商业双模式：开源可下载样例，商业仅询价入口
- 资源对比：勾选 2-3 个 → 10 维度横向对比表

### 3.4 知识库

- 文章列表：置顶优先 + 5 分类筛选 + 全文搜索
- Markdown 渲染：标题锚点 / 代码块 / 表格 / 列表
- 文章悬浮目录（TOC 自动提取）
- 点赞 + 评论区 UI 占位
- 关联数据集双向绑定
- 后台知识管理：发布 / 编辑 / 删除

### 3.5 问答社区

- 8 大技术分类：多目标定 / IMU采集 / 触觉手套 / 数据集训练 / 嵌入式驱动 / 仿真迁移 / 硬件搭建 / 其他
- 提问页：Markdown 正文 + 草稿自动保存 + 匿名开关 + 关联绑定
- 列表筛选：分类 + 状态(待回答/已解决) + 排序(最新/最热/最多回答)
- 详情：身份标识(官方/认证厂商/普通用户) + 二级追问 + 采纳置顶
- 关联数据集/文章跳转

### 3.6 供应商入驻

- 三步表单：基本信息 → 主营场景 + 硬件能力 → 提交审核
- 标签均从全局标签池选择
- 提交后角色变为 `supplier_pending`，管理员审核通过后前台展示

### 3.7 消息中心

- 用户提交咨询 → `MessageStore.add()` → 供应商后台实时显示
- 未读红点：侧边栏消息菜单角标 + 列表蓝色标记
- 已读/全部已读操作
- ⚠️ 后端需落地：邮件通知 + 消息回复

### 3.8 个人中心

- 4 Tab：个人信息 / 我的收藏 / 我的咨询 / 浏览记录
- 收藏支持删除
- 咨询历史显示已读/未读状态

### 3.9 后台管理

- 仪表盘：管理员全局数据 + 供应商个人数据
- 审核中心：通过 / 驳回（附理由）
- 全实体 CRUD：企业 / 供应商 / 数据集 / 用户 / 知识文章
- 标签池管理：全局标签增删
- 链接管理：首页/页脚可配置快捷链接
- 举报工单：待处理 / 已处理 / 驳回
- 侧边栏：角色动态菜单 + 折叠 + 移动端抽屉

---

## 四、前端 / 后端边界

| 能力 | 前端状态 | 后端需落地 |
|---|---|---|
| 登录鉴权 | localStorage Mock JWT + 5角色 | 真实 JWT + httpOnly cookie |
| Token 过期 | 2h setTimeout 自动登出 | JWT exp 校验 |
| 供应商审核 | SupplierStore.setStatus() | 数据库 + 邮件通知 |
| 消息中心 | MessageStore 内存 | 数据库 + 邮件推送 |
| 图片上传 | URL.createObjectURL 本地预览 | OSS/CDN + 审核 |
| 数据集下载 | 占位 URL | 真实文件存储 + 权限 |
| 浏览量 | 静态数字 | 埋点 + Redis |
| 咨询表单 | MessageStore.add() | 邮件 + 数据库 |
| 名片截图 | html2canvas 前端 | 无需后端 |
| 二维码 | api.qrserver.com 在线生成 | 可替换自建服务 |
| 路由权限 | adminRouteGuard 前端拦截 | ⚠️ 后端接口必须二次鉴权 |
| 供应商越权 | 前端 supplierId 过滤 | ⚠️ 后端必须校验归属 |

---

## 五、部署

### 5.1 本地开发

```bash
npm install
npm run dev
# → http://localhost:5173/prosthetics-hero/
```

### 5.2 构建

```bash
npm run build
# 产物在 dist/
```

### 5.3 部署到 GitHub Pages

```powershell
.\deploy.ps1
# 自动构建 → 推到 gh-pages 分支
```

### 5.4 重要约束

- ⚠️ **禁止直接修改 gh-pages 分支**，该分支为编译产物
- 所有静态资源使用 `./assets/` 相对路径
- Hash 路由固定 `#/` 前缀
- `vite.config.ts` 中 `base: '/prosthetics-hero/'`

---

## 六、登录演示账号

| 用户名 | 密码 | 角色 |
|---|---|---|
| `admin` | `admin123` | 管理员 |
| `supplier01` | `supplier123` | 供应商（已审核） |
| `supplier_pending` | `123456` | 供应商（待审核） |
| `user01` | `user123` | 普通用户 |
