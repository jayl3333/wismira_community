import { useState } from "react";
import { X, User, Lock, Eye, EyeOff, AlertCircle, KeyRound } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { cbBtn } from "./ui/button";

type Props = { open: boolean; onClose: () => void };

export default function LoginModal({ open, onClose }: Props) {
  const { login, isLoggedIn, auth, logout } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = login(username.trim(), password);
    if (!ok) {
      setError("用户名或密码错误，请重试。");
    } else {
      onClose();
      setUsername("");
      setPassword("");
    }
  };

  const handleLogout = () => {
    logout();
    onClose();
  };

  const close = () => {
    onClose();
    setError("");
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4" onClick={close}>
      <div className="w-[90vw] max-w-[400px] rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">
              {isLoggedIn ? "已登录" : "登录 wismira"}
            </div>
            <div className="mt-1 text-[12px] text-gray-500 dark:text-gray-400">
              {isLoggedIn ? `当前账号：${auth.userName}` : "登录后访问管理后台"}
            </div>
          </div>
          <button onClick={close} className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700">
            <X size={18} />
          </button>
        </div>

        {isLoggedIn ? (
          <div className="space-y-4">
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 text-[13px] text-gray-600 dark:text-gray-300 space-y-2">
              <div className="flex items-center gap-1.5"><User size={13} className="text-gray-400" /> {auth.userName}</div>
              <div className="flex items-center gap-1.5"><KeyRound size={13} className="text-gray-400" /> 角色：{auth.role === "admin" ? "管理员" : auth.role === "supplier" ? "供应商" : "普通用户"}</div>
              {auth.role === "admin" && <div className="mt-2"><a href="#/admin/dashboard" className="text-blue-500 hover:underline" onClick={close}>进入管理后台 →</a></div>}
            </div>
            <button onClick={handleLogout} className="w-full rounded-full border border-red-200 dark:border-red-800 px-5 py-2.5 text-[13px] font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors">
              退出登录
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 px-3 py-2.5 text-[12px] text-red-600 dark:text-red-400">
                <AlertCircle size={14} /> {error}
              </div>
            )}
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-gray-700 dark:text-gray-300">用户名</label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin / supplier / user"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 pl-9 pr-3 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-gray-700 dark:text-gray-300">密码</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin123 / supplier123 / user123"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 pl-9 pr-10 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={!username.trim() || !password} className={cbBtn("primary","sm") + " w-full"}>
              登录
            </button>
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 p-3 text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
              演示账号：admin / admin123（管理员）· supplier / supplier123（供应商）· user / user123（普通用户）
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
