import { useState } from "react";
import { List } from "lucide-react";

type TocItem = { id: string; text: string; level: number };

function extractToc(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  const lines = markdown.split("\n");
  for (const line of lines) {
    const match = line.match(/^(#{2,3})\s+(.+)/);
    if (match) {
      const level = match[1].length;
      const text = match[2].trim();
      const id = "heading-" + text.replace(/\s+/g, "-").replace(/[^\w一-鿿-]/g, "").toLowerCase();
      items.push({ id, text, level });
    }
  }
  return items;
}

type Props = { content: string };

/**
 * TableOfContents — 从 Markdown 内容提取标题生成悬浮目录
 * 文件路径: src/components/TableOfContents.tsx
 */
export default function TableOfContents({ content }: Props) {
  const [open, setOpen] = useState(false);
  const toc = extractToc(content);
  if (toc.length === 0) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-600 px-3 py-2 text-[12px] font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <List size={13} /> 目录 ({toc.length})
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-20 w-64 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lift p-3 max-h-80 overflow-y-auto">
          {toc.map((item) => (
            <a
              key={item.id}
              href={"#" + item.id}
              onClick={() => setOpen(false)}
              className={"block rounded-lg px-3 py-1.5 text-[12px] transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 " + (item.level === 3 ? "pl-6 text-gray-500 dark:text-gray-400" : "font-medium text-gray-700 dark:text-gray-300")}
            >
              {item.text}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
