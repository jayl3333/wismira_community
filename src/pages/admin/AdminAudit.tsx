import { useState } from "react";
import { Check, X, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useSupplierStore } from "../../data/SupplierStore";
import { useToast } from "../../components/Toast";

export default function AdminAuditPage() {
  const { suppliers, approve, reject } = useSupplierStore();
  const { toast } = useToast();
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const pending = suppliers.filter((s) => s.auditStatus === "pending");
  const processed = suppliers.filter((s) => s.auditStatus !== "pending");

  const handleApprove = (id: string) => {
    approve(id);
    const s = suppliers.find((x) => x.id === id);
    toast(`已通过「${s?.name ?? id}」`);
  };

  const handleReject = (id: string) => {
    reject(id);
    const s = suppliers.find((x) => x.id === id);
    toast(`已驳回「${s?.name ?? id}」${rejectReason ? " — " + rejectReason : ""}`);
    setRejectId(null);
    setRejectReason("");
  };

  return (
    <AdminLayout active="audit">
      <div className="space-y-6">
        <div>
          <h2 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-3">
            待审核申请 <span className="text-amber-500">({pending.length})</span>
          </h2>
          {pending.length > 0 ? (
            <div className="space-y-3">
              {pending.map((item) => (
                <div key={item.id} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">{item.name}</div>
                      <div className="mt-1 text-[12px] text-gray-500 dark:text-gray-400">
                        联系邮箱：{item.contact} · 标签：{item.tags.join(" / ")}
                      </div>
                      <div className="mt-1 text-[12px] text-gray-400 dark:text-gray-500">
                        数据集：{item.datasets.length} 个 · 图片：{item.siteImages.length + item.dataResourceImages.length} 张
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a href={"#/supplier/" + item.id} className="p-2 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30" title="预览"><Eye size={16} /></a>
                      <button onClick={() => handleApprove(item.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-green-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-green-600 transition-colors">
                        <Check size={14} /> 通过
                      </button>
                      <button onClick={() => setRejectId(item.id)} className="inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-red-600 transition-colors">
                        <X size={14} /> 驳回
                      </button>
                    </div>
                  </div>

                  {rejectId === item.id && (
                    <div className="mt-3 flex gap-2">
                      <input type="text" value={rejectReason} onChange={(e) => setRejectReason(e.target.value)}
                        placeholder="填写驳回理由……" className="flex-1 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 px-3 py-2 text-[12px] outline-none focus:border-red-500" />
                      <button onClick={() => handleReject(item.id)} className="rounded-lg bg-red-500 px-4 py-2 text-[12px] font-medium text-white hover:bg-red-600">确认驳回</button>
                      <button onClick={() => { setRejectId(null); setRejectReason(""); }} className="rounded-lg border border-gray-200 dark:border-gray-600 px-4 py-2 text-[12px] text-gray-600 dark:text-gray-300">取消</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-200 dark:border-gray-700 px-6 py-10 text-center text-[13px] text-gray-400 dark:text-gray-500">暂无待审核申请</div>
          )}
        </div>

        <div>
          <h2 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-3">已处理 ({processed.length})</h2>
          {processed.length > 0 ? (
            <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                    <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">名称</th>
                    <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">标签</th>
                    <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {processed.map((item) => (
                    <tr key={item.id} className="border-b border-gray-50 dark:border-gray-800/50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <img src={item.logo} alt="" className="h-7 w-7 rounded-lg object-cover bg-gray-100 dark:bg-gray-700" />
                          <span className="text-[13px] font-medium text-gray-900 dark:text-gray-100">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[12px] text-gray-500">{item.tags.slice(0, 3).join(" / ")}</td>
                      <td className="px-4 py-3">
                        <span className={"rounded-full px-2.5 py-0.5 text-[11px] font-medium " + (
                          item.auditStatus === "approved" ? "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" : "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                        )}>
                          {item.auditStatus === "approved" ? "已通过" : "已驳回"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </div>
    </AdminLayout>
  );
}
