import { useState } from "react";
import { Mail, MailOpen, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useToast } from "../../components/Toast";
import { useAuth } from "../../hooks/useAuth";
import { MOCK_MESSAGES } from "../../data/mockMessages";
import type { InquiryMessage } from "../../types/knowledge";

/**
 * AdminMessagesPage — 消息中心
 * Route: #/admin/message
 * 供应商查看自己的咨询消息；管理员查看全部
 * 支持标记已读/未读
 */
export default function AdminMessagesPage() {
  const { mySupplierId, role } = useAuth();
  const isAdmin = role === "admin";
  const [messages, setMessages] = useState<InquiryMessage[]>([...MOCK_MESSAGES]);
  const [selected, setSelected] = useState<InquiryMessage | null>(null);
  const { toast } = useToast();

  // 过滤：供应商只看自己的消息
  const filtered = isAdmin
    ? messages
    : messages.filter((m) => m.supplierId === mySupplierId);

  const unreadCount = filtered.filter((m) => !m.read).length;

  const markRead = (id: string) => {
    setMessages((p) => p.map((m) => (m.id === id ? { ...m, read: true } : m)));
  };

  const markAllRead = () => {
    setMessages((p) => p.map((m) => (filtered.some((f) => f.id === m.id) ? { ...m, read: true } : m)));
    toast("已全部标记为已读");
  };

  return (
    <AdminLayout active="message">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">消息中心</h2>
          <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">
            {isAdmin ? "全部供应商的咨询消息" : "用户提交给贵方的咨询消息"} · {unreadCount} 条未读
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-600 px-3.5 py-2 text-[12px] font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
            <MailOpen size={14} /> 全部已读
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Message list */}
        <div className="lg:col-span-1 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
          {filtered.length > 0 ? (
            <div className="divide-y divide-gray-50 dark:divide-gray-800 max-h-[600px] overflow-y-auto">
              {filtered.map((m) => (
                <button
                  key={m.id}
                  onClick={() => { setSelected(m); markRead(m.id); }}
                  className={"w-full text-left px-4 py-3.5 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50 " + (selected?.id === m.id ? "bg-blue-50 dark:bg-blue-900/20" : "") + " " + (!m.read ? "font-semibold" : "")}
                >
                  <div className="flex items-start gap-2.5">
                    {!m.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />}
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] text-gray-900 dark:text-gray-100 truncate">{m.userName} → {m.supplierName}</div>
                      <div className="text-[12px] text-gray-500 dark:text-gray-400 line-clamp-2 mt-0.5">{m.content}</div>
                      <div className="text-[10px] text-gray-400 mt-1">{m.createdAt}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-4 py-14 text-center text-[13px] text-gray-400">暂无咨询消息</div>
          )}
        </div>

        {/* Message detail */}
        <div className="lg:col-span-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 min-h-[300px]">
          {selected ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{selected.userName}</div>
                  <div className="text-[12px] text-gray-500 mt-0.5">{selected.userEmail} · 发送给 {selected.supplierName} · {selected.createdAt}</div>
                </div>
                <span className={"rounded-full px-2.5 py-0.5 text-[11px] font-medium " + (selected.read ? "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" : "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400")}>
                  {selected.read ? "已读" : "未读"}
                </span>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-800 p-4 text-[14px] leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {selected.content}
              </div>
              <div className="mt-4 flex gap-2">
                <a href={"#/supplier/" + selected.supplierId} className="inline-flex items-center gap-1.5 text-[12px] text-blue-500 hover:underline"><Eye size={13} /> 查看供应商主页</a>
              </div>
              {/* ⚠️ 回复功能由后端邮件系统接管，前端仅做消息展示 */}
              <p className="mt-4 text-[11px] text-gray-400 dark:text-gray-500">⚠️ 回复功能由后端邮件系统接管，前端仅做消息展示。</p>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-[13px] text-gray-400 dark:text-gray-500">
              {filtered.length > 0 ? "← 选择一条消息查看详情" : "暂无咨询消息"}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
