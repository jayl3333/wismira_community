import { useState } from "react";
import { AlertTriangle, BarChart3, BookOpen, Building2, Edit, ExternalLink, Info, Link2, Plus, Save, ShieldCheck, Trash2, Truck, X, type LucideIcon } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useToast } from "../../components/Toast";
import type { QuickLink } from "../../data/mockLinks";
import { MOCK_LINKS } from "../../data/mockLinks";
import { cbBtn } from "../../components/ui/button";

const GROUPS: Record<string, string> = {
  "home-cta": "首页快捷入口", footer: "页脚链接", hero: "Hero按钮", navbar: "导航栏",
};

const ICON_OPTIONS: { name: string; icon: LucideIcon }[] = [
  { name: "Building2", icon: Building2 },
  { name: "Truck", icon: Truck },
  { name: "BarChart3", icon: BarChart3 },
  { name: "BookOpen", icon: BookOpen },
  { name: "Link2", icon: Link2 },
  { name: "Info", icon: Info },
  { name: "ShieldCheck", icon: ShieldCheck },
];

/** 链接管理器 — 文件路径: src/pages/admin/AdminLinks.tsx · Route: #/admin/links */

export default function AdminLinksPage() {
  const [links, setLinks] = useState<QuickLink[]>([...MOCK_LINKS]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<QuickLink>({ id: "", title: "", url: "", icon: Link2, group: "footer", enabled: true, sort: 99 });
  const { toast } = useToast();

  const startAdd = () => {
    setForm({ id: "l-" + Date.now(), title: "", url: "", icon: Link2, group: "footer", enabled: true, sort: links.length + 1 });
    setEditing("__new__");
  };

  const startEdit = (link: QuickLink) => { setForm({ ...link }); setEditing(link.id); };

  const handleSave = () => {
    if (!form.title.trim() || !form.url.trim()) { toast("标题和URL不能为空", "error"); return; }
    if (editing === "__new__") {
      setLinks((p) => [...p, form]);
      toast("链接已新增");
    } else {
      setLinks((p) => p.map((l) => (l.id === editing ? form : l)));
      toast("链接已更新");
    }
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    setLinks((p) => p.filter((l) => l.id !== id));
    toast("链接已删除");
  };

  return (
    <AdminLayout active="links">
      <div className="max-w-4xl">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">快捷链接管理</h2>
            <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">配置全站快捷跳转链接，支持导航栏、首页入口、页脚等位置。<AlertTriangle size={11} className="mr-1 inline align-[-1px]" />后端需落地：链接 CRUD API</p>
          </div>
          <button onClick={startAdd} className={cbBtn("primary","sm")}><Plus size={14} /> 新增链接</button>
        </div>

        {/* Edit form */}
        {editing && (
          <div className="mb-5 rounded-xl border border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-blue-700 dark:text-blue-300">{editing === "__new__" ? "新增链接" : "编辑链接"}</span>
              <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-gray-600"><X size={16} /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-[12px] font-medium">标题 *</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="链接显示文字" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-[13px] outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-medium">URL *</label>
                <input value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })}
                  placeholder="#/path 或 https://..." className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-[13px] outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-medium">图标</label>
                <select value={ICON_OPTIONS.find((o) => o.icon === form.icon)?.name ?? ""} onChange={(e) => setForm({ ...form, icon: ICON_OPTIONS.find((o) => o.name === e.target.value)!.icon })}
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-[13px] outline-none focus:border-blue-500">
                  {ICON_OPTIONS.map((o) => <option key={o.name} value={o.name}>{o.name}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[12px] font-medium">所属分组</label>
                <select value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value as QuickLink["group"] })}
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-[13px] outline-none">
                  {Object.entries(GROUPS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-1.5 text-[12px] font-medium">
                  <input type="checkbox" checked={form.enabled} onChange={(e) => setForm({ ...form, enabled: e.target.checked })} /> 启用
                </label>
              </div>
            </div>
            <button onClick={handleSave} className={cbBtn("primary","sm")}><Save size={13} /> 保存</button>
          </div>
        )}

        {/* Links table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <table className="w-full text-left">
            <thead><tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">图标</th>
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">标题</th>
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">URL</th>
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500">分组</th>
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500 text-center">状态</th>
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase text-gray-500 text-right">操作</th>
            </tr></thead>
            <tbody>
              {links.map((l) => (
                <tr key={l.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                  <td className="px-4 py-3 text-lg"><l.icon size={18} /></td>
                  <td className="px-4 py-3 text-[13px] font-medium text-gray-900 dark:text-gray-100">{l.title}</td>
                  <td className="px-4 py-3 text-[12px] text-gray-500 max-w-[200px] truncate">
                    <a href={l.url} target={l.url.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:text-blue-500 inline-flex items-center gap-1">
                      {l.url} {l.url.startsWith("http") && <ExternalLink size={10} />}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-[12px] text-gray-500">{GROUPS[l.group] ?? l.group}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={"rounded-full px-2 py-0.5 text-[10px] font-medium " + (l.enabled ? "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" : "bg-gray-100 text-gray-400")}>{l.enabled ? "启用" : "禁用"}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => startEdit(l)} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30"><Edit size={13} /></button>
                      <button onClick={() => handleDelete(l.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
