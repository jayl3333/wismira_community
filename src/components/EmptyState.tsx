import { FileQuestion, Search, Inbox, Database } from "lucide-react";

type Props = {
  type?: "no-data" | "no-result" | "empty-inbox" | "not-found";
  title?: string;
  desc?: string;
  action?: React.ReactNode;
};

const DEFAULTS = {
  "no-data": { icon: Database, title: "暂无数据", desc: "该分类下暂无内容，敬请期待后续更新。" },
  "no-result": { icon: Search, title: "无匹配结果", desc: "尝试调整筛选条件或搜索关键词。" },
  "empty-inbox": { icon: Inbox, title: "暂无消息", desc: "当有新的咨询消息时将在此显示。" },
  "not-found": { icon: FileQuestion, title: "页面未找到", desc: "该内容可能已被移除或链接已失效。" },
};

/**
 * EmptyState — 统一空状态兜底组件
 * 文件路径: src/components/EmptyState.tsx
 */
export default function EmptyState({ type = "no-data", title, desc, action }: Props) {
  const d = DEFAULTS[type];
  const Icon = d.icon;
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 mb-4">
        <Icon size={28} />
      </div>
      <p className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">{title ?? d.title}</p>
      <p className="mt-1.5 text-[13px] text-gray-500 dark:text-gray-400 max-w-sm">{desc ?? d.desc}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
