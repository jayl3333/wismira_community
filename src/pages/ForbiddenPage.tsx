import { ShieldOff, ArrowLeft } from "lucide-react";

type Props = { reason?: string };

export default function ForbiddenPage({ reason }: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 px-4">
      <div className="text-center max-w-md">
        <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-red-50 dark:bg-red-900/30 text-red-500">
          <ShieldOff size={32} />
        </div>
        <h1 className="mt-5 text-[1.5rem] font-bold text-gray-900 dark:text-gray-100">403 · 无权限访问</h1>
        <p className="mt-2 text-[14px] text-gray-500 dark:text-gray-400">
          {reason ?? "你没有权限访问该页面。"}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#/" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 transition-colors">
            <ArrowLeft size={14} /> 返回首页
          </a>
          <a href="#/login" className="inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-gray-600 px-5 py-2.5 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            切换账号登录
          </a>
        </div>
      </div>
    </div>
  );
}
