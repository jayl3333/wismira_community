/** 知识文章实体 — 管理员或已审核供应商可发布 */
export interface KnowledgeArticle {
  id: string;
  title: string;
  summary: string;
  /** 正文内容（Markdown） */
  content: string;
  /** 作者用户 ID → WismiraUser.id */
  authorId: string;
  /** 作者显示名称 */
  authorName: string;
  /** 关联供应商 ID（供应商发布的文章绑定自己的 supplier）*/
  supplierId?: string;
  /** 关联的数据集 ID 列表（双向关联） */
  relatedDatasetIds: string[];
  /** 是否置顶（管理员可设置） */
  pinned: boolean;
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
  supplierId: string;
  supplierName: string;
  userName: string;
  userEmail: string;
  content: string;
  createdAt: string;
  read: boolean;
}
