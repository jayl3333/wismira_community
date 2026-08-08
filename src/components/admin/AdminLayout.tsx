import { useState } from "react";
import {
  LayoutDashboard, Building2, Truck, Database, Image, Users,
  ChevronLeft, LogOut, Menu, ShieldCheck, FileEdit, ListFilter,
  Mail, BookOpen, Tag, Link2, Flag,
  type LucideIcon,
} from "lucide-react";
import Logo from "../Logo";
import { useAuth } from "../../hooks/useAuth";
import { UserRole, ROLE_LABELS } from "../../types/admin";
import { useMessageStore } from "../../data/MessageStore";

type MenuItem = { key: string; label: string; icon: LucideIcon; href: string; roles: UserRole[]; badge?: boolean };

const ALL_MENUS: MenuItem[] = [
  // 管理员 + 已审核供应商共用
  { key: "dashboard", label: "管理概览", icon: LayoutDashboard, href: "#/admin/dashboard", roles: [UserRole.ADMIN, UserRole.SUPPLIER_APPROVED] },
  // 管理员专属
  { key: "audit", label: "审核中心", icon: ShieldCheck, href: "#/admin/audit", roles: [UserRole.ADMIN] },
  { key: "tags", label: "标签管理", icon: Tag, href: "#/admin/tags", roles: [UserRole.ADMIN] },
  { key: "links", label: "链接管理", icon: Link2, href: "#/admin/links", roles: [UserRole.ADMIN] },
  { key: "reports", label: "举报工单", icon: Flag, href: "#/admin/reports", roles: [UserRole.ADMIN] },
  { key: "company", label: "企业管理", icon: Building2, href: "#/admin/company", roles: [UserRole.ADMIN] },
  { key: "supplier-manage", label: "供应商管理", icon: Truck, href: "#/admin/supplier-manage", roles: [UserRole.ADMIN] },
  { key: "dataset-manage", label: "数据集管理", icon: Database, href: "#/admin/dataset-manage", roles: [UserRole.ADMIN] },
  { key: "assets", label: "图片资源库", icon: Image, href: "#/admin/assets", roles: [UserRole.ADMIN] },
  { key: "user-manage", label: "用户管理", icon: Users, href: "#/admin/user-manage", roles: [UserRole.ADMIN] },
  // 供应商（已审核+待审核）
  { key: "supplier-me", label: "我的供应商资料", icon: FileEdit, href: "#/admin/supplier-me", roles: [UserRole.SUPPLIER_APPROVED, UserRole.SUPPLIER_PENDING] },
  { key: "dataset-my", label: "我的数据集", icon: ListFilter, href: "#/admin/dataset-my", roles: [UserRole.SUPPLIER_APPROVED, UserRole.SUPPLIER_PENDING] },
  // 消息 & 知识（管理员+供应商）
  { key: "message", label: "消息中心", icon: Mail, href: "#/admin/message", roles: [UserRole.ADMIN, UserRole.SUPPLIER_APPROVED], badge: true },
  { key: "knowledge", label: "知识管理", icon: BookOpen, href: "#/admin/knowledge", roles: [UserRole.ADMIN, UserRole.SUPPLIER_APPROVED] },
];

type Props = { active: string; children: React.ReactNode };

export default function AdminLayout({ active, children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, role, logout, mySupplierId } = useAuth();
  const { unreadCount } = useMessageStore();
  const badge = unreadCount(role === "admin" ? undefined : (mySupplierId ?? undefined));

  // 过滤当前角色可看到的菜单
  const visibleMenus = ALL_MENUS.filter((m) => m.roles.includes(role));

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={"fixed inset-y-0 left-0 z-50 w-60 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col transition-transform lg:translate-x-0 lg:static lg:z-auto " + (sidebarOpen ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center gap-2.5 px-4 h-14 border-b border-gray-100 dark:border-gray-800 shrink-0">
          <Logo className="h-6 w-6" />
          <span className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">wismira 后台</span>
          <button onClick={() => setSidebarOpen(false)} className="ml-auto lg:hidden text-gray-400 hover:text-gray-600"><ChevronLeft size={18} /></button>
        </div>

        {/* Role badge */}
        <div className="px-4 py-2.5 border-b border-gray-100 dark:border-gray-800">
          <span className="inline-block rounded-full bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">
            {ROLE_LABELS[role]}
            {mySupplierId && " · #" + mySupplierId}
          </span>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
          {visibleMenus.map((item) => (
            <a key={item.key} href={item.href} onClick={() => setSidebarOpen(false)}
              className={"flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors relative " + (
                active === item.key
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
              )}>
              <item.icon size={18} /> {item.label}
              {item.badge && badge > 0 && (
                <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">{badge}</span>
              )}
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-3 space-y-2 shrink-0">
          <a href="#/" className="flex items-center gap-2 text-[12px] text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
            <LogOut size={14} /> 返回前台
          </a>
          <button onClick={logout} className="flex items-center gap-2 text-[12px] text-red-400 hover:text-red-600 transition-colors">
            <LogOut size={14} /> 退出登录
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center px-4 gap-3 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"><Menu size={20} /></button>
          <span className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">
            {visibleMenus.find((i) => i.key === active)?.label ?? "后台管理"}
          </span>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-[11px] text-gray-400 dark:text-gray-500">
              {user?.username ?? ""} · {ROLE_LABELS[role]}
            </span>
            <div className="h-7 w-7 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-[11px] font-medium text-blue-600 dark:text-blue-400">
              {(user?.username ?? "?").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
