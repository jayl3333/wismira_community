import { useState } from "react";
import { AlertTriangle, ArrowLeft, Building2, Clock, Database, Heart, MessageSquare, Trash2, User } from "lucide-react";
import { useSupplierStore } from "../data/SupplierStore";
import { useDatasetStore } from "../data/DatasetStore";
import { MOCK_MESSAGES } from "../data/mockMessages";

type TabKey = "profile" | "favorites" | "inquiries" | "history";

const MOCK_USER = { id: "user-001", name: "张三", email: "zhangsan@example.com", avatar: "", role: "user" as const, favoriteSuppliers: ["sup-001", "sup-003"], favoriteDatasets: ["ds-001", "ds-004", "ds-006"], createdAt: "2026-06-15" };

const MOCK_HISTORY = [
  { type: "dataset", id: "ds-001", name: "双臂操作抓取数据集 v3", time: "2026-08-08 15:30" },
  { type: "supplier", id: "sup-003", name: "万象仿真平台", time: "2026-08-08 14:20" },
  { type: "article", id: "ka-003", name: "具身智能评测基准综述", time: "2026-08-08 10:15" },
  { type: "dataset", id: "ds-004", name: "大规模抓取仿真数据集", time: "2026-08-07 16:45" },
  { type: "supplier", id: "sup-001", name: "深蓝数据工场", time: "2026-08-07 09:00" },
];

type Props = { onBack: () => void };

/** 个人中心 4Tab — 文件路径: src/pages/ProfilePage.tsx · Route: #/profile */
export default function ProfilePage({ onBack }: Props) {
  const [tab, setTab] = useState<TabKey>("profile");
  const { suppliers } = useSupplierStore();
  const { datasets } = useDatasetStore();
  const myMessages = MOCK_MESSAGES.filter((m) => m.supplierId === "sup-001");

  const favs = [
    ...MOCK_USER.favoriteSuppliers.map((id) => { const s = suppliers.find((x) => x.id === id); return { type: "supplier" as const, id, name: s?.name ?? id, time: "2026-07-20" }; }),
    ...MOCK_USER.favoriteDatasets.map((id) => { const d = datasets.find((x) => x.id === id); return { type: "dataset" as const, id, name: d?.name ?? id, time: "2026-08-01" }; }),
  ];

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "profile", label: "个人信息", icon: <User size={15} /> },
    { key: "favorites", label: "我的收藏", icon: <Heart size={15} /> },
    { key: "inquiries", label: "我的咨询", icon: <MessageSquare size={15} /> },
    { key: "history", label: "浏览记录", icon: <Clock size={15} /> },
  ];

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors mb-6">
          <ArrowLeft size={16} /> 返回首页
        </button>

        {/* Profile header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xl font-bold">
            {MOCK_USER.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100">{MOCK_USER.name}</h1>
            <p className="text-[13px] text-gray-500 dark:text-gray-400">{MOCK_USER.email}</p>
            <span className="mt-1 inline-block rounded-full bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">普通用户</span>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-700 mb-6">
          {tabs.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={"flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-3 text-[13px] font-medium transition-colors " + (tab === t.key ? "border-blue-500 text-blue-500" : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200")}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="max-w-2xl">
          {tab === "profile" && (
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 space-y-4">
              <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">基本信息</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="mb-1 block text-[12px] font-medium text-gray-500">用户名</label>
                  <input defaultValue={MOCK_USER.name} className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2.5 text-[13px] outline-none focus:border-blue-500" disabled /></div>
                <div><label className="mb-1 block text-[12px] font-medium text-gray-500">邮箱</label>
                  <input defaultValue={MOCK_USER.email} className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2.5 text-[13px] outline-none focus:border-blue-500" disabled /></div>
              </div>
              <p className="text-[11px] text-gray-400"><AlertTriangle size={11} className="mr-1 inline align-[-1px]" />个人信息修改功能在后端用户系统落地后开放。</p>
            </div>
          )}

          {tab === "favorites" && (
            <div className="space-y-2">
              {favs.length > 0 ? favs.map((f, i) => (
                <a key={i} href={"#/" + (f.type === "supplier" ? "supplier" : "dataset") + "/" + f.id}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 hover:shadow-soft transition-shadow">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-500">{f.type === "supplier" ? <Building2 size={16} /> : <Database size={16} />}</span>
                  <div className="flex-1 min-w-0"><div className="text-[13px] font-medium text-gray-900 dark:text-gray-100 truncate">{f.name}</div><div className="text-[11px] text-gray-400">{f.type === "supplier" ? "供应商" : "数据集"} · {f.time}</div></div>
                  <button className="p-1.5 text-gray-400 hover:text-red-500" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}><Trash2 size={14} /></button>
                </a>
              )) : <div className="text-center py-14 text-[13px] text-gray-400">暂无收藏</div>}
            </div>
          )}

          {tab === "inquiries" && (
            <div className="space-y-2">
              {myMessages.length > 0 ? myMessages.map((m) => (
                <div key={m.id} className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
                  <div className="flex items-center justify-between mb-1"><span className="text-[13px] font-medium text-gray-900 dark:text-gray-100">发给：{m.supplierName}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${m.read ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"}`}>{m.read ? "已读" : "未读"}</span></div>
                  <p className="text-[12px] text-gray-500 line-clamp-2">{m.content}</p>
                  <div className="mt-2 text-[10px] text-gray-400">{m.createdAt}</div>
                </div>
              )) : <div className="text-center py-14 text-[13px] text-gray-400">暂无咨询记录</div>}
            </div>
          )}

          {tab === "history" && (
            <div className="space-y-2">
              {MOCK_HISTORY.map((h, i) => {
                const typeMap: Record<string, string> = { dataset: "#/dataset/", supplier: "#/supplier/", article: "#/knowledge/" };
                const typeLabel: Record<string, string> = { dataset: "数据集", supplier: "供应商", article: "文章" };
                return (
                  <a key={i} href={typeMap[h.type] + h.id} className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 hover:shadow-soft transition-shadow">
                    <span className="w-14 shrink-0 rounded bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] text-center text-gray-500">{typeLabel[h.type]}</span>
                    <span className="flex-1 text-[13px] text-gray-900 dark:text-gray-100 truncate">{h.name}</span>
                    <span className="text-[11px] text-gray-400 shrink-0">{h.time}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
