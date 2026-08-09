import { useState } from "react";
import { AlertTriangle, ArrowLeft, Award, Building2, CheckCircle2, Database, Eye, EyeOff, FileText, MessageCircle, Send, Shield, Star, ThumbsUp, User as UserIcon } from "lucide-react";
import { MOCK_QUESTIONS, MOCK_ANSWERS } from "../data/mockQa";
import { MOCK_DATASETS } from "../data/mockDatasets";
import { MOCK_ARTICLES } from "../data/mockKnowledge";
import { QA_CATEGORIES, type QAQuestion, type AnswererBadge } from "../types/qa";
import MarkdownContent from "../components/MarkdownContent";
import { cbBtn } from "../components/ui/button";

type Props = { questionId: string; onBack: () => void };

const BADGE_MAP: Record<AnswererBadge, { label: string; icon: React.ReactNode; cls: string }> = {
  official: { label: "官方", icon: <Shield size={10} />, cls: "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
  supplier: { label: "认证厂商", icon: <Award size={10} />, cls: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  user: { label: "", icon: null, cls: "hidden" },
};

/** Q&A 详情页 v2 — 文件路径: src/pages/QaDetailPage.tsx · Route: #/qa/:id */
export default function QaDetailPage({ questionId, onBack }: Props) {
  const question = MOCK_QUESTIONS.find((q) => q.id === questionId);
  const [replyText, setReplyText] = useState("");
  const [fuTexts, setFuTexts] = useState<Record<string, string>>({});

  if (!question) return (
    <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
      <div className="text-center"><p className="text-[16px] font-semibold">问题未找到</p><button onClick={onBack} className={cbBtn("primary","sm") + " mt-4"}>返回问答</button></div>
    </div>
  );

  const answers = MOCK_ANSWERS.filter((a) => a.questionId === question.id);
  const relatedDatasets = MOCK_DATASETS.filter((d) => question.relatedDatasetIds.includes(d.id));
  const relatedArticles = MOCK_ARTICLES.filter((a) => question.relatedArticleIds.includes(a.id));

  const handleReply = (e: React.FormEvent) => { e.preventDefault(); alert("回答已提交 (mock)\n[待后端]：回答CRUD + 通知"); setReplyText(""); };
  const handleFollowUp = (answerId: string) => { alert("追问已提交 (mock)\n[待后端]"); setFuTexts((p) => ({ ...p, [answerId]: "" })); };

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mb-6"><ArrowLeft size={16} /> 返回问答</button>
      </div>
      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28 max-w-3xl mx-auto">
        {/* Question header */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 mb-6">
          <div className="flex items-center gap-2 flex-wrap mb-3">
            <span className="rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-0.5 text-[11px] text-gray-600 dark:text-gray-300">
              {(() => { const cat = QA_CATEGORIES.find((c) => c.key === question.category); if (!cat) return null; const Icon = cat.icon; return <><Icon size={11} className="inline" /> {cat.label}</>; })()}
            </span>
            {question.featured && <span className="rounded-full bg-amber-50 dark:bg-amber-900/20 px-2.5 py-0.5 text-[11px] font-medium text-amber-600"><Star size={11} className="inline" /> 精华</span>}
            {question.status === "resolved" && <span className="inline-flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2.5 py-0.5 text-[11px] font-medium text-green-600"><CheckCircle2 size={10} /> 已采纳最优答案</span>}
            {question.anonymous ? <span className="inline-flex items-center gap-1 text-[11px] text-gray-400"><EyeOff size={10} /> 匿名提问</span> : <span className="text-[11px] text-gray-500"><UserIcon size={10} className="inline mr-1" />{question.authorName}</span>}
          </div>
          <h1 className="text-[1.5rem] font-bold text-gray-900 dark:text-gray-100">{question.title}</h1>
          <div className="mt-4">
            <MarkdownContent content={question.content} />
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-4">
            {question.tags.map((t) => <span key={t} className="rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-0.5 text-[11px] text-gray-500">{t}</span>)}
          </div>
          <div className="flex items-center gap-4 mt-3 text-[12px] text-gray-400">
            <span>{question.createdAt}</span><span className="flex items-center gap-1"><Eye size={12} /> {question.pvCount}</span><span className="flex items-center gap-1"><ThumbsUp size={12} /> {question.likeCount}</span>
          </div>
          {/* Related */}
          {(relatedDatasets.length > 0 || relatedArticles.length > 0) && (
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-700 flex flex-wrap gap-2">
              {relatedDatasets.map((d) => <a key={d.id} href={"#/dataset/"+d.id} className="inline-flex items-center gap-1 rounded-full border border-blue-200 dark:border-blue-700 px-3 py-1 text-[11px] text-blue-500"><Database size={10} /> {d.name}</a>)}
              {relatedArticles.map((a) => <a key={a.id} href={"#/knowledge/"+a.id} className="inline-flex items-center gap-1 rounded-full border border-blue-200 dark:border-blue-700 px-3 py-1 text-[11px] text-blue-500"><FileText size={10} /> {a.title}</a>)}
            </div>
          )}
        </div>

        {/* Answers */}
        <h2 className="text-[16px] font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2"><MessageCircle size={16} /> {answers.length} 个回答</h2>
        <div className="space-y-4 mb-8">
          {answers.sort((a) => (a.accepted ? -1 : 1)).map((a) => {
            const badge = BADGE_MAP[a.authorBadge];
            return (
              <div key={a.id} className={"rounded-xl border bg-white dark:bg-gray-800 p-5 " + (a.accepted ? "border-green-300 dark:border-green-700 ring-1 ring-green-200 dark:ring-green-800" : "border-gray-200 dark:border-gray-700")}>
                {/* Author bar */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-[11px] font-bold">{a.authorName.charAt(0)}</div>
                  <div>
                    <span className="text-[13px] font-medium text-gray-900 dark:text-gray-100">{a.authorName}</span>
                    {badge.label && <span className={"ml-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium " + badge.cls}>{badge.icon}{badge.label}</span>}
                  </div>
                  <span className="ml-auto text-[11px] text-gray-400">{a.createdAt}</span>
                </div>
                {a.accepted && <div className="mb-3 inline-flex items-center gap-1 rounded-full bg-green-50 dark:bg-green-900/20 px-2.5 py-0.5 text-[11px] font-medium text-green-600 dark:text-green-400"><CheckCircle2 size={10} /> 提问者采纳</div>}

                {/* Answer content */}
                <div className="text-[14px] leading-relaxed text-gray-700 dark:text-gray-300"><MarkdownContent content={a.content} /></div>

                {/* Actions */}
                <div className="flex items-center gap-4 mt-3 text-[12px] text-gray-400">
                  <button className="flex items-center gap-1 hover:text-blue-500"><ThumbsUp size={12} /> {a.likeCount}</button>
                  <button onClick={() => setFuTexts((p) => ({ ...p, [a.id]: p[a.id] !== undefined ? p[a.id] : "" }))} className="flex items-center gap-1 hover:text-blue-500"><MessageCircle size={12} /> 追问 ({a.followUps.length})</button>
                </div>

                {/* Follow-ups */}
                {a.followUps.length > 0 && (
                  <div className="mt-3 ml-8 space-y-2 border-l-2 border-gray-100 dark:border-gray-700 pl-4">
                    {a.followUps.map((fu) => (
                      <div key={fu.id} className="rounded-lg bg-gray-50 dark:bg-gray-800/50 p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[12px] font-medium text-gray-700 dark:text-gray-300">{fu.authorName}</span>
                          {BADGE_MAP[fu.authorBadge].label && <span className={"inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium " + BADGE_MAP[fu.authorBadge].cls}>{BADGE_MAP[fu.authorBadge].icon}{BADGE_MAP[fu.authorBadge].label}</span>}
                          <span className="text-[10px] text-gray-400 ml-auto">{fu.createdAt}</span>
                        </div>
                        <p className="text-[13px] text-gray-600 dark:text-gray-400">{fu.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Follow-up input */}
                {fuTexts[a.id] !== undefined && (
                  <div className="mt-3 ml-8 flex gap-2">
                    <input value={fuTexts[a.id] ?? ""} onChange={(e) => setFuTexts((p) => ({ ...p, [a.id]: e.target.value }))} placeholder="追问……" className="flex-1 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-3 py-2 text-[12px] outline-none focus:border-blue-500" />
                    <button onClick={() => handleFollowUp(a.id)} className={cbBtn("primary","sm")}><Send size={12} /></button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Reply form */}
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5">
          <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-3">撰写回答</h3>
          <form onSubmit={handleReply}>
            <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} rows={4} placeholder="分享你的技术经验与解决方案（支持Markdown）…" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 px-4 py-3 text-[13px] outline-none focus:border-blue-500 resize-none font-mono" />
            <div className="flex justify-between items-center mt-3">
              <span className="text-[11px] text-gray-400"><AlertTriangle size={11} className="mr-1 inline align-[-1px]" />后端需落地：回答CRUD + 审核 + 通知推送</span>
              <button type="submit" disabled={!replyText.trim()} className={cbBtn("primary","sm")}><Send size={14} /> 提交回答</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
