import { useState } from "react";
import { ArrowLeft, Eye, MessageSquare, Search, Share2 } from "lucide-react";
import type { Supplier } from "../types/supplier";
import { useSupplierStore } from "../data/SupplierStore";
import { useDatasetStore } from "../data/DatasetStore";
import MediaCarousel from "../components/MediaCarousel";
import InquiryModal from "../components/InquiryModal";
import ReportButton from "../components/ReportButton";
import ShareModal from "../components/ShareModal";
import { MOCK_ARTICLES } from "../data/mockKnowledge";
import { cbBtn } from "../components/ui/button";

type Props = { supplierId: string; onBack: () => void };
type ImageGroup = "site" | "data";
type TabKey = "intro" | "datasets" | "capability" | "cases" | "articles";

export default function SupplierDetailPage({ supplierId, onBack }: Props) {
  const { suppliers } = useSupplierStore();
  const { bySupplier } = useDatasetStore();
  const supplier: Supplier | undefined = suppliers.find((s) => s.id === supplierId);
  const [activeTab, setActiveTab] = useState<TabKey>("intro");
  const [imageGroup, setImageGroup] = useState<ImageGroup>("site");
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  if (!supplier || supplier.auditStatus !== "approved") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
        <div className="text-center">
          <div className="text-4xl mb-4 text-gray-300"><Search size={36} /></div>
          <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">供应商未找到</p>
          <button onClick={onBack} className={cbBtn("primary","sm") + " mt-6"}>
            <ArrowLeft size={16} /> 返回供应商列表
          </button>
        </div>
      </div>
    );
  }

  const currentMedia = imageGroup === "site" ? supplier.siteImages : supplier.dataResourceImages;
  const supplierDatasets = bySupplier(supplier.id);
  const supplierArticles = MOCK_ARTICLES.filter((a) => a.supplierId === supplier.id);

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors">
          <ArrowLeft size={16} /> 返回供应商列表
        </button>
      </div>

      {/* === Top: carousel + info panel === */}
      <section className="px-6 pt-6 pb-10 sm:px-12 md:px-20 lg:px-28">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left: Media carousel with group toggle */}
          <div className="w-full lg:w-[55%]">
            <div className="mb-3 flex gap-2">
              <button onClick={() => setImageGroup("site")} className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors ${
                imageGroup === "site" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}>场地实拍 ({supplier.siteImages.length})</button>
              <button onClick={() => setImageGroup("data")} className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors ${
                imageGroup === "data" ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}>数据资源 ({supplier.dataResourceImages.length})</button>
            </div>
            <MediaCarousel media={currentMedia} entityId={supplier.id} />
          </div>

          {/* Right: Info panel */}
          <div className="w-full lg:w-[45%]">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700">
                <img src={supplier.logo} alt={`${supplier.name} logo`} className="h-full w-full object-cover"
                  onError={(e) => { const t = e.currentTarget; t.style.display = "none"; const p = t.parentElement; if (p) p.innerHTML = `<span class="text-xl font-bold text-gray-400">${supplier.name.charAt(0)}</span>`; }} />
              </div>
              <div>
                <h1 className="text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100 sm:text-[1.5rem]">{supplier.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[11px] text-gray-400 dark:text-gray-500"><Eye size={12} className="inline" /> {supplier.pvCount.toLocaleString()} 浏览</span>
                  <span className="text-[11px] text-gray-400 dark:text-gray-500"><MessageSquare size={12} className="inline" /> {supplier.inquiryCount} 咨询</span>
                </div>
              </div>
            </div>

            <p className="mb-4 text-[14px] leading-relaxed text-gray-500 dark:text-gray-400">{supplier.shortDesc}</p>

            <div className="mb-4 flex flex-wrap gap-2">
              {supplier.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-3 py-1 text-[12px] font-medium text-blue-600 dark:text-blue-400">{tag}</span>
              ))}
            </div>

            <p className="mb-5 text-[13px] leading-relaxed text-gray-600 dark:text-gray-300 line-clamp-4">{supplier.serviceDesc}</p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={() => setInquiryOpen(true)} className={cbBtn("primary","sm")}>
                <MessageSquare size={14} className="inline" /> 咨询供应商
              </button>
              {supplier.canShare !== false && (
                <button onClick={() => setShareOpen(true)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">
                  <Share2 size={13} /> 分享名片
                </button>
              )}
              <ReportButton entityType="supplier" entityId={supplier.id} />
            </div>
          </div>
        </div>
      </section>

      {/* === Bottom: Tabs === */}
      <section className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="flex overflow-x-auto border-b border-gray-100 dark:border-gray-700 px-6 sm:px-12 md:px-20 lg:px-28">
          {(["intro","datasets","capability","cases","articles"] as const).map((key) => {
            const labels: Record<TabKey, string> = { intro: "供应商介绍", datasets: "数据集资源 (" + supplierDatasets.length + ")", capability: "场地 & 硬件", cases: "合作案例", articles: "知识文章 (" + supplierArticles.length + ")" };
            return (
              <button key={key} onClick={() => setActiveTab(key)} className={`shrink-0 border-b-2 px-5 py-3 text-[13px] font-medium transition-colors ${
                activeTab === key ? "border-blue-500 text-blue-500" : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              }`}>{labels[key]}</button>
            );
          })}
        </div>

        <div className="px-6 py-8 sm:px-12 md:px-20 lg:px-28 max-w-3xl">
          {activeTab === "intro" && (
            <div className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line">{supplier.serviceDesc}</div>
          )}

          {activeTab === "datasets" && (
            <div>
              {supplierDatasets.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {supplierDatasets.map((ds) => (
                    <a key={ds.id} href={"#/dataset/" + ds.id} className="flex gap-3 rounded-card border border-gray-100 dark:border-gray-700 bg-cream dark:bg-gray-900 p-4 hover:shadow-soft transition-shadow">
                      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
                        {ds.sampleMedia.length > 0 && ds.sampleMedia[0].type === "image" && (
                          <img src={ds.sampleMedia[0].url} alt={ds.name} className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">{ds.name}</div>
                        <p className="mt-1 text-[12px] leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-2">{ds.shortDesc}</p>
                        <span className="mt-1 inline-block text-[11px] text-blue-500 dark:text-blue-400">查看详情 →</span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {supplier.datasets.map((ds, idx) => (
                    <div key={idx} className="flex gap-3 rounded-card border border-gray-100 dark:border-gray-700 bg-cream dark:bg-gray-900 p-4">
                      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
                        <img src={ds.coverUrl} alt={ds.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-gray-900 dark:text-gray-100">{ds.name}</div>
                        <p className="mt-1 text-[12px] leading-relaxed text-gray-500 dark:text-gray-400">{ds.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "capability" && (
            <div className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line">{supplier.capabilityDesc || "暂无场地与硬件能力信息。"}</div>
          )}

          {activeTab === "cases" && (
            <div className="text-[14px] leading-relaxed text-gray-600 dark:text-gray-300 whitespace-pre-line">{supplier.cases || "暂无合作案例信息。"}</div>
          )}
          {activeTab === "articles" && (
            <div>
              {supplierArticles.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {supplierArticles.map((a) => (
                    <a key={a.id} href={"#/knowledge/" + a.id} className="flex gap-3 rounded-card border border-gray-100 dark:border-gray-700 bg-cream dark:bg-gray-900 p-4 hover:shadow-soft transition-shadow">
                      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-700">
                        <img src={a.coverUrl} alt={a.title} className="h-full w-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">{a.title}</div>
                        <p className="mt-1 text-[12px] text-gray-500 dark:text-gray-400 line-clamp-1">{a.summary}</p>
                        <span className="mt-1 inline-block text-[11px] text-blue-500">阅读 →</span>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-[13px] text-gray-500 dark:text-gray-400">该供应商暂未发布知识文章。</p>
              )}
            </div>
          )}
        </div>
      </section>

      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} supplierId={supplier.id} supplierName={supplier.name} />
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} supplier={supplier} />
    </div>
  );
}
