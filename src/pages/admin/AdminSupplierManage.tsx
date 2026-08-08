import { useState, useMemo } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import DataTable, { type Column } from "../../components/admin/DataTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import SupplierFormModal from "../../components/admin/SupplierFormModal";
import { useToast } from "../../components/Toast";
import { useSupplierStore } from "../../data/SupplierStore";
import type { Supplier } from "../../types/supplier";

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  pending: { label: "待审核", cls: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400" },
  approved: { label: "已通过", cls: "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
  rejected: { label: "已驳回", cls: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
};

export default function AdminSupplierManagePage() {
  const { suppliers, remove, add, update } = useSupplierStore();
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Supplier | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Supplier | null>(null);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    if (!search.trim()) return suppliers;
    const q = search.toLowerCase();
    return suppliers.filter((s) => s.name.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q)));
  }, [search, suppliers]);

  const handleDelete = () => {
    if (deleteTarget) { remove(deleteTarget.id); toast(`已删除「${deleteTarget.name}」`); setDeleteTarget(null); }
  };

  const handleSave = (s: Supplier) => {
    if (editTarget) { update(s); }
    else { add(s); }
  };

  const columns: Column<Supplier>[] = [
    { key: "name", header: "名称", render: (s) => (
      <div className="flex items-center gap-2.5"><img src={s.logo} alt="" className="h-7 w-7 rounded-lg object-cover bg-gray-100 dark:bg-gray-700" /><span className="font-medium text-gray-900 dark:text-gray-100">{s.name}</span></div>
    )},
    { key: "tags", header: "标签", render: (s) => (<div className="flex flex-wrap gap-1">{s.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] text-gray-600 dark:text-gray-300">{t}</span>)}</div>) },
    { key: "auditStatus", header: "状态", render: (s) => { const st = STATUS_MAP[s.auditStatus] ?? { label: s.auditStatus, cls: "" }; return <span className={"rounded-full px-2.5 py-0.5 text-[11px] font-medium " + st.cls}>{st.label}</span>; }},
    { key: "pvCount", header: "浏览", render: (s) => <span>{s.pvCount.toLocaleString()}</span>, className: "text-right text-gray-500" },
    { key: "inquiryCount", header: "咨询", render: (s) => <span>{s.inquiryCount}</span>, className: "text-right text-gray-500" },
    { key: "actions", header: "操作", render: (s) => (
      <div className="flex items-center gap-1.5">
        <a href={"#/supplier/" + s.id} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30"><Eye size={14} /></a>
        <button onClick={() => { setEditTarget(s); setFormOpen(true); }} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30"><Edit size={14} /></button>
        <button onClick={() => setDeleteTarget(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><Trash2 size={14} /></button>
      </div>
    ), className: "text-right" },
  ];

  return (
    <AdminLayout active="supplier-manage">
      <DataTable columns={columns} data={filtered} keyField="id" searchValue={search} onSearchChange={setSearch}
        searchPlaceholder="搜索供应商……"
        actions={<button onClick={() => { setEditTarget(null); setFormOpen(true); }} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600 transition-colors"><Plus size={14} /> 新增供应商</button>} />
      <ConfirmDialog open={!!deleteTarget} title="确认删除" message={`确定要删除「${deleteTarget?.name ?? ""}」吗？`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
      <SupplierFormModal open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} edit={editTarget} />
    </AdminLayout>
  );
}
