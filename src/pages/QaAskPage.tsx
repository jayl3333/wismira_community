import { useState, useEffect } from "react";
import { AlertTriangle, ArrowLeft, CheckCircle, Eye, EyeOff, Lightbulb, Save, Send } from "lucide-react";
import { TAG_POOL } from "../data/tagPool";
import { QA_CATEGORIES, type QaCategory, type QaDraft } from "../types/qa";
import { cbBtn } from "../components/ui/button";

const DRAFT_KEY = "wismira-qa-draft";

function loadDraft(): QaDraft | null {
  try { const raw = localStorage.getItem(DRAFT_KEY); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function saveDraft(d: QaDraft) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch {/*ignore*/} }
function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch {/*ignore*/} }

/** 提问页 v2 — 文件路径: src/pages/QaAskPage.tsx · Route: #/qa/ask */
export default function QaAskPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<QaCategory | "">("");
  const [tags, setTags] = useState<string[]>([]);
  const [relatedDs, setRelatedDs] = useState("");
  const [relatedKa, setRelatedKa] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [draftRestored, setDraftRestored] = useState(false);

  const allTags = TAG_POOL.flatMap((c) => c.tags).slice(0, 30);

  // Restore draft
  useEffect(() => {
    const d = loadDraft();
    if (d && !draftRestored) {
      setTitle(d.title); setContent(d.content); setCategory(d.category);
      setTags(d.tags); setAnonymous(d.anonymous);
      setRelatedDs(d.relatedDatasetIds.join(","));
      setRelatedKa(d.relatedArticleIds.join(","));
      setDraftRestored(true);
    }
  }, [draftRestored]);

  // Auto-save draft
  useEffect(() => {
    if (!title && !content) return;
    const timer = setTimeout(() => {
      saveDraft({ title, content, category, tags, relatedDatasetIds: relatedDs.split(",").filter(Boolean), relatedArticleIds: relatedKa.split(",").filter(Boolean), anonymous, savedAt: Date.now() });
    }, 2000);
    return () => clearTimeout(timer);
  }, [title, content, category, tags, relatedDs, relatedKa, anonymous]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[mock] QA question:", { title, content, category, tags, anonymous });
    clearDraft();
    setSubmitted(true);
  };

  if (submitted) return (
    <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
      <div className="text-center">
        <CheckCircle size={44} className="mx-auto mb-4 text-blue-500" />
        <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">问题已提交</p>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-[13px] text-gray-500"><AlertTriangle size={13} className="text-amber-500" /> 后端需落地：问题提交API + 内容审核</p>
        <a href="#/qa" className={cbBtn("primary","sm") + " mt-6"}>返回问答</a>
      </div>
    </div>
  );

  const canSubmit = title.trim() && content.trim() && category;

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 pb-16 sm:px-12 md:px-20 lg:px-28 max-w-2xl mx-auto">
        <a href="#/qa" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mb-6"><ArrowLeft size={16} /> 返回问答</a>

        {/* Draft banner */}
        {loadDraft() && !submitted && (
          <div className="mb-5 rounded-xl border border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/20 p-3 flex items-center justify-between">
            <span className="text-[12px] text-amber-700 dark:text-amber-400"><Save size={12} className="inline mr-1" />已自动保存草稿</span>
            <button onClick={() => { clearDraft(); setTitle(""); setContent(""); setCategory(""); setTags([]); }} className="text-[11px] text-amber-600 hover:underline">清除草稿</button>
          </div>
        )}

        <h1 className="text-[1.5rem] font-bold text-gray-900 dark:text-gray-100 mb-2">提出技术问题</h1>
        <p className="text-[13px] text-gray-500 dark:text-gray-400 mb-6">聚焦具身智能、传感器标定、数据采集与嵌入式研发疑难</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Category */}
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-gray-700 dark:text-gray-300">技术分类 *</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {QA_CATEGORIES.map((c) => (
                <button key={c.key} type="button" onClick={() => setCategory(c.key)}
                  className={"flex items-center gap-1.5 rounded-lg border px-3 py-2.5 text-[12px] font-medium transition-colors " + (category === c.key ? "border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:border-gray-300")}>
                  <c.icon size={13} className="inline" /> {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">问题标题 *</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="简要描述你的技术问题（建议包含：硬件型号/环境/现象）"
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-[13px] outline-none focus:border-blue-500" />
          </div>

          {/* Content — Markdown */}
          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">详细描述 * <span className="text-gray-400 font-normal">(Markdown)</span></label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={10}
              placeholder={"## 环境\n- 硬件型号：...\n- 软件版本：...\n- 配置参数：...\n\n## 现象\n具体描述遇到的问题\n\n## 已尝试\n已排查的步骤和结果\n\n## 期望\n希望达到的效果"}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-[13px] font-mono outline-none focus:border-blue-500 resize-none" />
            <p className="mt-1 text-[11px] text-gray-400"><Lightbulb size={12} className="inline" /> 使用 Markdown 格式，支持代码块、列表、图片URL。Ctrl+S 保存草稿。</p>
          </div>

          {/* Tags */}
          <div>
            <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">标签</label>
            <div className="flex flex-wrap gap-1.5">{allTags.map((t) => (
              <button key={t} type="button" onClick={() => setTags((p) => p.includes(t) ? p.filter((x) => x !== t) : [...p, t].slice(0, 5))}
                className={"rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors " + (tags.includes(t) ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300")}>{t}</button>
            ))}</div>
          </div>

          {/* Related datasets/articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">关联数据集ID（逗号分隔）</label>
              <input value={relatedDs} onChange={(e) => setRelatedDs(e.target.value)} placeholder="ds-001,ds-003" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="mb-1 block text-[13px] font-medium text-gray-700 dark:text-gray-300">关联文章ID（逗号分隔）</label>
              <input value={relatedKa} onChange={(e) => setRelatedKa(e.target.value)} placeholder="ka-001,ka-003" className="w-full rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2.5 text-[13px] outline-none focus:border-blue-500" />
            </div>
          </div>

          {/* Anonymous toggle */}
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setAnonymous(!anonymous)}
              className={"inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium transition-colors " + (anonymous ? "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300")}>
              {anonymous ? <EyeOff size={13} /> : <Eye size={13} />}
              {anonymous ? "匿名提问" : "实名提问"}
            </button>
            <span className="text-[11px] text-gray-400">匿名提问前台不显示身份，管理员后台可溯源</span>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between pt-2">
            <span className="flex items-center gap-1 text-[11px] text-gray-400"><AlertTriangle size={11} className="text-amber-500" /> 后端需落地：提问API + 内容审核 + 图片OSS上传</span>
            <button type="submit" disabled={!canSubmit} className={cbBtn("primary","md")}><Send size={14} /> 发布问题</button>
          </div>
        </form>
      </div>
    </div>
  );
}
