import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";
import { UserRole, type AuthStore, type WismiraUser, type RoutePermission, type GuardResult } from "../types/admin";

// ═══════════════════════════════════════════════════════
// Mock 用户数据库
// ═══════════════════════════════════════════════════════

interface MockCredential {
  password: string;
  user: WismiraUser;
}

const MOCK_USERS: Record<string, MockCredential> = {
  admin: {
    password: "admin123",
    user: { id: "u-001", username: "admin", email: "admin@wismira.example", role: UserRole.ADMIN, createAt: Date.now() },
  },
  supplier01: {
    password: "supplier123",
    user: { id: "u-002", username: "supplier01", email: "supplier@deepblue.example", role: UserRole.SUPPLIER_APPROVED, supplierId: "sup-001", createAt: Date.now() },
  },
  supplier02: {
    password: "supplier123",
    user: { id: "u-003", username: "supplier02", email: "supplier@jimu.example", role: UserRole.SUPPLIER_APPROVED, supplierId: "sup-002", createAt: Date.now() },
  },
  supplier_pending: {
    password: "123456",
    user: { id: "u-004", username: "supplier_pending", email: "pending@example.com", role: UserRole.SUPPLIER_PENDING, supplierId: "sup-005", createAt: Date.now() },
  },
  user01: {
    password: "user123",
    user: { id: "u-005", username: "user01", email: "user@example.com", role: UserRole.USER, createAt: Date.now() },
  },
};

// ═══════════════════════════════════════════════════════
// 路由权限表
// ═══════════════════════════════════════════════════════

export const ADMIN_ROUTE_PERMISSIONS: RoutePermission[] = [
  { path: "dashboard", allowRoles: [UserRole.ADMIN, UserRole.SUPPLIER_APPROVED] },
  { path: "audit", allowRoles: [UserRole.ADMIN] },
  { path: "company", allowRoles: [UserRole.ADMIN] },
  { path: "supplier-manage", allowRoles: [UserRole.ADMIN] },
  { path: "dataset-manage", allowRoles: [UserRole.ADMIN] },
  { path: "assets", allowRoles: [UserRole.ADMIN] },
  { path: "user-manage", allowRoles: [UserRole.ADMIN] },
  { path: "supplier-me", allowRoles: [UserRole.SUPPLIER_APPROVED, UserRole.SUPPLIER_PENDING, UserRole.ADMIN] },
  { path: "dataset-my", allowRoles: [UserRole.SUPPLIER_APPROVED, UserRole.SUPPLIER_PENDING, UserRole.ADMIN] },
  { path: "knowledge", allowRoles: [UserRole.ADMIN, UserRole.SUPPLIER_APPROVED] },
  { path: "message", allowRoles: [UserRole.ADMIN, UserRole.SUPPLIER_APPROVED] },
  { path: "tags", allowRoles: [UserRole.ADMIN] },
  { path: "links", allowRoles: [UserRole.ADMIN] },
  { path: "reports", allowRoles: [UserRole.ADMIN] },
];

// ⚠️ Token 过期模拟：登录后 2 小时自动登出（后端需用真实 JWT expiry）
const TOKEN_TTL_MS = 2 * 60 * 60 * 1000;

/**
 * 后台路由守卫
 * @returns null = 放行；{ redirectTo } = 需跳转
 */
export function adminRouteGuard(
  childRoute: string,
  role: UserRole,
): GuardResult {
  // 未登录 → 跳转登录
  if (role === UserRole.GUEST) {
    return { allowed: false, redirectTo: "/admin/login", reason: "未登录" };
  }

  // 普通用户 → 无后台权限
  if (role === UserRole.USER) {
    return { allowed: false, redirectTo: "/403", reason: "普通用户无权访问后台" };
  }

  // 待审核供应商 → 仅可访问 supplier-me
  if (role === UserRole.SUPPLIER_PENDING) {
    const allowed = ["supplier-me"];
    if (!allowed.includes(childRoute)) {
      return { allowed: false, redirectTo: "/403", reason: "待审核供应商仅可查看我的资料，审核通过后解锁更多功能" };
    }
  }

  // 已审核供应商 → 可访问 supplier-me, dataset-my, dashboard, knowledge, message
  // ⚠️ 后端必须校验 supplierId 归属，防止越权访问其他供应商数据
  if (role === UserRole.SUPPLIER_APPROVED) {
    const allowed = ["supplier-me", "dataset-my", "dashboard", "knowledge", "message"];
    if (!allowed.includes(childRoute)) {
      return { allowed: false, redirectTo: "/403", reason: "供应商仅可管理自己的内容" };
    }
  }

  // 管理员 → 全部放行
  if (role === UserRole.ADMIN) {
    return { allowed: true };
  }

  return { allowed: false, redirectTo: "/403", reason: "未知角色" };
}

// ═══════════════════════════════════════════════════════
// Auth Context
// ═══════════════════════════════════════════════════════

interface AuthContextValue {
  store: AuthStore;
  user: WismiraUser | null;
  isLoggedIn: boolean;
  role: UserRole;
  login: (username: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  /** 更新供应商审核状态（mock — admin audit操作） */
  updateSupplierStatus: (targetUserId: string, newRole: UserRole) => void;
  /** 获取当前供应商ID（如果是supplier角色） */
  mySupplierId: string | null;
}

const AuthContext = createContext<AuthContextValue>(null!);

function emptyStore(): AuthStore {
  return { token: null, userId: null, role: UserRole.GUEST, username: "", loginTime: null };
}

function loadStore(): AuthStore {
  try {
    const raw = localStorage.getItem("wismira_auth");
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return emptyStore();
}

function saveStore(s: AuthStore) {
  try { localStorage.setItem("wismira_auth", JSON.stringify(s)); } catch { /* ignore */ }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<AuthStore>(loadStore);
  const [pendingUsers, setPendingUsers] = useState<Record<string, MockCredential>>({ ...MOCK_USERS });

  // ⚠️ Token 过期自动登出（mock）
  useEffect(() => {
    if (!store.loginTime || store.role === UserRole.GUEST) return;
    const elapsed = Date.now() - store.loginTime;
    if (elapsed > TOKEN_TTL_MS) {
      const s = emptyStore();
      setStore(s);
      saveStore(s);
    } else {
      const timer = setTimeout(() => {
        const s = emptyStore();
        setStore(s);
        saveStore(s);
        window.location.hash = "#/login";
      }, TOKEN_TTL_MS - elapsed);
      return () => clearTimeout(timer);
    }
  }, [store.loginTime, store.role]);

  // 根据 store 还原 user
  const user: WismiraUser | null = store.userId && store.role !== UserRole.GUEST
    ? {
        id: store.userId,
        username: store.username,
        email: store.username + "@wismira.example",
        role: store.role,
        supplierId: store.supplierId,
        createAt: store.loginTime ?? Date.now(),
      }
    : null;

  const login = useCallback((username: string, password: string): { success: boolean; error?: string } => {
    const cred = pendingUsers[username];
    if (!cred || cred.password !== password) {
      return { success: false, error: "用户名或密码错误" };
    }
    const u = cred.user;
    const newStore: AuthStore = {
      token: "mock-jwt-" + u.id + "-" + Date.now(),
      userId: u.id,
      role: u.role,
      supplierId: u.supplierId,
      username: u.username,
      loginTime: Date.now(), // ⚠️ 后端落地改为 JWT iat
    };
    setStore(newStore);
    saveStore(newStore);
    return { success: true };
  }, [pendingUsers]);

  const logout = useCallback(() => {
    const s = emptyStore();
    setStore(s);
    saveStore(s);
  }, []);

  const updateSupplierStatus = useCallback((targetUserId: string, newRole: UserRole) => {
    setPendingUsers((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(next)) {
        if (next[key].user.id === targetUserId) {
          next[key] = {
            ...next[key],
            user: { ...next[key].user, role: newRole },
          };
        }
      }
      return next;
    });
  }, []);

  const mySupplierId = store.supplierId ?? null;

  return (
    <AuthContext.Provider value={{
      store, user, isLoggedIn: store.role !== UserRole.GUEST, role: store.role,
      login, logout, updateSupplierStatus, mySupplierId,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
