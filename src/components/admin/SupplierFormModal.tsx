import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";
import { useToast } from "../Toast";
import { TAG_POOL } from "../../data/tagPool";
import type { Supplier, AuditStatus, MediaItem } from "../../types/supplier";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (s: Supplier) => void;
  edit?: Supplier | null;
};

const EMPTY: Supplier = {
  id: "", name: "", logo: "", shortDesc: "", tags: [], auditStatus: "pending",
  contact: "", siteImages: [], dataResourceImages: [], datasets: [],
  serviceDesc: "", capabilityDesc: "", cases: "",
  pvCount: 0, inquiryCount: 0,
};

export default function SupplierFormModal({ open, onClose, onSave, edit }: Props) {
  const { toast } = useToast();
  const [form, setForm] = useState<Supplier>(EMPTY);
  const isEdit = !!edit;
  const allTech = TAG_POOL.find((c) => c.key === "tech")?.tags ?? [];

  useEffect(() => {
    setForm(edit ? { ...edit } : { ...EMPTY, id: "sup-" + Date.now() });
  }, [edit, open]);

  if (!open) return null;

  const canSave = form.name.trim() && form.shortDesc.trim() && form.contact.trim();

  const toggleTag = (t: string) => {
    setForm((f) => ({ ...f, tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    toast(isEdit ? `供应商「${form.name}」已更新` : `供应商「${form.name}」已新增`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/30 p-4 pt-12 overflow-y-auto" onClick={onClose}>
      <div className="w-full max-w-[600px] rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl my-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{isEdit ? "编辑供应商" : "新增供应商"}</div>
            <div className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">{isEdit ? "修改供应商信息" : "填写供应商信息"}</div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            <div className="sm:col-span-3">
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">供应商名称 *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="例如：深蓝数据工场" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">联系邮箱 *</label>
              <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="contact@..." className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">Logo URL</label>
            <input value={form.logo} onChange={(e) => setForm({ ...form, logo: e.target.value })}
              placeholder="https://..." className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">简介 *</label>
            <textarea value={form.shortDesc} onChange={(e) => setForm({ ...form, shortDesc: e.target.value })} rows={2}
              placeholder="一句话描述供应商核心服务" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">服务描述</label>
            <textarea value={form.serviceDesc} onChange={(e) => setForm({ ...form, serviceDesc: e.target.value })} rows={3}
              placeholder="详细描述供应商的服务内容和能力" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">场地能力描述</label>
              <textarea value={form.capabilityDesc} onChange={(e) => setForm({ ...form, capabilityDesc: e.target.value })} rows={2}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">合作案例</label>
              <textarea value={form.cases} onChange={(e) => setForm({ ...form, cases: e.target.value })} rows={2}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">技术标签</label>
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
              {allTech.map((t) => (
                <button key={t} type="button" onClick={() => toggleTag(t)}
                  className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (
                    form.tags.includes(t) ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  )}>{t}</button>
              ))}
            </div>
          </div>

          {!isEdit && (
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">审核状态</label>
              <select value={form.auditStatus} onChange={(e) => setForm({ ...form, auditStatus: e.target.value as AuditStatus })}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none">
                <option value="pending">待审核</option>
                <option value="approved">已通过</option>
              </select>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">取消</button>
            <button type="submit" disabled={!canSave} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"><Save size={14} /> 保存</button>
          </div>
        </form>
      </div>
    </div>
  );
}
