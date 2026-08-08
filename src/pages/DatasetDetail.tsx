import { useState } from "react";
import { ArrowLeft, Copy, Check, Download, ExternalLink, FileText, History } from "lucide-react";
import type { Dataset } from "../types/dataset";
import { useDatasetStore } from "../data/DatasetStore";
import { useSupplierStore } from "../data/SupplierStore";
import { MOCK_ARTICLES } from "../data/mockKnowledge";
import MediaCarousel from "../components/MediaCarousel";

type Props = { datasetId: string; onBack: () => void };

function licenseLabel(license: string): string {
  if (license === "open") return "open";
  if (license === "commercial") return "commercial";
  if (license === "academic") return "academic";
  return "custom";
}

function licenseBadge(license: string): string {
  const base = "rounded-full px-3 py-1 text-[12px] font-medium ";
  if (license === "open") return base + "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400";
  if (license === "commercial") return base + "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400";
  if (license === "academic") return base + "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
  return base + "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300";
}

function licenseEmoji(license: string): string {
  if (license === "open") return "open";
  if (license === "commercial") return "commercial";
  if (license === "academic") return "academic";
  return "custom";
}

function licenseText(license: string): string {
  if (license === "open") return "\u{1F513} 开源";
  if (license === "commercial") return "\u{1F4B0} 商业";
  if (license === "academic") return "\u{1F393} 学术";
  return "\u{1F4DD} 定制";
}

export default function DatasetDetail({ datasetId, onBack }: Props) {
  const { datasets } = useDatasetStore();
  const { suppliers } = useSupplierStore();
  const ds: Dataset | undefined = datasets.find(function (d) { return d.id === datasetId; });
  const [copied, setCopied] = useState(false);

  if (!ds) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
        <div className="text-center">
          <div className="text-4xl mb-4">{'\u{1F4CA}'}</div>
          <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{'数据集未找到'}</p>
          <button onClick={onBack} className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600">
            <ArrowLeft size={16} /> {'返回数据集列表'}
          </button>
        </div>
      </div>
    );
  }

  const supplier = suppliers.find(function (s) { return s.id === ds.supplierId; });
  const supplierHref = "#/supplier/" + ds.supplierId;
  const isCommercial = ds.license === "commercial";
  const relatedArticles = MOCK_ARTICLES.filter(function (a) { return ds.relatedArticleIds.includes(a.id); });

  function handleCopyBibtex() {
    navigator.clipboard.writeText(ds!.bibtex).then(function () {
      setCopied(true);
      setTimeout(function () { setCopied(false); }, 2000);
    });
  }

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      {/* Back nav */}
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors">
          <ArrowLeft size={16} /> {'返回数据集列表'}
        </button>
      </div>

      {/* Hero section */}
      <section className="px-6 pt-6 pb-10 sm:px-12 md:px-20 lg:px-28">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Left: Media carousel */}
          <div className="w-full lg:w-[55%]">
            <MediaCarousel media={ds.sampleMedia} entityId={ds.id} />
          </div>

          {/* Right: Info panel */}
          <div className="w-full lg:w-[45%]">
            <h1 className="text-[1.5rem] font-semibold text-gray-900 dark:text-gray-100 sm:text-[1.75rem]">
              {ds.name}
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-gray-500 dark:text-gray-400">
              {ds.shortDesc}
            </p>

            {supplier && (
              <a href={supplierHref} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-blue-500 hover:text-blue-600 dark:text-blue-400">
                {'归属供应商：'}
                {supplier.name} <ExternalLink size={12} />
              </a>
            )}

            {/* License badge */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className={licenseBadge(ds.license)}>
                {licenseText(ds.license)}
              </span>
              {isCommercial && (
                <span className="text-[12px] text-amber-600 dark:text-amber-400">
                  {'商业数据集需询价获取访问权限'}
                </span>
              )}
            </div>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {ds.tags.map(function (t) {
                return <span key={t} className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">{t}</span>;
              })}
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-3">
                <div className="text-[11px] text-gray-500 dark:text-gray-400">{'样本数量'}</div>
                <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">
                  {(ds.sampleCount / 10000).toFixed(1)} {'万'}
                </div>
              </div>
              {ds.frameRate ? (
                <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-3">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">{'帧率'}</div>
                  <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{ds.frameRate} fps</div>
                </div>
              ) : null}
              {ds.durationSec ? (
                <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-3">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">{'总时长'}</div>
                  <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">
                    {Math.round(ds.durationSec / 60)} {'分钟'}
                  </div>
                </div>
              ) : null}
              <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-3">
                <div className="text-[11px] text-gray-500 dark:text-gray-400">{'浏览量'}</div>
                <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">{ds.pvCount.toLocaleString()}</div>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="mt-5 flex flex-wrap gap-3">
              {!isCommercial ? (
                <a href="#" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 transition-colors">
                  <Download size={14} /> {'下载数据集'}
                </a>
              ) : null}
              {isCommercial ? (
                <a href={supplierHref} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-amber-600 transition-colors">
                  {'💬 联系供应商询价'}
                </a>
              ) : null}
              <button onClick={handleCopyBibtex} className="inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-gray-600 px-5 py-2.5 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                {copied ? <><Check size={14} /> {'已复制'}</> : <><Copy size={14} /> {'复制 BibTeX'}</>}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom: Detail section */}
      <section className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="px-6 py-8 sm:px-12 md:px-20 lg:px-28 max-w-3xl">
          {/* Description */}
          <h2 className="mb-3 text-[1.125rem] font-semibold text-gray-900 dark:text-gray-100">
            {'数据集详细介绍'}
          </h2>
          <p className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line">
            {ds.detail}
          </p>

          {/* Modalities + Hardware */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="mb-2 text-[13px] font-semibold text-gray-900 dark:text-gray-100">
                {'数据模态'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {ds.modalities.map(function (m) {
                  return <span key={m} className="rounded-full bg-purple-50 dark:bg-purple-900/30 px-2.5 py-0.5 text-[11px] font-medium text-purple-600 dark:text-purple-400">{m}</span>;
                })}
              </div>
            </div>
            <div>
              <h3 className="mb-2 text-[13px] font-semibold text-gray-900 dark:text-gray-100">
                {'采集硬件'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {ds.hardware.map(function (h) {
                  return <span key={h} className="rounded-full bg-teal-50 dark:bg-teal-900/30 px-2.5 py-0.5 text-[11px] font-medium text-teal-600 dark:text-teal-400">{h}</span>;
                })}
              </div>
            </div>
          </div>

          {/* Scenario tags */}
          <div className="mt-6">
            <h3 className="mb-2 text-[13px] font-semibold text-gray-900 dark:text-gray-100">
              {'业务场景'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {ds.scenarioTags.map(function (t) {
                return <span key={t} className="rounded-full bg-amber-50 dark:bg-amber-900/30 px-2.5 py-0.5 text-[11px] font-medium text-amber-600 dark:text-amber-400">{t}</span>;
              })}
            </div>
          </div>

          {/* BibTeX */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">
                {'BibTeX 引用'}
              </h3>
              <button onClick={handleCopyBibtex} className="inline-flex items-center gap-1.5 text-[12px] font-medium text-blue-500 hover:text-blue-600 dark:text-blue-400">
                {copied ? <><Check size={12} /> {'已复制'}</> : <><Copy size={12} /> {'一键复制'}</>}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg bg-gray-50 dark:bg-gray-900 p-4 text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed select-all">
              {ds.bibtex}
            </pre>
          </div>

          {/* Version history */}
          {ds.versions.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                <History size={14} /> {'版本历史'}
              </h3>
              <div className="space-y-2">
                {ds.versions.map(function (v) {
                  return (
                    <div key={v.version} className="flex items-start gap-3 rounded-lg border border-gray-100 dark:border-gray-700 p-3 text-[12px]">
                      <span className="shrink-0 rounded bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">v{v.version}</span>
                      <div className="flex-1 min-w-0">
                        <span className="text-gray-700 dark:text-gray-300">{v.changes}</span>
                        <span className="ml-2 text-gray-400">{v.date} · {(v.sampleCount / 10000).toFixed(1)}万样本</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Related articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-3 flex items-center gap-2">
                <FileText size={14} /> {'关联知识文章'}
              </h3>
              <div className="space-y-2">
                {relatedArticles.map(function (a) {
                  return (
                    <a key={a.id} href={"#/knowledge/" + a.id} className="flex items-center gap-3 rounded-lg border border-gray-100 dark:border-gray-700 p-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded bg-gray-100 dark:bg-gray-700">
                        <img src={a.coverUrl} alt={a.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-medium text-gray-900 dark:text-gray-100 truncate">{a.title}</div>
                        <div className="text-[11px] text-gray-500">{a.authorName} · {a.publishedAt}</div>
                      </div>
                      <span className="text-[11px] text-blue-500 shrink-0">{'阅读 →'}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Privacy & License notice */}
          <div className="mt-8 rounded-card border border-gray-100 dark:border-gray-700 bg-cream dark:bg-gray-900 p-5">
            <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {'授权协议与隐私声明'}
            </h3>
            <p className="text-[12px] leading-relaxed text-gray-500 dark:text-gray-400">
              {'本数据集在 '}
              {ds.license === "open" ? '开源协议' : ds.license === "commercial" ? '商业授权' : ds.license === "academic" ? '学术协议' : '定制协议'}
              {'下发布。'}
              {ds.license === "open" ? ' 数据可自由下载、使用、修改与再分发，引用时请使用上述 BibTeX。' : ""}
              {ds.license === "commercial" ? ' 使用者需联系供应商获取商业授权，未经授权不得用于商业用途。' : ""}
              {ds.license === "academic" ? ' 仅供学术研究使用，禁止用于商业目的。引用时请使用上述 BibTeX。' : ""}
              {' 数据中不包含个人可识别信息（PII）。如发现任何隐私问题，请通过社区举报渠道反馈。'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
