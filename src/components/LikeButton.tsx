import { useState, useCallback } from "react";
import { ThumbsUp } from "lucide-react";

type Props = { entityId: string; initialCount?: number };

/** 点赞按钮 — localStorage mock 持久化 · 文件路径: src/components/LikeButton.tsx */
export default function LikeButton({ entityId, initialCount = 0 }: Props) {
  const key = "wismira-likes";
  const [liked, setLiked] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return (JSON.parse(raw) as string[]).includes(entityId);
    } catch { /* ignore */ }
    return false;
  });
  const [count, setCount] = useState(initialCount);

  const toggle = useCallback((e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    setLiked((prev) => {
      const next = !prev;
      setCount((c) => next ? c + 1 : c - 1);
      try {
        const raw = localStorage.getItem(key);
        const arr: string[] = raw ? JSON.parse(raw) : [];
        const updated = next ? [...arr, entityId] : arr.filter((x) => x !== entityId);
        localStorage.setItem(key, JSON.stringify(updated));
      } catch { /* ignore */ }
      return next;
    });
  }, [entityId]);

  return (
    <button onClick={toggle} className={"inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-all " + (liked ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20")}>
      <ThumbsUp size={13} fill={liked ? "currentColor" : "none"} /> {count > 0 ? count : "点赞"}
    </button>
  );
}
