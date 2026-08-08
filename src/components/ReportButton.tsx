import { Flag } from "lucide-react";

type Props = {
  /** What type of entity is being reported */
  entityType: "supplier" | "dataset" | "company";
  /** Entity ID */
  entityId: string;
};

/**
 * ReportButton — UI placeholder for reporting content.
 * No real backend; clicking logs to console and shows a placeholder message.
 */
export default function ReportButton({ entityType, entityId }: Props) {
  const handleReport = () => {
    const label =
      entityType === "supplier" ? "供应商" :
      entityType === "dataset" ? "数据集" : "企业";
    console.log(`[mock] Report ${label} #${entityId}`);
    alert(`举报功能暂未开放。\n\n目标：${label} ID=${entityId}\n请通过关于页面联系社区管理员。`);
  };

  return (
    <button
      onClick={handleReport}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-colors"
      title="举报"
    >
      <Flag size={14} />
      举报
    </button>
  );
}
