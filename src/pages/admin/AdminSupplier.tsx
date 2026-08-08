import { useState, useMemo } from "react";
import { Plus, Edit, Trash2, Check, X, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import DataTable, { type Column } from "../../components/admin/DataTable";
import { MOCK_SUPPLIERS } from "../../data/mockSuppliers";
import type { Supplier, AuditStatus } from "../../types/supplier";

const STATUS_MAP: Record<AuditStatus, { label: string; cls: string }> = {
  pending:  { label: "待审核", cls: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400" },
  approved: { label: "已通过", cls: "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
  rejected: { label: "已驳回", cls: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
};

export default function AdminSupplierPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return MOCK_SUPPLIERS;
    const q = search.toLowerCase();
    return MOCK_SUPPLIERS.filter(
      (s) => s.name.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [search]);

  const columns: Column<Supplier>[] = [
    { key: "name", header: "供应商名称", render: (s) => (
      <div className="flex items-center gap-2.5">
        <img src={s.logo} alt="" className="h-8 w-8 rounded-lg object-cover bg-gray-100 dark:bg-gray-700" />
        <span className="font-medium text-gray-900 dark:text-gray-100">{s.name}</span>
      </div>
    )},
    { key: "tags", header: "标签", render: (s) => (
      <div className="flex flex-wrap gap-1">
        {s.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[11px] text-gray-600 dark:text-gray-300">{t}</span>
        ))}
      </div>
    )},
    { key: "datasets", header: "数据集", render: (s) => (
      <span className="text-gray-600 dark:text-gray-400">{s.datasets.length} 个</span>
    ), className: "text-center"},
    { key: "auditStatus", header: "审核状态", render: (s) => {
      const st = STATUS_MAP[s.auditStatus];
      return <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${st.cls}`}>{st.label}</span>;
    }},
    { key: "pvCount", header: "浏览量", render: (s) => (
      <span className="text-gray-500">{s.pvCount.toLocaleString()}</span>
    ), className: "text-right"},
    { key: "actions", header: "操作", render: (s) => (
      <div className="flex items-center gap-1.5">
        <a href={`#/supplier/${s.id}`} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors" title="预览"><Eye size={14} /></a>
        <button className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 transition-colors" title="编辑"><Edit size={14} /></button>
        {s.auditStatus === "pending" && (
          <>
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors" title="通过"><Check size={14} /></button>
            <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors" title="驳回"><X size={14} /></button>
          </>
        )}
        <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors" title="删除"><Trash2 size={14} /></button>
      </div>
    ), className: "text-right"},
  ];

  return (
    <AdminLayout active="supplier">
      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="搜索供应商名称或标签……"
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600 transition-colors">
            <Plus size={14} /> 新增供应商
          </button>
        }
      />
    </AdminLayout>
  );
}
