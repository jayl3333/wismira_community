import type { LucideIcon } from "lucide-react";
import { Building2, Truck, BarChart3, BookOpen, Link2, Info, ShieldCheck } from "lucide-react";

/** 可配置的快捷链接 — 后台 /admin/links 管理 */

export interface QuickLink {
  id: string;
  title: string;
  url: string;
  icon: LucideIcon;
  group: "footer" | "hero" | "home-cta" | "navbar";
  enabled: boolean;
  sort: number;
}

export const MOCK_LINKS: QuickLink[] = [
  { id: "l1", title: "企业名录", url: "#/companies", icon: Building2, group: "home-cta", enabled: true, sort: 1 },
  { id: "l2", title: "供应商", url: "#/suppliers", icon: Truck, group: "home-cta", enabled: true, sort: 2 },
  { id: "l3", title: "数据集", url: "#/datasets", icon: BarChart3, group: "home-cta", enabled: true, sort: 3 },
  { id: "l4", title: "知识库", url: "#/knowledge", icon: BookOpen, group: "home-cta", enabled: true, sort: 4 },
  { id: "l5", title: "GitHub", url: "https://github.com/jayl3333/prosthetics-hero", icon: Link2, group: "footer", enabled: true, sort: 1 },
  { id: "l6", title: "关于社区", url: "#/about", icon: Info, group: "footer", enabled: true, sort: 2 },
  { id: "l7", title: "合规声明", url: "#/compliance", icon: ShieldCheck, group: "footer", enabled: true, sort: 3 },
];
