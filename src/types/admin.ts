// ═══════════════════════════════════════════════════════════
// wismira 后台权限系统 — 完整 TS 类型定义
// ⚠️ 前端仅做 UI 拦截，真实安全防护必须由后端接口鉴权
// ═══════════════════════════════════════════════════════════

/** 用户角色枚举 */
export enum UserRole {
  GUEST = "guest",
  USER = "user",
  SUPPLIER_PENDING = "supplier_pending",
  SUPPLIER_APPROVED = "supplier_approved",
  ADMIN = "admin",
}

/** 角色中文标签 */
export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.GUEST]: "游客",
  [UserRole.USER]: "普通用户",
  [UserRole.SUPPLIER_PENDING]: "供应商(待审核)",
  [UserRole.SUPPLIER_APPROVED]: "供应商(已审核)",
  [UserRole.ADMIN]: "平台管理员",
};

/** 用户基础实体 */
export interface WismiraUser {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  /** 如果是供应商角色，绑定对应的 supplier id */
  supplierId?: string;
  /** 账号创建时间戳 */
  createAt: number;
}

/** localStorage 存储结构 — key: wismira_auth */
export interface AuthStore {
  token: string | null;
  userId: string | null;
  role: UserRole;
  supplierId?: string;
  username: string;
  loginTime: number | null;
}

/** 登录返回鉴权信息 */
export interface AuthInfo {
  token: string | null;
  user: WismiraUser | null;
}

/** 路由权限配置 */
export interface RoutePermission {
  path: string;
  allowRoles: UserRole[];
}

/** 路由守卫返回 */
export interface GuardResult {
  allowed: boolean;
  redirectTo?: string;
  reason?: string;
}

/** Generic paginated response wrapper for future API. */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/** Generic API response wrapper. */
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

/** Image upload parameter type (admin). */
export interface ImageUploadParams {
  file: File;
  category: "supplier-site" | "supplier-data" | "company-logo" | "dataset-sample" | "general";
}

/** Image upload response. */
export interface ImageUploadResult {
  url: string;
  filename: string;
  size: number;
}

/** Admin route metadata — displayed on placeholder pages. */
export interface AdminRouteMeta {
  path: string;
  title: string;
  description: string;
  features: string[];
}

/** 用户收藏 */
export interface FavoriteItem {
  type: "supplier" | "dataset";
  id: string;
  name: string;
  favAt: string;
}

/** 咨询询价表单 */
export interface InquiryFormData {
  supplierId: string;
  userName: string;
  userEmail: string;
  message: string;
}

/** 供应商入驻申请表单 */
export interface SupplierApplicationForm {
  companyName: string;
  contactName: string;
  contactEmail: string;
  shortDesc: string;
  tags: string[];
  siteDesc: string;
  logoUrl: string;
  siteImages: string[];
}
