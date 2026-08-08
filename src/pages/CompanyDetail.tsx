import { ExternalLink, ArrowLeft, Database, Handshake } from "lucide-react";
import type { Company } from "../types/company";
import { useCompanyStore } from "../data/CompanyStore";

type Props = {
  companyId: string;
  onBack: () => void;
};

/**
 * CompanyDetail page — full company profile.
 * Route: #/company/:id
 */
export default function CompanyDetail({ companyId, onBack }: Props) {
  const { companies } = useCompanyStore();
  const company: Company | undefined = companies.find((c) => c.id === companyId);

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
        <div className="text-center">
          <div className="text-4xl mb-4">🔍</div>
          <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">
            企业未找到
          </p>
          <p className="mt-2 text-[13px] text-gray-500 dark:text-gray-400">
            该企业 ID 不存在或已被移除。
          </p>
          <button
            onClick={onBack}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 transition-colors"
          >
            <ArrowLeft size={16} /> 返回企业列表
          </button>
        </div>
      </div>
    );
  }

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
      <section className="px-6 pt-6 pb-10 sm:px-12 md:px-20 lg:px-28">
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

            {/* Stats + external link */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-[14px] text-gray-700 dark:text-gray-300">
                <Database size={18} className="text-blue-500" />
                <span>
                  <strong className="font-semibold">{company.datasetCount}</strong>{" "}
                  数据集产出
                </span>
              </div>
              <div className="flex items-center gap-2 text-[14px] text-gray-700 dark:text-gray-300">
                <Handshake size={18} className="text-blue-500" />
                <span>
                  <strong className="font-semibold">{company.projectCount}</strong>{" "}
                  合作项目
                </span>
              </div>
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-400 dark:border-blue-500 px-4 py-2 text-[13px] font-medium text-blue-500 dark:text-blue-400 transition-colors hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white"
                >
                  <ExternalLink size={14} />
                  访问官网
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Detail body */}
      <section className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-6 py-10 sm:px-12 md:px-20 lg:px-28">
        <h2 className="mb-4 text-[1.125rem] font-semibold text-gray-900 dark:text-gray-100">
          企业介绍
        </h2>
        <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line max-w-3xl">
          {company.detail}
        </p>
      </section>

      {/* Cooperation datasets placeholder */}
      <section className="bg-cream dark:bg-gray-900 px-6 py-10 sm:px-12 md:px-20 lg:px-28">
        <h2 className="mb-4 text-[1.125rem] font-semibold text-gray-900 dark:text-gray-100">
          合作数据集
        </h2>
        <div className="rounded-card border border-dashed border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 px-6 py-10 text-center">
          <p className="text-[13px] text-gray-500 dark:text-gray-400">
            数据集列表将在后续版本中对接后端 API 展示。
          </p>
        </div>
      </section>
    </div>
  );
}
