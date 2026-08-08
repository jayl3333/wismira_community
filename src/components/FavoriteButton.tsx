import { useState, useCallback } from "react";
import { Heart } from "lucide-react";

type Props = {
  entityType: "supplier" | "dataset" | "company";
  entityId: string;
  size?: "sm" | "md";
};

/**
 * FavoriteButton — heart toggle, persists to localStorage (mock).
 * Reusable across all card types and detail pages.
 */
export default function FavoriteButton({ entityType, entityId, size = "sm" }: Props) {
  const storageKey = "wismira-favs";
  const [faved, setFaved] = useState(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const favs: string[] = JSON.parse(raw);
        return favs.includes(entityType + ":" + entityId);
      }
    } catch { /* ignore */ }
    return false;
  });

  const toggle = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setFaved((prev) => {
        const next = !prev;
        try {
          const raw = localStorage.getItem(storageKey);
          const favs: string[] = raw ? JSON.parse(raw) : [];
          const key = entityType + ":" + entityId;
          const updated = next
            ? [...favs, key]
            : favs.filter((k) => k !== key);
          localStorage.setItem(storageKey, JSON.stringify(updated));
        } catch { /* ignore */ }
        return next;
      });
    },
    [entityType, entityId],
  );

  const sizeClass = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const iconSize = size === "sm" ? 14 : 16;

  return (
    <button
      onClick={toggle}
      className={"flex items-center justify-center rounded-full transition-all duration-200 " + sizeClass + " " + (
        faved
          ? "bg-red-50 text-red-500 dark:bg-red-900/30 dark:text-red-400 scale-110"
          : "bg-white/80 text-gray-400 hover:text-red-400 hover:bg-red-50 dark:bg-gray-800/80 dark:hover:bg-red-900/20"
      )}
      title={faved ? "取消收藏" : "收藏"}
      aria-label={faved ? "取消收藏" : "收藏"}
    >
      <Heart size={iconSize} fill={faved ? "currentColor" : "none"} />
    </button>
  );
}
