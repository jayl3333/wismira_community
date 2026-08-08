import { useState, useMemo } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import DataTable, { type Column } from "../../components/admin/DataTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import DatasetFormModal from "../../components/admin/DatasetFormModal";
import { useToast } from "../../components/Toast";
import { useDatasetStore } from "../../data/DatasetStore";
import { MOCK_SUPPLIERS } from "../../data/mockSuppliers";
import type { Dataset } from "../../types/dataset";

export default function AdminDatasetManagePage() {
  const { datasets, add, update, remove } = useDatasetStore();
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Dataset | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Dataset | null>(null);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    if (!search.trim()) return datasets;
    const q = search.toLowerCase();
    return datasets.filter((d) => d.name.toLowerCase().includes(q) || d.modalities.some((m) => m.toLowerCase().includes(q)));
  }, [search, datasets]);

  const handleDelete = () => {
    if (deleteTarget) { remove(deleteTarget.id); toast(`已删除「${deleteTarget.name}」`); setDeleteTarget(null); }
  };

  const handleSave = (d: Dataset) => {
    if (editTarget) { update(d); } else { add(d); }
  };

  const cols: Column<Dataset>[] = [
    { key: "name", header: "名称", render: (d) => <span className="font-medium text-gray-900 dark:text-gray-100">{d.name}</span> },
    { key: "supplierId", header: "归属供应商", render: (d) => { const s = MOCK_SUPPLIERS.find((x) => x.id === d.supplierId); return <span className="text-[12px] text-gray-500">{s?.name ?? d.supplierId}</span>; }},
    { key: "license", header: "授权", render: (d) => <span className="text-[12px]">{d.license}</span>, className: "text-center" },
    { key: "sampleCount", header: "样本量", render: (d) => <span>{(d.sampleCount / 10000).toFixed(1)}万</span>, className: "text-right text-gray-500" },
    { key: "actions", header: "操作", render: (d) => (<div className="flex items-center gap-1.5"><a href={"#/dataset/" + d.id} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30"><Eye size={14} /></a><button onClick={() => { setEditTarget(d); setFormOpen(true); }} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30"><Edit size={14} /></button><button onClick={() => setDeleteTarget(d)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><Trash2 size={14} /></button></div>), className: "text-right" },
  ];

  return (
    <AdminLayout active="dataset-manage">
      <DataTable columns={cols} data={filtered} keyField="id" searchValue={search} onSearchChange={setSearch}
        searchPlaceholder="搜索数据集……"
        actions={<button onClick={() => { setEditTarget(null); setFormOpen(true); }} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600"><Plus size={14} /> 新增数据集</button>} />
      <ConfirmDialog open={!!deleteTarget} title="确认删除" message={`确定要删除「${deleteTarget?.name ?? ""}」吗？`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
      <DatasetFormModal open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} edit={editTarget} />
    </AdminLayout>
  );
}
