import { useState, useMemo } from "react";
import { Search, MessageCircle, CheckCircle2, Eye, Plus, Clock, Flame } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { MOCK_QUESTIONS } from "../data/mockQa";
import { QA_CATEGORIES, type QAQuestion, type QaCategory } from "../types/qa";
import { cbBtn } from "../components/ui/button";

type Props = { onSelect: (q: QAQuestion) => void };
type SortKey = "updated" | "pv" | "answers";

/** Q&A 列表页 v2 — 文件路径: src/pages/QaListPage.tsx · Route: #/qa */
export default function QaListPage({ onSelect }: Props) {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<QaCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<"all"|"open"|"resolved">("all");
  const [sort, setSort] = useState<SortKey>("updated");

  const filtered = useMemo(() => {
    let list = MOCK_QUESTIONS;
    if (catFilter !== "all") list = list.filter((q) => q.category === catFilter);
    if (statusFilter === "open") list = list.filter((q) => q.status === "open");
    if (statusFilter === "resolved") list = list.filter((q) => q.status === "resolved");
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((x) => x.title.toLowerCase().includes(q) || x.content.toLowerCase().includes(q) || x.tags.some((t) => t.toLowerCase().includes(q)));
    }
    return list.sort((a, b) => {
      if (sort === "pv") return b.pvCount - a.pvCount;
      if (sort === "answers") return b.answerCount - a.answerCount;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [search, catFilter, statusFilter, sort]);

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <PageHeader eyebrow="问答社区" title="科研技术问答 · 互助共进" description="聚焦具身智能、多目相机标定、IMU采集、触觉手套、数据集训练与嵌入式研发" />

      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 mb-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1 max-w-md">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="搜索问题标题或正文……" className="w-full rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 pl-9 pr-4 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
            <a href="#/qa/ask" className={cbBtn("primary","sm") + " shrink-0"}><Plus size={14} /> 提问</a>
          </div>

          {/* Filters row */}
          <div className="flex flex-wrap gap-2 items-center">
            {/* Category filter — horizontal scroll */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 flex-1">
              <button onClick={() => setCatFilter("all")} className={"shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium " + (catFilter === "all" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300")}>全部</button>
              {QA_CATEGORIES.map((c) => (
                <button key={c.key} onClick={() => setCatFilter(c.key)} className={"shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium whitespace-nowrap " + (catFilter === c.key ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300")}><c.icon size={13} className="inline" /> {c.label}</button>
              ))}
            </div>
            {/* Status + Sort */}
            <div className="flex gap-1.5 shrink-0">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 text-[11px] outline-none">
                <option value="all">全部状态</option><option value="open">待回答</option><option value="resolved">已解决</option>
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 text-[11px] outline-none">
                <option value="updated">最新</option><option value="pv">最热</option><option value="answers">最多回答</option>
              </select>
            </div>
          </div>
        </div>

        {/* Question list */}
        <div className="space-y-3 mt-4">
          {filtered.map((q) => (
            <div key={q.id} onClick={() => onSelect(q)}
              className="rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 cursor-pointer hover:shadow-soft hover:border-blue-300 dark:hover:border-blue-600 transition-all">
              <div className="flex items-start gap-3">
                {/* Status indicator */}
                <div className="shrink-0 mt-0.5">
                  {q.status === "resolved" ? <CheckCircle2 size={20} className="text-green-500" /> : <MessageCircle size={20} className="text-blue-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    {q.featured && <span className="shrink-0 inline-flex items-center gap-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 px-1.5 py-0.5 text-[10px] font-medium text-amber-600"><Flame size={9} /> 精华</span>}
                    {q.status === "resolved" && <span className="shrink-0 rounded-full bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 text-[10px] font-medium text-green-600">已采纳</span>}
                    <span className="rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-[10px] text-gray-500">
                      {(() => { const cat = QA_CATEGORIES.find((c) => c.key === q.category); if (!cat) return null; const Icon = cat.icon; return <><Icon size={10} className="inline" /> {cat.label}</>; })()}
                    </span>
                    {q.anonymous && <span className="text-[10px] text-gray-400">匿名</span>}
                  </div>
                  <h3 className="text-[15px] font-semibold text-gray-900 dark:text-gray-100 hover:text-blue-500 transition-colors line-clamp-1">{q.title}</h3>
                  <p className="text-[12px] text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">{q.content.replace(/[#*`]/g, "").slice(0, 120)}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-gray-400">
                    {q.tags.slice(0, 3).map((t) => <span key={t} className="rounded-full bg-gray-100 dark:bg-gray-700 px-2 py-0.5 text-gray-500">{t}</span>)}
                    <span className="flex items-center gap-1"><MessageCircle size={10} /> {q.answerCount}</span>
                    <span className="flex items-center gap-1"><Eye size={10} /> {q.pvCount}</span>
                    <span className="flex items-center gap-1"><Flame size={10} /> {q.followCount}</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {q.updatedAt}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
