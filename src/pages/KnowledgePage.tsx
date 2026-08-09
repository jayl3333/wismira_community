import { useState, useMemo } from "react";
import { ChevronRight, Clock, ExternalLink, Eye, Pin } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { MOCK_ARTICLES } from "../data/mockKnowledge";
import { ARTICLE_CATEGORIES } from "../types/knowledge";
import type { KnowledgeArticle } from "../types/knowledge";

type Props = { onSelect: (a: KnowledgeArticle) => void };

export default function KnowledgePage({ onSelect }: Props) {
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let list = MOCK_ARTICLES;
    if (activeCat) list = list.filter((a) => a.category === activeCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((a) => a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q) || a.tags.some((t) => t.toLowerCase().includes(q)));
    }
    return list.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    });
  }, [activeCat, search]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: MOCK_ARTICLES.length };
    ARTICLE_CATEGORIES.forEach((c) => (m[c.key] = MOCK_ARTICLES.filter((a) => a.category === c.key).length));
    return m;
  }, []);

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <PageHeader eyebrow="知识库" title="共享知识，加速每一次研究" description="技术论文、教程指南、案例研究与行业资讯，一处汇集，随时探索。" />

      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        {/* Search */}
        <div className="mb-5">
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索文章标题、标签……" className="w-full max-w-md rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2.5 text-[13px] outline-none focus:border-blue-500" />
        </div>

        {/* Category filter */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          <button onClick={() => setActiveCat(null)}
            className={"shrink-0 rounded-full px-4 py-2 text-[12px] font-medium transition-colors " + (!activeCat ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>
            全部 ({counts.all})
          </button>
          {ARTICLE_CATEGORIES.map((c) => (
            <button key={c.key} onClick={() => setActiveCat(c.key)}
              className={"shrink-0 rounded-full px-4 py-2 text-[12px] font-medium transition-colors " + (activeCat === c.key ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600")}>
              {c.label} ({counts[c.key] ?? 0})
            </button>
          ))}
        </div>

        {/* Article grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <div key={a.id}
                onClick={() => onSelect(a)}
                className="group flex flex-col rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift cursor-pointer"
              >
                {/* Cover */}
                <div className="h-40 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <img src={a.coverUrl} alt={a.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    {a.pinned && <span className="rounded-full bg-amber-50 dark:bg-amber-900/30 px-2 py-0.5 text-[10px] font-medium text-amber-600 dark:text-amber-400"><Pin size={10} className="inline" /> 置顶</span>}
                    <span className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-[10px] font-medium text-blue-600 dark:text-blue-400">
                      {ARTICLE_CATEGORIES.find((c) => c.key === a.category)?.label ?? a.category}
                    </span>
                    {a.supplierId && (
                      <span className="text-[11px] text-gray-400 dark:text-gray-500">{a.authorName}</span>
                    )}
                  </div>
                  <h3 className="text-[15px] font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 group-hover:text-blue-500 transition-colors">{a.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-2">{a.summary}</p>
                  <div className="mt-auto flex items-center gap-4 pt-3 text-[11px] text-gray-400 dark:text-gray-500">
                    <span className="flex items-center gap-1"><Clock size={11} /> {a.publishedAt}</span>
                    <span className="flex items-center gap-1"><Eye size={11} /> {a.pvCount.toLocaleString()}</span>
                    <span className="ml-auto text-blue-500 transition-transform duration-200 group-hover:translate-x-1">阅读 <ChevronRight size={14} className="inline" /></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-dashed border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 px-6 py-14 text-center">
            <div className="text-2xl">{'\u{1F4DA}'}</div>
            <p className="mt-3 text-[14px] font-medium text-gray-900 dark:text-gray-100">无匹配文章</p>
            <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">尝试调整筛选条件或搜索关键词。</p>
          </div>
        )}
      </div>
    </div>
  );
}
