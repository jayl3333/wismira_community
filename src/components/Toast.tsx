import { useEffect, useState, useCallback, createContext, useContext, type ReactNode } from "react";
import { Check, AlertCircle, X } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastCtx {
  toast: (msg: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastCtx>({ toast: () => {} });

let _nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((message: string, type: ToastType = "success") => {
    const id = ++_nextId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 2500);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container — fixed bottom-center */}
      <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={"pointer-events-auto flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium shadow-lg animate-[toast-in_0.25s_ease-out] " + (
              t.type === "success" ? "bg-green-600 text-white" :
              t.type === "error" ? "bg-red-600 text-white" :
              "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
            )}
          >
            {t.type === "success" ? <Check size={14} /> : t.type === "error" ? <AlertCircle size={14} /> : null}
            {t.message}
            <button onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))} className="ml-1 opacity-60 hover:opacity-100">
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
      <style>{`@keyframes toast-in { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }`}</style>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
