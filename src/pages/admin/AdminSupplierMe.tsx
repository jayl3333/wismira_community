import { useState } from "react";
import { Save } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useAuth } from "../../hooks/useAuth";
import { useSupplierStore } from "../../data/SupplierStore";
import { useToast } from "../../components/Toast";
import { RefreshCw } from "lucide-react";
import { TAG_POOL } from "../../data/tagPool";

export default function AdminSupplierMePage() {
  const { mySupplierId, role } = useAuth();
  const { suppliers, update, setStatus } = useSupplierStore();
  const supplier = suppliers.find((s) => s.id === mySupplierId);
  const { toast } = useToast();

  const handleResubmit = () => {
    if (!supplier) return;
    setStatus(supplier.id, "pending");
    toast("已重新提交审核，请等待管理员审核");
  };
  const allTechTags = TAG_POOL.find((c) => c.key === "tech")?.tags ?? [];

  const [form, setForm] = useState({
    name: supplier?.name ?? "",
    shortDesc: supplier?.shortDesc ?? "",
    tags: supplier?.tags ?? [] as string[],
    serviceDesc: supplier?.serviceDesc ?? "",
  });
  const [saved, setSaved] = useState(false);

  if (!supplier) {
    return (
      <AdminLayout active="supplier-me">
        <div className="text-center py-14 text-[13px] text-gray-400">未绑定供应商账号</div>
      </AdminLayout>
    );
  }

  const toggleTag = (t: string) => {
    setForm((f) => ({ ...f, tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t] }));
  };

  return (
    <AdminLayout active="supplier-me">
      <div className="max-w-2xl">
        {supplier.auditStatus === "pending" && (
          <div className="mb-5 rounded-xl border border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/20 p-4 text-[13px] text-amber-700 dark:text-amber-400">
            ⚠️ 你的供应商账号正在审核中。审核通过后，你的供应商页面将在社区前台展示。
          </div>
        )}
        {supplier.auditStatus === "rejected" && (
          <div className="mb-5 rounded-xl border border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20 p-4">
            <div className="text-[13px] font-medium text-red-700 dark:text-red-400">你的供应商申请已被驳回</div>
            <p className="mt-1 text-[12px] text-red-600 dark:text-red-500">请修改资料后重新提交审核。</p>
            <button onClick={handleResubmit} className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-4 py-2 text-[12px] font-medium text-white hover:bg-red-600 transition-colors">
              <RefreshCw size={13} /> 重新提交审核
            </button>
          </div>
        )}

        <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
          <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">我的供应商资料</h2>
          <p className="text-[12px] text-gray-500">供应商 ID：{supplier.id} · 浏览 {supplier.pvCount} · 咨询 {supplier.inquiryCount}</p>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">供应商名称</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">简介</label>
            <textarea value={form.shortDesc} onChange={(e) => setForm({ ...form, shortDesc: e.target.value })} rows={2}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">技术标签</label>
            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
              {allTechTags.map((t) => (
                <button key={t} type="button" onClick={() => toggleTag(t)}
                  className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (
                    form.tags.includes(t) ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  )}>{t}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">服务描述</label>
            <textarea value={form.serviceDesc} onChange={(e) => setForm({ ...form, serviceDesc: e.target.value })} rows={4}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
          </div>

          <button onClick={() => {
            if (!supplier) return;
            update({ ...supplier, name: form.name, shortDesc: form.shortDesc, tags: form.tags, serviceDesc: form.serviceDesc });
            toast("供应商资料已保存，前台已同步更新");
            setSaved(true); setTimeout(() => setSaved(false), 2000);
          }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 transition-colors">
            <Save size={14} /> {saved ? "已保存 ✓" : "保存修改"}
          </button>
        </div>

        {/* Images placeholder */}
        <div className="mt-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-3">场地图片 & 数据资源轮播图</h3>
          <p className="text-[12px] text-gray-400 dark:text-gray-500">图片上传功能将在后端 OSS 对接后开放，当前仅展示已有图片。</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {supplier.siteImages.map((m, i) => (
              <div key={i} className="h-20 w-28 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                <img src={m.url} alt={m.alt ?? ""} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
