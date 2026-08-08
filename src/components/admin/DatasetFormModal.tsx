import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";
import { useToast } from "../Toast";
import { TAG_POOL } from "../../data/tagPool";
import type { Dataset, DataModality, DatasetLicense } from "../../types/dataset";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (d: Dataset) => void;
  edit?: Dataset | null;
  fixedSupplierId?: string;
};

const EMPTY: Dataset = {
  id: "", supplierId: "", name: "", shortDesc: "", detail: "",
  modalities: [], hardware: [], sampleCount: 0, sampleMedia: [],
  license: "open", bibtex: "", tags: [], scenarioTags: [], pvCount: 0,
};

const LICENSE_OPTS: { value: DatasetLicense; label: string }[] = [
  { value: "open", label: "🔓 开源" }, { value: "academic", label: "🎓 学术" },
  { value: "commercial", label: "💰 商业" }, { value: "custom", label: "📝 定制" },
];

export default function DatasetFormModal({ open, onClose, onSave, edit, fixedSupplierId }: Props) {
  const { toast } = useToast();
  const [form, setForm] = useState<Dataset>(EMPTY);
  const isEdit = !!edit;
  const modalityOpts = TAG_POOL.find((c) => c.key === "modality")?.tags ?? [];
  const hardwareOpts = TAG_POOL.find((c) => c.key === "hardware")?.tags ?? [];
  const scenarioOpts = TAG_POOL.find((c) => c.key === "scenario")?.tags ?? [];

  useEffect(() => {
    const base = edit ? { ...edit } : { ...EMPTY, id: "ds-" + Date.now(), supplierId: fixedSupplierId ?? "" };
    setForm(base);
  }, [edit, open, fixedSupplierId]);

  if (!open) return null;

  const canSave = form.name.trim() && form.shortDesc.trim() && form.supplierId.trim();

  const toggleArr = (field: "modalities" | "hardware" | "scenarioTags", val: string) => {
    setForm((f) => ({ ...f, [field]: (f[field] as string[]).includes(val) ? (f[field] as string[]).filter((x: string) => x !== val) : [...(f[field] as string[]), val] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    toast(isEdit ? `数据集「${form.name}」已更新` : `数据集「${form.name}」已新增`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/30 p-4 pt-12 overflow-y-auto" onClick={onClose}>
      <div className="w-full max-w-[600px] rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl my-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{isEdit ? "编辑数据集" : "新增数据集"}</div>
            <div className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">填写数据集元信息</div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">数据集名称 *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="例如：双臂操作抓取数据集 v3" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">归属供应商 ID *</label>
              <input value={form.supplierId} onChange={(e) => setForm({ ...form, supplierId: e.target.value })}
                placeholder="sup-001" disabled={!!fixedSupplierId}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 disabled:opacity-50" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">授权类型</label>
              <select value={form.license} onChange={(e) => setForm({ ...form, license: e.target.value as DatasetLicense })}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none">
                {LICENSE_OPTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">简介 *</label>
            <textarea value={form.shortDesc} onChange={(e) => setForm({ ...form, shortDesc: e.target.value })} rows={2}
              placeholder="一句话描述数据集内容" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">详细介绍</label>
            <textarea value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} rows={3}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500 resize-none" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">样本数量</label>
              <input type="number" value={form.sampleCount} onChange={(e) => setForm({ ...form, sampleCount: +e.target.value })}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">帧率 (fps)</label>
              <input type="number" value={form.frameRate ?? ""} onChange={(e) => setForm({ ...form, frameRate: e.target.value ? +e.target.value : undefined })}
                placeholder="可选" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">时长 (秒)</label>
              <input type="number" value={form.durationSec ?? ""} onChange={(e) => setForm({ ...form, durationSec: e.target.value ? +e.target.value : undefined })}
                placeholder="可选" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">数据模态</label>
            <div className="flex flex-wrap gap-1.5">{modalityOpts.map((t) => (
              <button key={t} type="button" onClick={() => toggleArr("modalities", t)}
                className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (form.modalities.includes(t as DataModality) ? "bg-purple-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>{t}</button>
            ))}</div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">采集硬件</label>
            <div className="flex flex-wrap gap-1.5">{hardwareOpts.map((t) => (
              <button key={t} type="button" onClick={() => toggleArr("hardware", t)}
                className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (form.hardware.includes(t) ? "bg-teal-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>{t}</button>
            ))}</div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">业务场景</label>
            <div className="flex flex-wrap gap-1.5">{scenarioOpts.map((t) => (
              <button key={t} type="button" onClick={() => toggleArr("scenarioTags", t)}
                className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (form.scenarioTags.includes(t) ? "bg-amber-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>{t}</button>
            ))}</div>
          </div>

          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">BibTeX 引用</label>
            <textarea value={form.bibtex} onChange={(e) => setForm({ ...form, bibtex: e.target.value })} rows={3}
              placeholder="@dataset{...}" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[11px] font-mono outline-none focus:border-blue-500 resize-none" />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">取消</button>
            <button type="submit" disabled={!canSave} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"><Save size={14} /> 保存</button>
          </div>
        </form>
      </div>
    </div>
  );
}
