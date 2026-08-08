/** 可配置的快捷链接 — 后台 /admin/links 管理 */

export interface QuickLink {
  id: string;
  title: string;
  url: string;
  icon: string; // emoji
  group: "footer" | "hero" | "home-cta" | "navbar";
  enabled: boolean;
  sort: number;
}

export const MOCK_LINKS: QuickLink[] = [
  { id: "l1", title: "企业名录", url: "#/companies", icon: "🏢", group: "home-cta", enabled: true, sort: 1 },
  { id: "l2", title: "供应商", url: "#/suppliers", icon: "🚛", group: "home-cta", enabled: true, sort: 2 },
  { id: "l3", title: "数据集", url: "#/datasets", icon: "📊", group: "home-cta", enabled: true, sort: 3 },
  { id: "l4", title: "知识库", url: "#/knowledge", icon: "📚", group: "home-cta", enabled: true, sort: 4 },
  { id: "l5", title: "GitHub", url: "https://github.com/jayl3333/prosthetics-hero", icon: "🔗", group: "footer", enabled: true, sort: 1 },
  { id: "l6", title: "关于社区", url: "#/about", icon: "ℹ️", group: "footer", enabled: true, sort: 2 },
  { id: "l7", title: "合规声明", url: "#/compliance", icon: "🛡️", group: "footer", enabled: true, sort: 3 },
];
