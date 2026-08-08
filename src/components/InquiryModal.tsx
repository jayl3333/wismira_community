import { useState } from "react";
import { X, Send } from "lucide-react";
import { useMessageStore } from "../data/MessageStore";

type Props = {
  open: boolean;
  onClose: () => void;
  supplierId: string;
  supplierName: string;
};

/**
 * InquiryModal — consultation form.
 * Submits inquiry WITHOUT exposing supplier contact info.
 * Only mock submit logic; no real backend or IM.
 */
export default function InquiryModal({ open, onClose, supplierId, supplierName }: Props) {
  const [form, setForm] = useState({ userName: "", userEmail: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const { add } = useMessageStore();

  if (!open) return null;

  const canSubmit = form.userName.trim() && form.userEmail.trim() && form.message.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    add({
      id: "msg-" + Date.now(),
      supplierId,
      supplierName,
      userName: form.userName,
      userEmail: form.userEmail,
      content: form.message,
      createdAt: new Date().toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }),
      read: false,
    });
    setSubmitted(true);
  };

  const close = () => {
    onClose();
    setTimeout(() => { setForm({ userName: "", userEmail: "", message: "" }); setSubmitted(false); }, 200);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4" onClick={close}>
      <div className="w-[90vw] max-w-[480px] rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">咨询 {supplierName}</div>
            <div className="mt-1 text-[12px] text-gray-500 dark:text-gray-400">填写需求，供应商将通过邮件与您联系。</div>
          </div>
          <button onClick={close} className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700">
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 flex flex-col items-center py-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600"><Send size={24} /></div>
            <p className="mt-4 text-[14px] font-medium text-gray-900 dark:text-gray-100">咨询已提交</p>
            <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">供应商将尽快与您联系。</p>
            <button onClick={close} className="mt-6 rounded-full bg-blue-500 px-6 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600">完成</button>
          </div>
        ) : (
          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">您的姓名</label>
              <input type="text" value={form.userName} onChange={(e) => setForm({ ...form, userName: e.target.value })} placeholder="请输入姓名" className="w-full rounded-card border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">邮箱地址</label>
              <input type="email" value={form.userEmail} onChange={(e) => setForm({ ...form, userEmail: e.target.value })} placeholder="请输入邮箱" className="w-full rounded-card border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">需求描述</label>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="请描述您的需求（如：数据类型、数量、预算范围、时间要求等）" rows={4} className="w-full resize-none rounded-card border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
            </div>
            <p className="text-[11px] text-gray-400 dark:text-gray-500">您的联系方式仅用于供应商回复，不会公开显示。</p>
            <button type="submit" disabled={!canSubmit} className="w-full rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              提交咨询
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
