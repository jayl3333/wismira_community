import { useState } from "react";
import { AlertTriangle, Check, Eye, X } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useToast } from "../../components/Toast";

type Report = { id: string; type: string; targetName: string; reason: string; reporter: string; status: "pending" | "resolved" | "dismissed"; createdAt: string };

const MOCK_REPORTS: Report[] = [
  { id: "r1", type: "数据集", targetName: "双臂操作抓取数据集 v3", reason: "数据描述与实际内容不符", reporter: "匿名用户", status: "pending", createdAt: "2026-08-08" },
  { id: "r2", type: "供应商", targetName: "某供应商", reason: "联系方式无法接通，疑似虚假入驻", reporter: "user01", status: "pending", createdAt: "2026-08-07" },
  { id: "r3", type: "文章", targetName: "Sim2Real迁移方法论", reason: "文章中包含广告推广链接", reporter: "匿名用户", status: "resolved", createdAt: "2026-08-05" },
];

/** 举报工单中心 — 文件路径: src/pages/admin/AdminReports.tsx · Route: #/admin/reports */
export default function AdminReportsPage() {
  const [reports, setReports] = useState<Report[]>([...MOCK_REPORTS]);
  const [selected, setSelected] = useState<Report | null>(null);
  const { toast } = useToast();

  const resolve = (id: string) => {
    setReports((p) => p.map((r) => (r.id === id ? { ...r, status: "resolved" } : r)));
    toast("工单已处理");
  };
  const dismiss = (id: string) => {
    setReports((p) => p.map((r) => (r.id === id ? { ...r, status: "dismissed" } : r)));
    toast("工单已驳回");
  };

  const pendingCount = reports.filter((r) => r.status === "pending").length;

  return (
    <AdminLayout active="reports">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">举报工单中心</h2>
          <p className="text-[12px] text-gray-500 mt-0.5">{pendingCount} 条待处理 · <AlertTriangle size={11} className="mr-1 inline align-[-1px]" />后端需落地：举报CRUD + 通知 + 审核流程</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
          <div className="divide-y divide-gray-50 dark:divide-gray-800 max-h-[500px] overflow-y-auto">
            {reports.map((r) => (
              <button key={r.id} onClick={() => setSelected(r)}
                className={"w-full text-left px-4 py-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50 " + (selected?.id === r.id ? "bg-blue-50 dark:bg-blue-900/20" : "")}>
                <div className="flex items-center gap-2">
                  <span className={"h-2 w-2 rounded-full shrink-0 " + (r.status === "pending" ? "bg-amber-500" : r.status === "resolved" ? "bg-green-500" : "bg-gray-400")} />
                  <span className="text-[13px] font-medium text-gray-900 dark:text-gray-100 truncate">{r.targetName}</span>
                </div>
                <div className="mt-1 text-[11px] text-gray-500">{r.type} · {r.reporter} · {r.createdAt}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 min-h-[300px]">
          {selected ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{selected.targetName}</div>
                  <div className="text-[12px] text-gray-500 mt-0.5">{selected.type} · 举报人：{selected.reporter} · {selected.createdAt}</div>
                </div>
                <span className={"rounded-full px-2.5 py-0.5 text-[11px] font-medium " + (selected.status === "pending" ? "bg-amber-50 text-amber-600" : selected.status === "resolved" ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500")}>
                  {selected.status === "pending" ? "待处理" : selected.status === "resolved" ? "已处理" : "已驳回"}
                </span>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-800 p-4 text-[14px] text-gray-700 dark:text-gray-300 mb-4">
                <div className="text-[11px] text-gray-400 mb-1">举报理由：</div>
                {selected.reason}
              </div>
              {selected.status === "pending" && (
                <div className="flex gap-2">
                  <button onClick={() => resolve(selected.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-green-500 px-4 py-2 text-[12px] font-medium text-white hover:bg-green-600"><Check size={14} /> 标记已处理</button>
                  <button onClick={() => dismiss(selected.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-4 py-2 text-[12px] font-medium text-white hover:bg-red-600"><X size={14} /> 驳回</button>
                </div>
              )}
              <p className="mt-4 text-[11px] text-gray-400"><AlertTriangle size={11} className="mr-1 inline align-[-1px]" />后端需落地：处理结果通知举报人 + 关联实体下架/警告</p>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-[13px] text-gray-400">← 选择工单查看详情</div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
