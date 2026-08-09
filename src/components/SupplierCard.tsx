import FavoriteButton from "./FavoriteButton";
import type { Supplier } from "../types/supplier";
import { Eye, MessageSquare } from "lucide-react";

type Props = {
  supplier: Supplier;
  onClick: (supplier: Supplier) => void;
};

/**
 * SupplierCard — card for the suppliers list page.
 * Enhanced with favorite button, cover zoom, and richer stats.
 */
export default function SupplierCard({ supplier, onClick }: Props) {
  return (
    <div
      onClick={() => onClick(supplier)}
      className="group relative flex flex-col rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift cursor-pointer w-full"
    >
      {/* Favorite button */}
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton entityType="supplier" entityId={supplier.id} />
      </div>

      {/* Logo + name */}
      <div className="mb-3 flex items-center gap-3 pr-8">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-card bg-gray-100 dark:bg-gray-700">
          <img
            src={supplier.logo}
            alt={supplier.name + " logo"}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              const target = e.currentTarget;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                parent.innerHTML = '<span class="text-lg font-semibold text-gray-500">' + supplier.name.charAt(0) + '</span>';
              }
            }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[14px] font-semibold text-gray-900 dark:text-gray-100">
            {supplier.name}
          </div>
          <div className="mt-0.5 text-[11px] text-gray-400 dark:text-gray-500">
            {supplier.datasets.length} 数据集 · {supplier.siteImages.length + supplier.dataResourceImages.length} 媒体
          </div>
        </div>
      </div>

      {/* Short description */}
      <p className="mb-3 line-clamp-2 text-[12px] leading-relaxed text-gray-500 dark:text-gray-400">
        {supplier.shortDesc}
      </p>

      {/* Tags */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {supplier.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3 text-[12px]">
        <span className="font-mono text-gray-500 dark:text-gray-400">
          <Eye size={12} className="inline" /> {supplier.pvCount.toLocaleString()} · <MessageSquare size={12} className="inline" /> {supplier.inquiryCount}
        </span>
        <span className="text-blue-500 dark:text-blue-400 transition-transform duration-200 group-hover:translate-x-1">
          查看 →
        </span>
      </div>
    </div>
  );
}
