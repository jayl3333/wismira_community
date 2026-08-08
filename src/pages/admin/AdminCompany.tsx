import { useState, useMemo } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import DataTable, { type Column } from "../../components/admin/DataTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import CompanyFormModal from "../../components/admin/CompanyFormModal";
import { useToast } from "../../components/Toast";
import { useCompanyStore } from "../../data/CompanyStore";
import type { Company } from "../../types/company";

export default function AdminCompanyPage() {
  const { companies, add, update, remove } = useCompanyStore();
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Company | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Company | null>(null);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    if (!search.trim()) return companies;
    const q = search.toLowerCase();
    return companies.filter((c) => c.name.toLowerCase().includes(q) || c.tags.some((t) => t.toLowerCase().includes(q)));
  }, [search, companies]);

  const handleDelete = () => {
    if (deleteTarget) { remove(deleteTarget.id); toast(`已删除「${deleteTarget.name}」`); setDeleteTarget(null); }
  };

  const handleSave = (c: Company) => {
    if (editTarget) { update(c); } else { add(c); }
  };

  const cols: Column<Company>[] = [
    { key: "name", header: "企业名称", render: (c) => (<div className="flex items-center gap-2.5"><img src={c.logo} alt="" className="h-8 w-8 rounded-lg object-cover bg-gray-100 dark:bg-gray-700" /><span className="font-medium text-gray-900 dark:text-gray-100">{c.name}</span></div>) },
    { key: "tags", header: "标签", render: (c) => (<div className="flex flex-wrap gap-1">{c.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] text-gray-600 dark:text-gray-300">{t}</span>)}</div>) },
    { key: "datasetCount", header: "数据集", render: (c) => <span className="text-gray-600">{c.datasetCount} 个</span>, className: "text-center" },
    { key: "projectCount", header: "合作项目", render: (c) => <span className="text-gray-600">{c.projectCount} 个</span>, className: "text-center" },
    { key: "actions", header: "操作", render: (c) => (<div className="flex items-center gap-1.5"><a href={"#/company/" + c.id} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30"><Eye size={14} /></a><button onClick={() => { setEditTarget(c); setFormOpen(true); }} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30"><Edit size={14} /></button><button onClick={() => setDeleteTarget(c)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><Trash2 size={14} /></button></div>), className: "text-right" },
  ];

  return (
    <AdminLayout active="company">
      <DataTable columns={cols} data={filtered} keyField="id" searchValue={search} onSearchChange={setSearch}
        searchPlaceholder="搜索企业名称或标签……"
        actions={<button onClick={() => { setEditTarget(null); setFormOpen(true); }} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600"><Plus size={14} /> 新增企业</button>} />
      <ConfirmDialog open={!!deleteTarget} title="确认删除" message={`确定要删除「${deleteTarget?.name ?? ""}」吗？`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
      <CompanyFormModal open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} edit={editTarget} />
    </AdminLayout>
  );
}
