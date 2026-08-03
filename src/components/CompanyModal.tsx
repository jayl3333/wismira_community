import { X } from "lucide-react";
import type { BaseCompany } from "../data";

type Props = {
  company: BaseCompany | null;
  onClose: () => void;
};

export default function CompanyModal({ company, onClose }: Props) {
  if (!company) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 p-4"
      onClick={onClose}
    >
      <div
        className="w-[90vw] max-w-[560px] rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl text-xl font-semibold text-white"
              style={{ backgroundColor: company.color }}
            >
              {company.initial}
            </div>
            <div className="text-[15px] font-semibold text-gray-900">
              {company.name}
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
            aria-label="关闭"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-5 text-[13px] leading-relaxed text-gray-500">
          {company.detail}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {company.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-blue-50 px-2.5 py-1 text-[12px] font-medium text-blue-600"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}