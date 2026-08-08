import { useState, useEffect } from "react";
import { User, Lock, Eye, EyeOff, AlertCircle, ArrowRight } from "lucide-react";
import Logo from "../components/Logo";
import { useAuth } from "../hooks/useAuth";

type Props = { onLoginSuccess: () => void; redirectAfter?: string };

export default function LoginPage({ onLoginSuccess, redirectAfter }: Props) {
  const { login, isLoggedIn } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) onLoginSuccess();
  }, [isLoggedIn]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    // 模拟网络延迟
    setTimeout(() => {
      const result = login(username.trim(), password);
      setLoading(false);
      if (result.success) {
        if (redirectAfter) {
          window.location.hash = redirectAfter;
        }
        onLoginSuccess();
      } else {
        setError(result.error ?? "登录失败");
      }
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 px-4 py-12">
      <div className="w-full max-w-[400px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <a href="#/" className="inline-flex items-center gap-2.5">
            <Logo className="h-10 w-10" />
            <span className="text-[18px] font-semibold text-gray-900 dark:text-gray-100">wismira</span>
          </a>
          <p className="mt-2 text-[13px] text-gray-500 dark:text-gray-400">具身数据社区 · 登录</p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 sm:p-8 shadow-soft">
          <h1 className="text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100 mb-1">欢迎回来</h1>
          <p className="text-[13px] text-gray-500 dark:text-gray-400 mb-6">登录你的 wismira 账号</p>

          {error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 dark:bg-red-900/20 px-3 py-2.5 text-[12px] text-red-600 dark:text-red-400 mb-4">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-gray-700 dark:text-gray-300">用户名</label>
              <div className="relative">
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin / supplier01 / user01"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 pl-9 pr-3 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-medium text-gray-700 dark:text-gray-300">密码</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="输入密码"
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 pl-9 pr-10 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={!username.trim() || !password || loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              {loading ? "登录中…" : <>登录 <ArrowRight size={14} /></>}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 flex flex-col gap-2 text-center text-[12px]">
            <a href="#/register" className="text-blue-500 hover:underline">还没有账号？供应商入驻申请 →</a>
            <a href="#/" className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">← 返回首页</a>
          </div>

          {/* Demo accounts */}
          <div className="mt-5 rounded-lg bg-gray-50 dark:bg-gray-900 p-3 text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
            <div className="font-medium mb-1.5 text-gray-500 dark:text-gray-400">演示账号：</div>
            <div>管理员：admin / admin123</div>
            <div>供应商（已审核）：supplier01 / supplier123</div>
            <div>供应商（待审核）：supplier_pending / 123456</div>
            <div>普通用户：user01 / user123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
