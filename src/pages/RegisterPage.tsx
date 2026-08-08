import { useState } from "react";
import { Building2, User, Mail, FileText, Check, ArrowLeft } from "lucide-react";
import Logo from "../components/Logo";
import { TAG_POOL } from "../data/tagPool";

/**
 * RegisterPage — 供应商入驻申请页
 * 提交后角色变为 supplier_pending，等待管理员审核。
 * Route: #/register
 */
export default function RegisterPage() {
  const [form, setForm] = useState({
    companyName: "", contactName: "", contactEmail: "",
    shortDesc: "", tags: [] as string[], siteDesc: "",
    logoUrl: "", siteImages: [] as string[],
  });
  const [submitted, setSubmitted] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const allTechTags = TAG_POOL.find((c) => c.key === "tech")?.tags ?? [];
  const canSubmit = form.companyName.trim() && form.contactName.trim() && form.contactEmail.trim() && form.shortDesc.trim();

  const toggleTag = (t: string) => {
    setForm((f) => ({
      ...f,
      tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[mock] Supplier application:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 px-4">
        <div className="w-full max-w-[440px] text-center">
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-green-50 dark:bg-green-900/30 text-green-500">
            <Check size={32} />
          </div>
          <h1 className="mt-5 text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100">申请已提交</h1>
          <p className="mt-2 text-[14px] text-gray-500 dark:text-gray-400">
            你的供应商入驻申请已成功提交，请等待平台管理员审核。审核通过后你的供应商页面将在社区前台展示。
          </p>
          <p className="mt-2 text-[13px] text-gray-400 dark:text-gray-500">
            审核期间可登录查看审核进度。登录账号：supplier_pending / 123456
          </p>
          <a href="#/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-[14px] font-medium text-white hover:bg-blue-600 transition-colors">
            <ArrowLeft size={16} /> 返回首页
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900 px-4 py-12">
      <div className="max-w-[560px] mx-auto">
        <div className="text-center mb-8">
          <a href="#/" className="inline-flex items-center gap-2.5">
            <Logo className="h-10 w-10" />
            <span className="text-[18px] font-semibold text-gray-900 dark:text-gray-100">wismira</span>
          </a>
          <p className="mt-2 text-[13px] text-gray-500 dark:text-gray-400">供应商入驻申请</p>
        </div>

        <div className="rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 sm:p-8 shadow-soft">
          <h1 className="text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100 mb-1">申请入驻</h1>
          <p className="text-[13px] text-gray-500 dark:text-gray-400 mb-6">
            填写以下信息提交入驻申请。审核通过后，你的供应商页面将在社区前台展示。
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">
                <Building2 size={13} /> 主体名称 *
              </label>
              <input type="text" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="公司 / 实验室名称" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">
                  <User size={13} /> 联系人 *
                </label>
                <input type="text" value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="联系人姓名" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">
                  <Mail size={13} /> 联系邮箱 *
                </label>
                <input type="email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                  placeholder="contact@example.com" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
              </div>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">
                <FileText size={13} /> 简介 *
              </label>
              <textarea value={form.shortDesc} onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                placeholder="简要描述贵方提供的资源或能力（1-2句话）" rows={2}
                className="w-full resize-none rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
            </div>

            <div>
              <label className="mb-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">技术标签（选择所有适用的）</label>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                {allTechTags.map((t) => (
                  <button key={t} type="button" onClick={() => toggleTag(t)}
                    className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (
                      form.tags.includes(t) ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    )}>{t}</button>
                ))}
              </div>
            </div>

            {/* 主营场景 */}
            <div>
              <label className="mb-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">主营业务场景（可多选）</label>
              <div className="flex flex-wrap gap-1.5">
                {(TAG_POOL.find((c) => c.key === "scenario")?.tags ?? []).map((t) => (
                  <button key={t} type="button" onClick={() => { setForm((f) => ({ ...f, scenarioTags: f.scenarioTags?.includes(t) ? f.scenarioTags.filter((x: string) => x !== t) : [...(f.scenarioTags ?? []), t] })); }}
                    className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + ((form as any).scenarioTags?.includes(t) ? "bg-amber-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>{t}</button>
                ))}
              </div>
            </div>

            {/* 硬件能力 */}
            <div>
              <label className="mb-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">硬件设备能力（可多选）</label>
              <div className="flex flex-wrap gap-1.5">
                {(TAG_POOL.find((c) => c.key === "hardware")?.tags ?? []).map((t) => (
                  <button key={t} type="button" onClick={() => { setForm((f) => ({ ...f, hardwareTags: f.hardwareTags?.includes(t) ? f.hardwareTags.filter((x: string) => x !== t) : [...(f.hardwareTags ?? []), t] })); }}
                    className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + ((form as any).hardwareTags?.includes(t) ? "bg-teal-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>{t}</button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 text-[13px] font-medium text-gray-700 dark:text-gray-300">场地描述</label>
              <textarea value={form.siteDesc} onChange={(e) => setForm({ ...form, siteDesc: e.target.value })}
                placeholder="描述你的采集场地、硬件设备等资源（可选）" rows={3}
                className="w-full resize-none rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3.5 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
            </div>

            <div className="rounded-lg bg-amber-50 dark:bg-amber-900/20 p-3 text-[12px] text-amber-700 dark:text-amber-400">
              ⚠️ 联系邮箱仅用于审核沟通，不会在前台公开显示。Logo 和场地图片可在审核通过后在后台管理中上传。
            </div>

            <button type="submit" disabled={!canSubmit}
              className="w-full rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              提交入驻申请
            </button>
          </form>

          <div className="mt-5 text-center">
            <a href="#/login" className="text-[12px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">已有账号？去登录 →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
