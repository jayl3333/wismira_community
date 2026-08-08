import { useState, useRef } from "react";
import { Upload, Trash2, Copy, Search } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../components/Toast";

type MockAsset = { id: string; url: string; filename: string; category: string; size: number; uploadedAt: string; refs: number };

const INITIAL_ASSETS: MockAsset[] = [
  { id: "a1", url: "https://placehold.co/200x200/0d9488/fff?text=Logo1", filename: "supplier-logo-001.png", category: "supplier-logo", size: 48_200, uploadedAt: "2026-08-01", refs: 1 },
  { id: "a2", url: "https://placehold.co/200x200/2563eb/fff?text=Site1", filename: "site-photo-001.jpg", category: "supplier-site", size: 245_600, uploadedAt: "2026-07-28", refs: 2 },
  { id: "a3", url: "https://placehold.co/200x200/9333ea/fff?text=Data1", filename: "data-sample-001.png", category: "supplier-data", size: 182_300, uploadedAt: "2026-07-25", refs: 1 },
  { id: "a4", url: "https://placehold.co/200x200/ea580c/fff?text=Company", filename: "company-logo-agibot.png", category: "company-logo", size: 32_100, uploadedAt: "2026-07-20", refs: 1 },
  { id: "a5", url: "https://placehold.co/200x200/16a34a/fff?text=DS1", filename: "dataset-sample-001.jpg", category: "dataset-sample", size: 312_000, uploadedAt: "2026-07-15", refs: 3 },
  { id: "a6", url: "https://placehold.co/200x200/db2777/fff?text=Gen", filename: "general-banner.png", category: "general", size: 89_500, uploadedAt: "2026-07-10", refs: 0 },
];

const CAT_LABELS: Record<string, string> = {
  "supplier-site": "供应商场地", "supplier-data": "供应商数据", "supplier-logo": "供应商Logo",
  "company-logo": "企业Logo", "dataset-sample": "数据集样例", "general": "通用",
};

export default function AdminAssetsPage() {
  const [assets, setAssets] = useState<MockAsset[]>(INITIAL_ASSETS);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<MockAsset | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const filtered = assets.filter((a) => {
    if (search && !a.filename.toLowerCase().includes(search.toLowerCase())) return false;
    if (catFilter && a.category !== catFilter) return false;
    return true;
  });

  const categories = [...new Set(assets.map((a) => a.category))];

  const handleUpload = () => {
    fileRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newAsset: MockAsset = {
        id: "a" + Date.now(),
        url: URL.createObjectURL(file),
        filename: file.name,
        category: "general",
        size: file.size,
        uploadedAt: new Date().toISOString().slice(0, 10),
        refs: 0,
      };
      setAssets((prev) => [newAsset, ...prev]);
      toast(`已上传「${file.name}」(本地预览)`);
    }
    // reset
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleDelete = () => {
    if (deleteTarget) {
      setAssets((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      toast(`已删除「${deleteTarget.filename}」(mock)`);
      setDeleteTarget(null);
    }
  };

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url).then(() => toast("链接已复制")).catch(() => toast("复制失败", "error"));
  };

  return (
    <AdminLayout active="assets">
      <input ref={fileRef} type="file" accept="image/*,video/*" onChange={handleFileChange} className="hidden" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索文件名……"
              className="w-48 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 pl-9 pr-3 py-2 text-[13px] outline-none focus:border-blue-500" />
          </div>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-[12px] outline-none">
            <option value="">全部分类</option>
            {categories.map((c) => (<option key={c} value={c}>{CAT_LABELS[c] ?? c}</option>))}
          </select>
        </div>
        <button onClick={handleUpload} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600 transition-colors">
          <Upload size={14} /> 上传图片
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filtered.map((asset) => (
          <div key={asset.id} className="group rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden hover:shadow-soft transition-shadow">
            <div className="aspect-square bg-gray-100 dark:bg-gray-800 relative">
              <img src={asset.url} alt={asset.filename} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex gap-1.5">
                  <button onClick={() => handleCopy(asset.url)} className="p-2 rounded-full bg-white/90 text-gray-700 hover:bg-white transition-colors" title="复制链接"><Copy size={14} /></button>
                  <button onClick={() => setDeleteTarget(asset)} className="p-2 rounded-full bg-white/90 text-red-500 hover:bg-white transition-colors" title="删除"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
            <div className="p-3">
              <div className="text-[12px] font-medium text-gray-900 dark:text-gray-100 truncate">{asset.filename}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[11px] text-gray-400">{CAT_LABELS[asset.category] ?? asset.category}</span>
                <span className="text-[11px] text-gray-400">{(asset.size / 1024).toFixed(0)} KB</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <span className="text-[10px] text-gray-400">{asset.uploadedAt}</span>
                <span className="text-[10px] text-gray-400">{asset.refs} 引用</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <div className="text-center py-14 text-[13px] text-gray-400 dark:text-gray-500">无匹配图片</div>}

      <ConfirmDialog open={!!deleteTarget} title="确认删除" message={`确定要删除「${deleteTarget?.filename ?? ""}」吗？(mock)`}
        onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </AdminLayout>
  );
}
