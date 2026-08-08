import { useState } from "react";
import { X, Save } from "lucide-react";
import { useToast } from "../Toast";
import { UserRole, ROLE_LABELS } from "../../types/admin";

type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (u: { id: string; username: string; role: UserRole; email: string; createAt: string }) => void;
};

const ROLE_OPTS: { value: UserRole; label: string }[] = [
  { value: UserRole.ADMIN, label: ROLE_LABELS[UserRole.ADMIN] },
  { value: UserRole.SUPPLIER_APPROVED, label: ROLE_LABELS[UserRole.SUPPLIER_APPROVED] },
  { value: UserRole.SUPPLIER_PENDING, label: ROLE_LABELS[UserRole.SUPPLIER_PENDING] },
  { value: UserRole.USER, label: ROLE_LABELS[UserRole.USER] },
];

export default function UserFormModal({ open, onClose, onSave }: Props) {
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.USER);

  if (!open) return null;

  const canSave = username.trim() && email.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ id: "u-" + Date.now(), username: username.trim(), role, email: email.trim(), createAt: new Date().toISOString().slice(0, 10) });
    toast(`用户「${username}」已新增`);
    setUsername(""); setEmail(""); setRole(UserRole.USER);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 p-4" onClick={onClose}>
      <div className="w-[90vw] max-w-[400px] rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">新增用户</div>
            <div className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">创建新的平台用户</div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">用户名 *</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)}
              placeholder="输入用户名" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">邮箱 *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">角色</label>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] outline-none">
              {ROLE_OPTS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-lg border border-gray-200 dark:border-gray-600 px-4 py-2.5 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">取消</button>
            <button type="submit" disabled={!canSave} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-4 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"><Save size={14} /> 新增</button>
          </div>
        </form>
      </div>
    </div>
  );
}
