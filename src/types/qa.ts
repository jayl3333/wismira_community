/** Q&A 问答社区类型 v2 — 文件路径: src/types/qa.ts */

import type { LucideIcon } from "lucide-react";
import { Camera, Radio, Hand, Bot, Plug, RefreshCw, Wrench, MessageSquare } from "lucide-react";

/** 八大技术分类 */
export type QaCategory =
  | "multi-camera"    // 多目相机标定
  | "imu-collection"  // IMU采集
  | "tactile-glove"   // 手部触觉手套
  | "dataset-training" // 数据集训练
  | "embedded-driver"  // 嵌入式驱动研发
  | "sim2real"         // 仿真迁移
  | "hardware-setup"   // 硬件搭建
  | "other";           // 其他

export const QA_CATEGORIES: { key: QaCategory; label: string; icon: LucideIcon }[] = [
  { key: "multi-camera", label: "多目相机标定", icon: Camera },
  { key: "imu-collection", label: "IMU采集", icon: Radio },
  { key: "tactile-glove", label: "手部触觉手套", icon: Hand },
  { key: "dataset-training", label: "数据集训练", icon: Bot },
  { key: "embedded-driver", label: "嵌入式驱动研发", icon: Plug },
  { key: "sim2real", label: "仿真迁移", icon: RefreshCw },
  { key: "hardware-setup", label: "硬件搭建", icon: Wrench },
  { key: "other", label: "其他", icon: MessageSquare },
];

/** 回答者身份标识 */
export type AnswererBadge = "official" | "supplier" | "user";

/** 追问 */
export interface QaFollowUp {
  id: string;
  answerId: string;
  content: string;
  authorId: string;
  authorName: string;
  authorBadge: AnswererBadge;
  createdAt: string;
}

/** 回答 */
export interface QAAnswer {
  id: string;
  questionId: string;
  content: string;
  authorId: string;
  authorName: string;
  authorBadge: AnswererBadge;
  likeCount: number;
  accepted: boolean;
  followUps: QaFollowUp[];
  createdAt: string;
}

/** 问题 */
export interface QAQuestion {
  id: string;
  title: string;
  content: string;           // Markdown 正文
  category: QaCategory;
  tags: string[];
  authorId: string;
  authorName: string;
  anonymous: boolean;        // 匿名（前台隐藏，后台可见）
  relatedDatasetIds: string[];
  relatedArticleIds: string[];
  acceptedAnswerId?: string;
  answerCount: number;
  pvCount: number;
  likeCount: number;
  followCount: number;       // 关注数
  status: "open" | "resolved" | "closed";
  /** 是否精华（管理员标记） */
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

/** 提问草稿 localStorage key: wismira-qa-draft */
export interface QaDraft {
  title: string;
  content: string;
  category: QaCategory | "";
  tags: string[];
  relatedDatasetIds: string[];
  relatedArticleIds: string[];
  anonymous: boolean;
  savedAt: number;
}
