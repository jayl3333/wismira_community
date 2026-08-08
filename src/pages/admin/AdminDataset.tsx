import { useState, useMemo } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import DataTable, { type Column } from "../../components/admin/DataTable";
import { MOCK_DATASETS } from "../../data/mockDatasets";
import { MOCK_SUPPLIERS } from "../../data/mockSuppliers";
import type { Dataset } from "../../types/dataset";

export default function AdminDatasetPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return MOCK_DATASETS;
    const q = search.toLowerCase();
    return MOCK_DATASETS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.shortDesc.toLowerCase().includes(q) ||
        d.modalities.some((m) => m.toLowerCase().includes(q)),
    );
  }, [search]);

  const columns: Column<Dataset>[] = [
    { key: "name", header: "数据集名称", render: (d) => (
      <span className="font-medium text-gray-900 dark:text-gray-100">{d.name}</span>
    )},
    { key: "supplier", header: "归属供应商", render: (d) => {
      const s = MOCK_SUPPLIERS.find((x) => x.id === d.supplierId);
      return <span className="text-gray-600 dark:text-gray-400 text-[12px]">{s?.name ?? d.supplierId}</span>;
    }},
    { key: "modalities", header: "模态", render: (d) => (
      <div className="flex flex-wrap gap-1">
        {d.modalities.slice(0, 2).map((m) => (
          <span key={m} className="rounded-full bg-purple-50 dark:bg-purple-900/30 px-2 py-0.5 text-[10px] font-medium text-purple-600 dark:text-purple-400">{m}</span>
        ))}
        {d.modalities.length > 2 && <span className="text-[10px] text-gray-400">+{d.modalities.length - 2}</span>}
      </div>
    )},
    { key: "license", header: "授权", render: (d) => {
      const m: Record<string, string> = { open: "开源", commercial: "商业", academic: "学术", custom: "定制" };
      return <span className="text-[12px] text-gray-600 dark:text-gray-400">{m[d.license] ?? d.license}</span>;
    }, className: "text-center"},
    { key: "sampleCount", header: "样本量", render: (d) => (
      <span className="text-gray-500">{(d.sampleCount / 10000).toFixed(1)}万</span>
    ), className: "text-right"},
    { key: "pvCount", header: "浏览", render: (d) => (
      <span className="text-gray-500">{d.pvCount.toLocaleString()}</span>
    ), className: "text-right"},
    { key: "actions", header: "操作", render: (d) => (
      <div className="flex items-center gap-1.5">
        <a href={`#/dataset/${d.id}`} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors" title="预览"><Eye size={14} /></a>
        <button className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30 transition-colors" title="编辑"><Edit size={14} /></button>
        <button className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors" title="删除"><Trash2 size={14} /></button>
      </div>
    ), className: "text-right"},
  ];

  return (
    <AdminLayout active="dataset">
      <DataTable
        columns={columns}
        data={filtered}
        keyField="id"
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="搜索数据集名称、模态……"
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600 transition-colors">
            <Plus size={14} /> 新增数据集
          </button>
        }
      />
    </AdminLayout>
  );
}
