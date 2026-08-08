import { useMemo, useState } from "react";
import { ArrowUpDown, Search, X, GitCompare } from "lucide-react";
import type { Dataset } from "../types/dataset";
import { useDatasetStore } from "../data/DatasetStore";
import { TAG_POOL } from "../data/tagPool";
import FavoriteButton from "../components/FavoriteButton";

type Props = {
  onSelect: (dataset: Dataset) => void;
};

type SortKey = "pvCount" | "sampleCount" | "name";
type LicenseFilter = "" | "open" | "commercial" | "academic" | "custom";

/**
 * DatasetsPage — dataset list with multi-dimension filter panel.
 * Route: #/datasets
 */
export default function DatasetsPage({ onSelect }: Props) {
  const [search, setSearch] = useState("");
  const [licenseFilter, setLicenseFilter] = useState<LicenseFilter>("");
  const [selectedModalities, setSelectedModalities] = useState<Set<string>>(new Set());
  const [selectedHardware, setSelectedHardware] = useState<Set<string>>(new Set());
  const [selectedScenarios, setSelectedScenarios] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<SortKey>("pvCount");
  const [showFilters, setShowFilters] = useState(false);
  const [compareIds, setCompareIds] = useState<Set<string>>(new Set());

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else if (next.size < 3) next.add(id);
      return next;
    });
  };

  const modalityOptions = TAG_POOL.find((c) => c.key === "modality")?.tags ?? [];
  const hardwareOptions = TAG_POOL.find((c) => c.key === "hardware")?.tags ?? [];
  const scenarioOptions = TAG_POOL.find((c) => c.key === "scenario")?.tags ?? [];

  const { datasets } = useDatasetStore();

  const filtered = useMemo(() => {
    let list = [...datasets];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.shortDesc.toLowerCase().includes(q) ||
          d.tags.some((t) => t.toLowerCase().includes(q)) ||
          d.scenarioTags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    if (licenseFilter) {
      list = list.filter((d) => d.license === licenseFilter);
    }

    if (selectedModalities.size > 0) {
      list = list.filter((d) => d.modalities.some((m) => selectedModalities.has(m)));
    }

    if (selectedHardware.size > 0) {
      list = list.filter((d) => d.hardware.some((h) => selectedHardware.has(h)));
    }

    if (selectedScenarios.size > 0) {
      list = list.filter((d) => d.scenarioTags.some((s) => selectedScenarios.has(s)));
    }

    list.sort((a, b) => {
      if (sortBy === "pvCount") return b.pvCount - a.pvCount;
      if (sortBy === "sampleCount") return b.sampleCount - a.sampleCount;
      return a.name.localeCompare(b.name, "zh");
    });

    return list;
  }, [search, licenseFilter, selectedModalities, selectedHardware, selectedScenarios, sortBy]);

  const toggleFilter = (set: Set<string>, val: string) => {
    const next = new Set(set);
    next.has(val) ? next.delete(val) : next.add(val);
    return next;
  };

  const clearAllFilters = () => {
    setSearch("");
    setLicenseFilter("");
    setSelectedModalities(new Set());
    setSelectedHardware(new Set());
    setSelectedScenarios(new Set());
  };

  const hasFilters =
    search || licenseFilter || selectedModalities.size > 0 || selectedHardware.size > 0 || selectedScenarios.size > 0;

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      {/* Header */}
      <section className="bg-cream dark:bg-gray-900 px-6 pt-28 pb-6 sm:px-12 md:px-20 lg:px-28">
        <span className="text-[12px] font-medium uppercase tracking-wide text-blue-500">数据集</span>
        <h1 className="mt-2 text-[1.5rem] font-semibold tracking-tight text-gray-900 dark:text-gray-100 sm:text-[1.875rem]">
          探索具身智能数据集
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] text-gray-500 dark:text-gray-400">
          按模态、硬件、场景等多维度筛选，找到合适的数据资源。
        </p>
      </section>

      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        {/* Search + Sort bar */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索数据集名称、标签……"
              className="w-full rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 pl-10 pr-4 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none transition-colors focus:border-blue-500 dark:focus:border-blue-400"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"><X size={14} /></button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3.5 py-2.5 text-[12px] text-gray-700 dark:text-gray-300 outline-none"
            >
              <option value="pvCount">按热度排序</option>
              <option value="sampleCount">按样本量排序</option>
              <option value="name">按名称排序</option>
            </select>
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[12px] font-medium transition-colors ${
                showFilters || hasFilters
                  ? "border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  : "border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              }`}
            >
              <ArrowUpDown size={14} />
              筛选 {hasFilters ? `(${selectedModalities.size + selectedHardware.size + selectedScenarios.size + (licenseFilter ? 1 : 0)})` : ""}
            </button>
            {hasFilters && (
              <button onClick={clearAllFilters} className="text-[12px] text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">清除</button>
            )}
          </div>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="mb-6 rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 space-y-4">
            {/* License */}
            <div>
              <div className="mb-2 text-[12px] font-semibold text-gray-700 dark:text-gray-300">授权类型</div>
              <div className="flex flex-wrap gap-2">
                {(["", "open", "academic", "commercial", "custom"] as const).map((v) => (
                  <button key={v} onClick={() => setLicenseFilter(v)} className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                    licenseFilter === v ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}>
                    {v === "" ? "全部" : v === "open" ? "🔓 开源" : v === "commercial" ? "💰 商业" : v === "academic" ? "🎓 学术" : "📝 定制"}
                  </button>
                ))}
              </div>
            </div>
            {/* Modalities */}
            <div>
              <div className="mb-2 text-[12px] font-semibold text-gray-700 dark:text-gray-300">数据模态</div>
              <div className="flex flex-wrap gap-1.5">
                {modalityOptions.map((t) => (
                  <button key={t} onClick={() => setSelectedModalities(toggleFilter(selectedModalities, t))} className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selectedModalities.has(t) ? "bg-purple-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}>{t}</button>
                ))}
              </div>
            </div>
            {/* Hardware */}
            <div>
              <div className="mb-2 text-[12px] font-semibold text-gray-700 dark:text-gray-300">采集硬件</div>
              <div className="flex flex-wrap gap-1.5">
                {hardwareOptions.map((t) => (
                  <button key={t} onClick={() => setSelectedHardware(toggleFilter(selectedHardware, t))} className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selectedHardware.has(t) ? "bg-teal-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}>{t}</button>
                ))}
              </div>
            </div>
            {/* Scenarios */}
            <div>
              <div className="mb-2 text-[12px] font-semibold text-gray-700 dark:text-gray-300">业务场景</div>
              <div className="flex flex-wrap gap-1.5">
                {scenarioOptions.map((t) => (
                  <button key={t} onClick={() => setSelectedScenarios(toggleFilter(selectedScenarios, t))} className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selectedScenarios.has(t) ? "bg-amber-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}>{t}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ds) => (
              <div
                key={ds.id}
                onClick={() => onSelect(ds)}
                className="group relative flex flex-col rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift cursor-pointer"
              >
                {/* Action buttons */}
                <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
                  <button onClick={(e) => { e.stopPropagation(); toggleCompare(ds.id); }}
                    className={"flex h-7 w-7 items-center justify-center rounded-full transition-all " + (compareIds.has(ds.id) ? "bg-blue-500 text-white" : "bg-white/80 text-gray-400 hover:bg-blue-50")}
                    title="加入对比">
                    <GitCompare size={13} />
                  </button>
                  <FavoriteButton entityType="dataset" entityId={ds.id} />
                </div>

                {/* Cover image */}
                {ds.sampleMedia.length > 0 && ds.sampleMedia[0].type === "image" && (
                  <div className="mb-3 h-40 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-700">
                    <img src={ds.sampleMedia[0].url} alt={ds.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">{ds.name}</div>
                <p className="mt-1 text-[12px] leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-2">{ds.shortDesc}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    ds.license === "open" ? "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400" :
                    ds.license === "commercial" ? "bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" :
                    "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  }`}>{ds.license === "open" ? "开源" : ds.license === "commercial" ? "商业" : ds.license === "academic" ? "学术" : "定制"}</span>
                  {ds.modalities.slice(0, 2).map((m) => (
                    <span key={m} className="rounded-full bg-purple-50 dark:bg-purple-900/30 px-2 py-0.5 text-[10px] font-medium text-purple-600 dark:text-purple-400">{m}</span>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">{(ds.sampleCount / 10000).toFixed(1)}万样本</span>
                  <span className="text-[11px] text-gray-500 dark:text-gray-400">{ds.pvCount.toLocaleString()} 浏览</span>
                  <span className="text-blue-500 dark:text-blue-400 text-[11px] transition-transform duration-200 group-hover:translate-x-1">详情 →</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-dashed border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 px-6 py-14 text-center">
            <div className="text-2xl">📊</div>
            <p className="mt-3 text-[14px] font-medium text-gray-900 dark:text-gray-100">无匹配数据集</p>
            <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">尝试调整筛选条件或搜索关键词。</p>
          </div>
        )}

        {/* Compare bar */}
        {compareIds.size >= 2 && (
          <div className="mt-6 rounded-xl border border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[13px] text-blue-700 dark:text-blue-300">
              <GitCompare size={16} />
              已选择 {compareIds.size} 个数据集进行对比（最多3个）
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setCompareIds(new Set())} className="text-[12px] text-gray-500 hover:text-gray-700">清除</button>
              <button onClick={() => {
                const ids = Array.from(compareIds).join(",");
                window.location.hash = "#/datasets/compare?ids=" + ids;
              }} className="rounded-lg bg-blue-500 px-4 py-2 text-[12px] font-medium text-white hover:bg-blue-600 transition-colors">
                开始对比 →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
