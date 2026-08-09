import { useState } from "react";
import { ArrowLeft, Database, ExternalLink, Flame, Handshake, Search } from "lucide-react";
import type { Company } from "../types/company";
import { useCompanyStore } from "../data/CompanyStore";
import { cbBtn } from "../components/ui/button";

type Props = {
  companyId: string;
  onBack: () => void;
};

type TabKey = "intro" | "datasets" | "news";

/**
 * CompanyDetail page — dashboard-style full company profile.
 * Route: #/company/:id
 * Layout: hero header -> meta pills -> 3 metric cards -> tabbed body
 *   (企业介绍 / 合作数据集 / 企业动态)
 */
export default function CompanyDetail({ companyId, onBack }: Props) {
  const { companies } = useCompanyStore();
  const company: Company | undefined = companies.find((c) => c.id === companyId);
  const [tab, setTab] = useState<TabKey>("intro");

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
        <div className="text-center">
          <div className="text-4xl mb-4 text-gray-300"><Search size={36} /></div>
          <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">
            企业未找到
          </p>
          <p className="mt-2 text-[13px] text-gray-500 dark:text-gray-400">
            该企业 ID 不存在或已被移除。
          </p>
          <button
            onClick={onBack}
            className={cbBtn("primary", "sm") + " mt-6"}
          >
            <ArrowLeft size={16} /> 返回企业列表
          </button>
        </div>
      </div>
    );
  }

  const metrics = [
    { label: "数据集产出", value: company.datasetCount, icon: <Database size={18} className="text-blue-500" /> },
    { label: "合作项目", value: company.projectCount, icon: <Handshake size={18} className="text-blue-500" /> },
    { label: "社区热度", value: company.heat ?? 0, icon: <Flame size={18} className="text-blue-500" /> },
  ];

  const tabs: { key: TabKey; label: string }[] = [
    { key: "intro", label: "企业介绍" },
    { key: "datasets", label: "合作数据集" },
    { key: "news", label: "企业动态" },
  ];

  const cooperationDatasets = [
    { name: `${company.name} 具身操作数据集`, modality: "视觉 + 触觉", records: "12.8 万", updated: "2025-07" },
    { name: `${company.name} 多模态感知样本`, modality: "图像 + 语言", records: "8.4 万", updated: "2025-05" },
    { name: `${company.name} Sim2Real 仿真对`, modality: "仿真闭环", records: "3.2 万", updated: "2025-03" },
  ];

  const milestones = [
    { year: company.founded ?? "—", title: "公司成立", desc: "完成核心团队组建与产品研发起步。" },
    { year: company.fundingStage ? "融资" : "—", title: "完成融资", desc: company.fundingStage ? `累计融资约 ${company.fundingStage}。` : "暂无公开融资信息。" },
    { year: "2025", title: "入驻 wismira 社区", desc: "被收录至具身数据产业社区，开放数据合作。" },
  ];

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      {/* Back nav */}
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
        >
          <ArrowLeft size={16} /> 返回企业列表
        </button>
      </div>

      {/* Hero section */}
      <section className="px-6 pt-6 pb-8 sm:px-12 md:px-20 lg:px-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {/* Logo */}
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-700 shadow-soft">
            <img
              src={company.logo}
              alt={`${company.name} logo`}
              className="h-full w-full object-cover"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = "none";
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `<span class="text-2xl font-bold text-gray-400">${company.name.charAt(0)}</span>`;
                }
              }}
            />
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-[1.5rem] font-semibold text-gray-900 dark:text-gray-100 sm:text-[1.875rem]">
              {company.name}
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-gray-500 dark:text-gray-400 max-w-2xl">
              {company.shortDesc}
            </p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-2">
              {company.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-[12px] font-medium text-blue-600 dark:text-blue-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Meta pills + external link */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {company.founded && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1.5 text-[13px] text-gray-700 dark:text-gray-300">
                  成立 · <strong className="font-semibold text-gray-900 dark:text-gray-100">{company.founded}</strong>
                </span>
              )}
              {company.fundingStage && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 text-[13px] text-blue-600 dark:text-blue-400">
                  融资 · <strong className="font-semibold">{company.fundingStage}</strong>
                </span>
              )}
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-blue-400 dark:border-blue-500 px-4 py-2 text-[13px] font-medium text-blue-500 dark:text-blue-400 transition-colors hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white"
                >
                  <ExternalLink size={14} />
                  访问官网
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Metric cards */}
      <section className="px-6 pb-8 sm:px-12 md:px-20 lg:px-28">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex items-center gap-4 rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 shadow-soft"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-card bg-blue-50 dark:bg-blue-900/30">
                {m.icon}
              </div>
              <div>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">{m.label}</p>
                <p className="mt-0.5 text-[1.5rem] font-semibold text-gray-900 dark:text-gray-100">
                  {m.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tabbed body */}
      <section className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-6 py-10 sm:px-12 md:px-20 lg:px-28">
        {/* Tab bar */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-gray-100 dark:border-gray-700">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`-mb-px border-b-2 px-4 py-3 text-[14px] font-medium transition-colors ${
                tab === t.key
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab: 企业介绍 */}
        {tab === "intro" && (
          <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line max-w-3xl">
            {company.detail}
          </p>
        )}

        {/* Tab: 合作数据集 */}
        {tab === "datasets" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cooperationDatasets.map((d) => (
              <div
                key={d.name}
                className="rounded-card border border-gray-100 dark:border-gray-700 bg-cream dark:bg-gray-900 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">{d.name}</p>
                  <span className="shrink-0 rounded-full bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 text-[11px] font-medium text-blue-600 dark:text-blue-400">
                    {d.modality}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between text-[13px] text-gray-500 dark:text-gray-400">
                  <span>
                    <strong className="font-semibold text-gray-900 dark:text-gray-100">{d.records}</strong> 样本
                  </span>
                  <span>更新于 {d.updated}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab: 企业动态 */}
        {tab === "news" && (
          <ol className="relative ml-3 border-l border-gray-200 dark:border-gray-700 pl-6 space-y-8">
            {milestones.map((m) => (
              <li key={m.title} className="relative">
                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-blue-500 border-2 border-white dark:border-gray-800" />
                <p className="text-[13px] font-semibold text-blue-600 dark:text-blue-400">{m.year}</p>
                <p className="mt-1 text-[14px] font-medium text-gray-900 dark:text-gray-100">{m.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-gray-500 dark:text-gray-400">{m.desc}</p>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
