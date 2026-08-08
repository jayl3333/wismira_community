import FavoriteButton from "./FavoriteButton";
import type { Company } from "../types/company";

type Props = {
  company: Company;
  onClick: (company: Company) => void;
};

/**
 * CompanyCard — responsive grid card for the companies list page.
 *
 * Features:
 * - Logo + name + truncated description
 * - Tag chips (max 4 + overflow count)
 * - Statistics (datasets, projects)
 * - Favorite heart button (top-right)
 * - Hover: lift + shadow + cover zoom
 */
export default function CompanyCard({ company, onClick }: Props) {
  return (
    <div
      onClick={() => onClick(company)}
      className="group relative flex flex-col rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift cursor-pointer w-full"
    >
      {/* Favorite button — top right */}
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton entityType="company" entityId={company.id} />
      </div>

      {/* Logo + name row */}
      <div className="mb-3 flex items-center gap-3 pr-8">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-card bg-gray-100 dark:bg-gray-700">
          <img
            src={company.logo}
            alt={company.name + " logo"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = '<span class="text-lg font-semibold text-gray-500">' + company.name.charAt(0) + '</span>';
              }
            }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-semibold text-gray-900 dark:text-gray-100">
            {company.name}
          </div>
          <div className="mt-0.5 line-clamp-2 text-[12px] text-gray-500 dark:text-gray-400">
            {company.shortDesc}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {company.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">
            {tag}
          </span>
        ))}
        {company.tags.length > 4 && (
          <span className="text-[11px] text-gray-400 dark:text-gray-500 self-center">
            +{company.tags.length - 4}
          </span>
        )}
      </div>

      {/* Statistics */}
      <div className="mt-auto flex items-center gap-4 border-t border-gray-100 dark:border-gray-700 pt-3 text-[12px] text-gray-500 dark:text-gray-400">
        <span>
          <strong className="font-semibold text-gray-900 dark:text-gray-100">{company.datasetCount}</strong> 数据集
        </span>
        <span>
          <strong className="font-semibold text-gray-900 dark:text-gray-100">{company.projectCount}</strong> 合作项目
        </span>
        <span className="ml-auto inline-block text-blue-500 dark:text-blue-400 transition-transform duration-200 group-hover:translate-x-1 text-[12px]">
          详情 →
        </span>
      </div>
    </div>
  );
}
