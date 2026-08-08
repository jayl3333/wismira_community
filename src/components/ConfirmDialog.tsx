import { AlertTriangle, X } from "lucide-react";

type Props = {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmDialog({ open, title, message, confirmLabel = "确认", danger = true, onConfirm, onCancel }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 p-4" onClick={onCancel}>
      <div className="w-[90vw] max-w-[380px] rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start gap-3">
          <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-full " + (danger ? "bg-red-50 dark:bg-red-900/20 text-red-500" : "bg-blue-50 dark:bg-blue-900/20 text-blue-500")}>
            <AlertTriangle size={20} />
          </span>
          <div className="flex-1 min-w-0">
            <div className="text-[15px] font-semibold text-gray-900 dark:text-gray-100">{title}</div>
            <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">{message}</p>
          </div>
          <button onClick={onCancel} className="shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"><X size={18} /></button>
        </div>
        <div className="mt-5 flex justify-end gap-2">
          <button onClick={onCancel} className="rounded-lg border border-gray-200 dark:border-gray-600 px-4 py-2 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">取消</button>
          <button onClick={onConfirm} className={"rounded-lg px-4 py-2 text-[13px] font-medium text-white transition-colors " + (danger ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600")}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
