import { useState, useMemo } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import DataTable, { type Column } from "../../components/admin/DataTable";
import ConfirmDialog from "../../components/ConfirmDialog";
import { useToast } from "../../components/Toast";
import { MOCK_ARTICLES } from "../../data/mockKnowledge";
import { ARTICLE_CATEGORIES } from "../../types/knowledge";
import type { KnowledgeArticle } from "../../types/knowledge";

/**
 * AdminKnowledgePage — 管理员/供应商管理知识文章
 * Route: #/admin/knowledge
 * 权限：管理员可管理全部；供应商仅可管理自己的文章
 */
export default function AdminKnowledgePage() {
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<KnowledgeArticle | null>(null);
  const [articles, setArticles] = useState<KnowledgeArticle[]>([...MOCK_ARTICLES]);
  const { toast } = useToast();

  const filtered = useMemo(() => {
    if (!search.trim()) return articles;
    const q = search.toLowerCase();
    return articles.filter((a) => a.title.toLowerCase().includes(q) || a.tags.some((t) => t.toLowerCase().includes(q)));
  }, [search, articles]);

  const handleDelete = () => {
    if (deleteTarget) { setArticles((p) => p.filter((a) => a.id !== deleteTarget.id)); toast(`已删除「${deleteTarget.title}」`); setDeleteTarget(null); }
  };

  const cols: Column<KnowledgeArticle>[] = [
    { key: "title", header: "标题", render: (a) => <span className="font-medium text-gray-900 dark:text-gray-100 line-clamp-1 max-w-[260px]">{a.title}</span> },
    { key: "author", header: "作者", render: (a) => <span className="text-[12px] text-gray-500">{a.authorName}{a.supplierId ? " (供应商)" : " (编辑)"}</span> },
    { key: "category", header: "分类", render: (a) => { const c = ARTICLE_CATEGORIES.find((x) => x.key === a.category); return <span className="text-[12px] text-gray-600">{c?.label ?? a.category}</span>; }},
    { key: "publishedAt", header: "发布时间", render: (a) => <span className="text-[12px] text-gray-500">{a.publishedAt}</span> },
    { key: "pvCount", header: "阅读", render: (a) => <span className="text-gray-500">{a.pvCount.toLocaleString()}</span>, className: "text-right" },
    { key: "actions", header: "操作", render: (a) => (
      <div className="flex items-center gap-1.5">
        <a href={"#/knowledge/" + a.id} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30"><Eye size={14} /></a>
        <button onClick={() => toast(`编辑文章「${a.title}」(富文本编辑器待接入)`)} className="p-1.5 rounded-lg text-gray-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/30"><Edit size={14} /></button>
        <button onClick={() => setDeleteTarget(a)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"><Trash2 size={14} /></button>
      </div>
    ), className: "text-right" },
  ];

  return (
    <AdminLayout active="knowledge">
      <DataTable columns={cols} data={filtered} keyField="id" searchValue={search} onSearchChange={setSearch}
        searchPlaceholder="搜索文章标题或标签……"
        actions={<button onClick={() => toast("发布文章表单 (富文本编辑器待接入)")} className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-[12px] font-medium text-white hover:bg-blue-600"><Plus size={14} /> 发布文章</button>} />
      <ConfirmDialog open={!!deleteTarget} title="确认删除" message={`确定要删除「${deleteTarget?.title ?? ""}」吗？`} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </AdminLayout>
  );
}
