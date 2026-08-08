/** 知识文章实体 — 管理员或已审核供应商可发布 */
export interface KnowledgeArticle {
  id: string;
  /** 标题 */
  title: string;
  /** 摘要（列表页展示） */
  summary: string;
  /** 正文内容（Markdown 或纯文本） */
  content: string;
  /** 作者用户 ID → WismiraUser.id */
  authorId: string;
  /** 作者显示名称 */
  authorName: string;
  /** 关联供应商 ID（供应商发布的文章绑定自己的 supplier）*/
  supplierId?: string;
  /** 分类 */
  category: "dataset" | "paper" | "tutorial" | "case-study" | "news";
  /** 标签（全局标签池） */
  tags: string[];
  /** 封面图 URL */
  coverUrl: string;
  /** 发布时间 */
  publishedAt: string;
  /** 浏览量 */
  pvCount: number;
  /** 外链（可选，指向原文） */
  externalUrl?: string;
}

/** 分类标签 */
export const ARTICLE_CATEGORIES: { key: KnowledgeArticle["category"]; label: string }[] = [
  { key: "dataset", label: "数据集" },
  { key: "paper", label: "技术论文" },
  { key: "tutorial", label: "教程" },
  { key: "case-study", label: "案例研究" },
  { key: "news", label: "行业资讯" },
];

/** 消息实体 — 用户提交的咨询询价 */
export interface InquiryMessage {
  id: string;
  /** 目标供应商 ID */
  supplierId: string;
  /** 供应商名称（冗余，方便展示） */
  supplierName: string;
  /** 咨询用户姓名 */
  userName: string;
  /** 咨询用户邮箱 */
  userEmail: string;
  /** 咨询内容 */
  content: string;
  /** 提交时间 */
  createdAt: string;
  /** 是否已读 */
  read: boolean;
}
