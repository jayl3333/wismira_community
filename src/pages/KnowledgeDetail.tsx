import { ArrowLeft, Clock, Eye, ExternalLink, Building2 } from "lucide-react";
import { MOCK_ARTICLES } from "../data/mockKnowledge";
import { ARTICLE_CATEGORIES } from "../types/knowledge";
import type { KnowledgeArticle } from "../types/knowledge";

type Props = { articleId: string; onBack: () => void };

export default function KnowledgeDetail({ articleId, onBack }: Props) {
  const article: KnowledgeArticle | undefined = MOCK_ARTICLES.find((a) => a.id === articleId);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
        <div className="text-center">
          <div className="text-4xl mb-4">{'\u{1F4D6}'}</div>
          <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">文章未找到</p>
          <button onClick={onBack} className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600"><ArrowLeft size={16} /> 返回知识库</button>
        </div>
      </div>
    );
  }

  const catLabel = ARTICLE_CATEGORIES.find((c) => c.key === article.category)?.label ?? article.category;

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors">
          <ArrowLeft size={16} /> 返回知识库
        </button>
      </div>

      <article className="px-6 pt-6 pb-16 sm:px-12 md:px-20 lg:px-28 max-w-3xl mx-auto">
        {/* Cover */}
        <div className="mb-8 h-48 sm:h-64 overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700">
          <img src={article.coverUrl} alt={article.title} className="h-full w-full object-cover" />
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-[12px] font-medium text-blue-600 dark:text-blue-400">{catLabel}</span>
          {article.supplierId && (
            <a href={"#/supplier/" + article.supplierId} className="inline-flex items-center gap-1 text-[12px] text-blue-500 hover:underline">
              <Building2 size={12} /> {article.authorName}
            </a>
          )}
          {!article.supplierId && (
            <span className="text-[12px] text-gray-500 dark:text-gray-400">{article.authorName}</span>
          )}
          <span className="flex items-center gap-1 text-[12px] text-gray-400"><Clock size={12} /> {article.publishedAt}</span>
          <span className="flex items-center gap-1 text-[12px] text-gray-400"><Eye size={12} /> {article.pvCount.toLocaleString()} 阅读</span>
        </div>

        {/* Title */}
        <h1 className="text-[1.75rem] font-bold text-gray-900 dark:text-gray-100 sm:text-[2rem] leading-tight">{article.title}</h1>

        {/* Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {article.tags.map((t) => (
            <span key={t} className="rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-0.5 text-[11px] text-gray-600 dark:text-gray-300">{t}</span>
          ))}
        </div>

        {/* External link */}
        {article.externalUrl && (
          <a href={article.externalUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-blue-500 hover:underline">
            <ExternalLink size={13} /> 阅读原文
          </a>
        )}

        {/* Content */}
        <div className="mt-8 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
          {article.content}
        </div>

        {/* Author footer */}
        <div className="mt-12 pt-6 border-t border-gray-100 dark:border-gray-700">
          <div className="text-[13px] text-gray-500 dark:text-gray-400">
            作者：{article.authorName}
            {article.supplierId && (
              <a href={"#/supplier/" + article.supplierId} className="ml-2 text-blue-500 hover:underline">
                查看供应商主页 →
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
