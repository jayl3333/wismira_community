import { TrendingUp, Users, Database, Eye, MessageCircle, FileText } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useAuth } from "../../hooks/useAuth";
import { useSupplierStore, useApprovedSuppliers } from "../../data/SupplierStore";
import { useCompanyStore } from "../../data/CompanyStore";
import { useDatasetStore } from "../../data/DatasetStore";
import { UserRole } from "../../types/admin";

export default function AdminDashboardPage() {
  const { role, mySupplierId } = useAuth();
  const isAdmin = role === UserRole.ADMIN;
  const { suppliers } = useSupplierStore();
  const { companies } = useCompanyStore();
  const { datasets } = useDatasetStore();
  const approved = useApprovedSuppliers();
  const mySupplier = suppliers.find((s) => s.id === mySupplierId);
  const myDatasets = datasets.filter((d) => d.supplierId === mySupplierId);
  const pendingCount = suppliers.filter((s) => s.auditStatus === "pending").length;

  // Admin stats
  const adminStats = [
    { label: "供应商总数", value: suppliers.length, icon: Users, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/30" },
    { label: "待审核", value: pendingCount, icon: Eye, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-900/30" },
    { label: "入驻企业", value: companies.length, icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/30" },
    { label: "数据集", value: datasets.length, icon: Database, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/30" },
  ];

  // Supplier stats
  const supplierStats = mySupplier ? [
    { label: "我的数据集", value: myDatasets.length, icon: Database, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/30" },
    { label: "页面浏览", value: mySupplier.pvCount, icon: Eye, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/30" },
    { label: "咨询消息", value: mySupplier.inquiryCount, icon: MessageCircle, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/30" },
    { label: "审核状态", value: mySupplier.auditStatus === "approved" ? "已通过" : "审核中", icon: FileText, color: mySupplier.auditStatus === "approved" ? "text-green-500" : "text-amber-500", bg: mySupplier.auditStatus === "approved" ? "bg-green-50 dark:bg-green-900/30" : "bg-amber-50 dark:bg-amber-900/30" },
  ] : [];

  const stats = isAdmin ? adminStats : supplierStats;

  return (
    <AdminLayout active="dashboard">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-gray-500 dark:text-gray-400">{s.label}</span>
                <span className={"flex h-8 w-8 items-center justify-center rounded-lg " + s.bg + " " + s.color}><Icon size={16} /></span>
              </div>
              <div className="mt-2 text-[1.75rem] font-bold text-gray-900 dark:text-gray-100 tabular-nums">
                {typeof s.value === "number" ? s.value.toLocaleString() : s.value}
              </div>
            </div>
          );
        })}
      </div>

      {isAdmin ? (
        /* Admin view */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent suppliers */}
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">供应商咨询热度</h3>
              <a href="#/admin/supplier-manage" className="text-[11px] text-blue-500 hover:underline">查看全部</a>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-50 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                  <th className="px-5 py-2 text-[11px] font-semibold uppercase text-gray-500">供应商</th>
                  <th className="px-5 py-2 text-[11px] font-semibold uppercase text-gray-500 text-center">浏览</th>
                  <th className="px-5 py-2 text-[11px] font-semibold uppercase text-gray-500 text-center">咨询</th>
                </tr>
              </thead>
              <tbody>
                {approved.sort((a, b) => b.pvCount - a.pvCount).slice(0, 5).map((s) => (
                  <tr key={s.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                    <td className="px-5 py-2.5 text-[13px] font-medium text-gray-900 dark:text-gray-100">{s.name}</td>
                    <td className="px-5 py-2.5 text-[12px] text-gray-500 text-center">{s.pvCount.toLocaleString()}</td>
                    <td className="px-5 py-2.5 text-[12px] text-gray-500 text-center">{s.inquiryCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Recent datasets */}
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">热门数据集</h3>
              <a href="#/admin/dataset-manage" className="text-[11px] text-blue-500 hover:underline">查看全部</a>
            </div>
            <div className="divide-y divide-gray-50 dark:divide-gray-800">
              {datasets.sort((a, b) => b.pvCount - a.pvCount).slice(0, 5).map((ds, idx) => (
                <div key={ds.id} className="flex items-center gap-3 px-5 py-2.5">
                  <span className="text-[11px] font-bold text-gray-400 w-4">{idx + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-medium text-gray-900 dark:text-gray-100 truncate">{ds.name}</div>
                  </div>
                  <span className="text-[11px] text-gray-400"><Eye size={13} className="inline" /> {ds.pvCount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pending audit CTA */}
          {pendingCount > 0 && (
            <div className="lg:col-span-2 rounded-xl border border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/20 p-5 flex items-center justify-between">
              <div>
                <div className="text-[14px] font-semibold text-amber-700 dark:text-amber-400">有 {pendingCount} 个待审核供应商</div>
                <div className="text-[12px] text-amber-600 dark:text-amber-500 mt-1">请前往审核中心处理入驻申请。</div>
              </div>
              <a href="#/admin/audit" className="shrink-0 rounded-lg bg-amber-500 px-4 py-2 text-[12px] font-medium text-white hover:bg-amber-600 transition-colors">前往审核 →</a>
            </div>
          )}
        </div>
      ) : (
        /* Supplier view */
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
            <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-3">快捷操作</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a href="#/admin/supplier-me" className="flex items-center gap-3 rounded-lg border border-gray-100 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-500"><FileText size={16} /></span>
                <span className="text-[13px] font-medium text-gray-900 dark:text-gray-100">编辑我的资料</span>
              </a>
              <a href="#/admin/dataset-my" className="flex items-center gap-3 rounded-lg border border-gray-100 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-500"><Database size={16} /></span>
                <span className="text-[13px] font-medium text-gray-900 dark:text-gray-100">管理我的数据集</span>
              </a>
              <a href={"#/supplier/" + (mySupplierId ?? "")} className="flex items-center gap-3 rounded-lg border border-gray-100 dark:border-gray-700 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-500"><Eye size={16} /></span>
                <span className="text-[13px] font-medium text-gray-900 dark:text-gray-100">预览我的前台页面</span>
              </a>
            </div>
          </div>

          {/* My datasets list */}
          {myDatasets.length > 0 && (
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-gray-100 dark:border-gray-800">
                <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">我的数据集 ({myDatasets.length})</h3>
              </div>
              <div className="divide-y divide-gray-50 dark:divide-gray-800">
                {myDatasets.map((ds) => (
                  <div key={ds.id} className="flex items-center gap-3 px-5 py-2.5">
                    <span className="flex-1 text-[13px] text-gray-900 dark:text-gray-100 truncate">{ds.name}</span>
                    <span className="text-[11px] text-gray-400">{(ds.sampleCount / 10000).toFixed(1)}万样本</span>
                    <a href={"#/dataset/" + ds.id} className="text-[11px] text-blue-500 hover:underline">查看</a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
