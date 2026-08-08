import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import ConfirmDialog from "../../components/ConfirmDialog";
import UserFormModal from "../../components/admin/UserFormModal";
import { useToast } from "../../components/Toast";
import { UserRole, ROLE_LABELS } from "../../types/admin";

type MockUser = { id: string; username: string; role: UserRole; email: string; createAt: string };

const INITIAL_USERS: MockUser[] = [
  { id: "u-001", username: "admin", role: UserRole.ADMIN, email: "admin@wismira.example", createAt: "2026-06-01" },
  { id: "u-002", username: "supplier01", role: UserRole.SUPPLIER_APPROVED, email: "supplier@deepblue.example", createAt: "2026-06-15" },
  { id: "u-003", username: "supplier02", role: UserRole.SUPPLIER_APPROVED, email: "supplier@jimu.example", createAt: "2026-07-01" },
  { id: "u-004", username: "supplier_pending", role: UserRole.SUPPLIER_PENDING, email: "pending@example.com", createAt: "2026-08-05" },
  { id: "u-005", username: "user01", role: UserRole.USER, email: "user@example.com", createAt: "2026-06-20" },
];

const ROLE_COLORS: Record<string, string> = {
  [UserRole.ADMIN]: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  [UserRole.SUPPLIER_APPROVED]: "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  [UserRole.SUPPLIER_PENDING]: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  [UserRole.USER]: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
};

export default function AdminUserManagePage() {
  const [users, setUsers] = useState<MockUser[]>(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<MockUser | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const { toast } = useToast();

  const filtered = users.filter((u) => !search || u.username.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = () => {
    if (deleteTarget) { setUsers((p) => p.filter((u) => u.id !== deleteTarget.id)); toast(`已删除用户「${deleteTarget.username}」`); setDeleteTarget(null); }
  };

  const handleSave = (u: MockUser) => { setUsers((p) => [u, ...p]); };

  return (
    <AdminLayout active="user-manage">
      <div className="flex items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-xs">
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索用户名……"
            className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-900 pl-3 pr-3 py-2 text-[13px] outline-none focus:border-blue-500" />
        </div>
        <button onClick={() => setFormOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600 transition-colors"><Plus size={14} /> 新增用户</button>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <table className="w-full text-left">
          <thead><tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50"><th className="px-4 py-3 text-[11px] font-semibold uppercase text-gray-500">用户名</th><th className="px-4 py-3 text-[11px] font-semibold uppercase text-gray-500">邮箱</th><th className="px-4 py-3 text-[11px] font-semibold uppercase text-gray-500">角色</th><th className="px-4 py-3 text-[11px] font-semibold uppercase text-gray-500">注册时间</th><th className="px-4 py-3 text-[11px] font-semibold uppercase text-gray-500 text-right">操作</th></tr></thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30">
                <td className="px-4 py-3 text-[13px] font-medium text-gray-900 dark:text-gray-100">{u.username}</td>
                <td className="px-4 py-3 text-[12px] text-gray-500">{u.email}</td>
                <td className="px-4 py-3"><span className={"rounded-full px-2.5 py-0.5 text-[11px] font-medium " + (ROLE_COLORS[u.role] ?? "")}>{ROLE_LABELS[u.role]}</span></td>
                <td className="px-4 py-3 text-[12px] text-gray-500">{u.createAt}</td>
                <td className="px-4 py-3 text-right"><button onClick={() => setDeleteTarget(u)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><Trash2 size={14} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog open={!!deleteTarget} title="确认删除" message={`确定要删除用户「${deleteTarget?.username ?? ""}」吗？`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
      <UserFormModal open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} />
    </AdminLayout>
  );
}
