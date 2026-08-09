import { useState } from "react";
import { AlertTriangle, Plus, Save, Trash2 } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useToast } from "../../components/Toast";
import { TAG_POOL } from "../../data/tagPool";
import type { TagCategory } from "../../data/tagPool";
import { cbBtn } from "../../components/ui/button";

/** 全局标签管理后台 — 文件路径: src/pages/admin/AdminTags.tsx · Route: #/admin/tags */

export default function AdminTagsPage() {
  const [categories, setCategories] = useState<TagCategory[]>([...TAG_POOL]);
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [newTagName, setNewTagName] = useState("");
  const { toast } = useToast();

  const addTag = (catKey: string) => {
    if (!newTagName.trim()) return;
    setCategories((prev) =>
      prev.map((c) => (c.key === catKey ? { ...c, tags: [...c.tags, newTagName.trim()] } : c)),
    );
    toast("标签已添加 (mock)");
    setNewTagName("");
  };

  const removeTag = (catKey: string, tag: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.key === catKey ? { ...c, tags: c.tags.filter((t) => t !== tag) } : c)),
    );
    toast("标签已删除 (mock)");
  };

  return (
    <AdminLayout active="tags">
      <div className="space-y-5 max-w-3xl">
        <div>
          <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">标签池管理</h2>
          <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">
            管理全局统一标签池，所有页面标签均来源于此。<AlertTriangle size={11} className="mr-1 inline align-[-1px]" />后端需落地：标签CRUD API
          </p>
        </div>
        {categories.map((cat) => (
          <div key={cat.key} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">{cat.label} <span className="text-gray-400 font-normal text-[12px]">({cat.tags.length})</span></h3>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {cat.tags.map((t) => (
                <span key={t} className="inline-flex items-center gap-1 rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-1 text-[11px] font-medium text-gray-700 dark:text-gray-300">
                  {t}
                  <button onClick={() => removeTag(cat.key, t)} className="text-gray-400 hover:text-red-500"><Trash2 size={10} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" value={editingCat === cat.key ? newTagName : ""} onChange={(e) => { setEditingCat(cat.key); setNewTagName(e.target.value); }}
                onFocus={() => setEditingCat(cat.key)}
                placeholder="新标签名称" className="flex-1 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-[12px] outline-none focus:border-blue-500" />
              <button onClick={() => addTag(cat.key)} disabled={!newTagName.trim()}
                className={cbBtn("primary","sm")}>
                <Plus size={13} /> 添加
              </button>
            </div>
          </div>
        ))}
        <div className="rounded-lg border border-dashed border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/20 p-4 text-[12px] text-amber-700 dark:text-amber-400">
          <AlertTriangle size={11} className="mr-1 inline align-[-1px]" />当前为前端 Mock 模式。标签修改仅在当前会话生效，刷新页面后恢复默认。正式上线后需对接标签 CRUD 后端 API，并同步更新所有引用。
        </div>
      </div>
    </AdminLayout>
  );
}
