import type { Company } from "../types/company";

type Props = {
  company: Company;
  onClick: (company: Company) => void;
};

const LOGO_COLORS: Record<string, string> = {
  agibot: "#3b82f6", // blue
  unitree: "#10b981", // emerald
  fourier: "#a855f7", // purple
  starsea: "#06b6d4", // cyan
  galbot: "#14b8a6", // teal
  qianxun: "#ef4444", // red
};

const FALLBACK_PALETTE = [
  "#3b82f6",
  "#10b981",
  "#a855f7",
  "#06b6d4",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
];

function logoColor(company: Company): string {
  if (company.id && LOGO_COLORS[company.id]) return LOGO_COLORS[company.id];
  const index =
    company.name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) %
    FALLBACK_PALETTE.length;
  return FALLBACK_PALETTE[index];
}

function formatYear(founded?: string): string {
  if (!founded) return "";
  const match = founded.match(/\d{4}/);
  return match ? match[0] : "";
}

/**
 * CompanyCard — Frosted Glass style matching the reference design.
 *
 * Features:
 * - Translucent glass card with deep blue border + blur
 * - Colored rounded-square avatar with first Chinese character
 * - Chinese name + year + English alias + short description
 * - Hover lift + shadow
 */
export default function CompanyCard({ company, onClick }: Props) {
  const parts = company.name.split(" ");
  const chineseName = parts[0] || company.name;
  const englishName = company.englishName || parts.slice(1).join(" ") || "";
  const year = formatYear(company.founded);
  const color = logoColor(company);
  const initial = chineseName.charAt(0);

  return (
    <div
      onClick={() => onClick(company)}
      className="group cursor-pointer rounded-2xl border border-blue-700 bg-white/40 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/60 hover:shadow-lg dark:border-blue-500/40 dark:bg-gray-900/40 dark:hover:bg-gray-900/60"
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[18px] font-bold text-white shadow-sm"
          style={{ backgroundColor: color }}
        >
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <h3 className="truncate text-[14px] font-semibold text-gray-900 dark:text-gray-100">
              {chineseName}
            </h3>
            {year && (
              <span className="whitespace-nowrap text-[11px] text-gray-400 dark:text-gray-500">
                {year}
              </span>
            )}
          </div>
          {englishName && (
            <p className="text-[11px] text-gray-400 dark:text-gray-500">
              {englishName}
            </p>
          )}
          <div className="my-1.5 h-px w-full bg-amber-300 dark:bg-amber-500/30" />
          <p className="line-clamp-2 text-[12px] leading-relaxed text-gray-600 dark:text-gray-300">
            {company.shortDesc}
          </p>
        </div>
      </div>
    </div>
  );
}
