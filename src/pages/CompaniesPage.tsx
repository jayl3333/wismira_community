import { useMemo, useState, useRef, useEffect } from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import CompanyCard from "../components/CompanyCard";
import CompanyStats from "../components/CompanyStats";
import { useCompanyStore } from "../data/CompanyStore";
import type { Company } from "../types/company";

type Props = {
  onSelect: (company: Company) => void;
};

type FilterItem = {
  value: string;
  label: string;
  count?: number;
  selected: boolean;
};

type SearchableFilterDropdownProps = {
  label: string;
  activeCount?: number;
  searchPlaceholder: string;
  options: FilterItem[];
  allItem?: { label: string; selected: boolean };
  emptyText?: string;
  mode: "single" | "multi";
  onToggle: (value: string) => void;
  onClear?: () => void;
};

/**
 * SearchableFilterDropdown — 统一搜索胶囊下拉：
 * 顶部带搜索输入，列表最多显示 4 个种类，其余可滚动。
 * 支持单选/多选两种模式。
 */
function SearchableFilterDropdown({
  label,
  activeCount = 0,
  searchPlaceholder,
  options,
  allItem,
  emptyText = "无匹配选项",
  mode,
  onToggle,
  onClear,
}: SearchableFilterDropdownProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const filteredOptions = useMemo(
    () => options.filter((o) => o.label.toLowerCase().includes(search.trim().toLowerCase())),
    [options, search]
  );

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => {
          setOpen((v) => !v);
          setSearch("");
        }}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors ${
          open || activeCount > 0
            ? "border-blue-500 bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400"
            : "border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-blue-400"
        }`}
      >
        {label}
        {activeCount > 0 && (
          <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-500 px-1 text-[10px] font-semibold text-white dark:bg-blue-400">
            {activeCount}
          </span>
        )}
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-60 rounded-xl border border-gray-100 bg-white py-2 shadow-lg dark:border-gray-700 dark:bg-gray-800">
          {/* 搜索胶囊 */}
          <div className="px-3 pb-2">
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-full border border-gray-200 bg-gray-50 px-3.5 py-2 text-[12px] text-gray-700 outline-none transition-colors placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
            />
          </div>

          {/* 仅显示 4 个种类，其余向下滚动 */}
          <div className="max-h-[180px] overflow-y-auto px-1">
            {allItem && (
              <button
                onClick={() => onToggle("")}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                  allItem.selected
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                    : "text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700/50"
                }`}
              >
                <span>{allItem.label}</span>
                {allItem.selected && <Check size={14} className="text-blue-500" />}
              </button>
            )}

            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => {
                if (mode === "multi") {
                  return (
                    <button
                      key={option.value}
                      onClick={() => onToggle(option.value)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                        option.selected
                          ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                          : "text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700/50"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            option.selected
                              ? "border-blue-500 bg-blue-500 text-white"
                              : "border-gray-300 bg-white dark:border-gray-500 dark:bg-gray-800"
                          }`}
                        >
                          {option.selected && <Check size={10} strokeWidth={3} />}
                        </span>
                        {option.label}
                      </span>
                      {option.count !== undefined && option.count > 0 && (
                        <span className="text-[11px] text-gray-400 dark:text-gray-500">
                          {option.count}
                        </span>
                      )}
                    </button>
                  );
                }

                return (
                  <button
                    key={option.value}
                    onClick={() => onToggle(option.value)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                      option.selected
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                        : "text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-700/50"
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="flex items-center gap-2">
                      {option.count !== undefined && option.count > 0 && (
                        <span className="text-[11px] text-gray-400 dark:text-gray-500">
                          {option.count}
                        </span>
                      )}
                      {option.selected && <Check size={14} className="text-blue-500" />}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="px-4 py-3 text-[12px] text-gray-400 dark:text-gray-500">{emptyText}</div>
            )}
          </div>

          {activeCount > 0 && onClear && (
            <div className="border-t border-gray-100 px-3 py-2 dark:border-gray-700">
              <button
                onClick={() => onClear()}
                className="text-[12px] text-blue-500 hover:text-blue-600"
              >
                清除{label}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * CompaniesPage — redesigned grid list of partner companies with a
 * top horizontal filter bar matching the reference screenshot style.
 * Route: #/companies
 */
export default function CompaniesPage({ onSelect }: Props) {
  const { companies } = useCompanyStore();
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [stage, setStage] = useState<string>("");
  const [region, setRegion] = useState<string>("");
  const [page, setPage] = useState(1);

  // 筛选条件变化时回到第一页
  useEffect(() => {
    setPage(1);
  }, [activeTags, stage, region]);

  const tagCounts = useMemo(() => {
    const map = new Map<string, number>();
    companies.forEach((c) => c.tags.forEach((t) => map.set(t, (map.get(t) ?? 0) + 1)));
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [companies]);

  // 国内标准投资轮次（按常规先后顺序）
  const STANDARD_STAGES = [
    "种子轮",
    "天使轮",
    "Pre-A轮",
    "A轮",
    "A+轮",
    "B轮",
    "B+轮",
    "C轮",
    "C+轮",
    "D轮及以后",
    "Pre-IPO",
    "战略融资",
    "已上市",
  ];

  const stageCounts = useMemo(() => {
    const map = new Map<string, number>();
    companies.forEach((c) => c.fundingStage && map.set(c.fundingStage, (map.get(c.fundingStage) ?? 0) + 1));
    return map;
  }, [companies]);

  // 国家/地区标准选项（可筛选范围，含主要国家/地区）
  const REGION_OPTIONS = [
    "中国",
    "美国",
    "日本",
    "韩国",
    "德国",
    "英国",
    "法国",
    "新加坡",
    "加拿大",
    "以色列",
    "瑞士",
    "瑞典",
    "荷兰",
    "澳大利亚",
    "印度",
    "意大利",
    "西班牙",
    "俄罗斯",
    "巴西",
  ];

  const regionOptions = useMemo(() => {
    const set = new Set<string>(REGION_OPTIONS);
    companies.forEach((c) => c.region && set.add(c.region));
    return Array.from(set);
  }, [companies]);

  const tagItems: FilterItem[] = useMemo(
    () =>
      tagCounts.map(([tag, count]) => ({
        value: tag,
        label: tag,
        count,
        selected: activeTags.includes(tag),
      })),
    [tagCounts, activeTags]
  );

  const regionItems: FilterItem[] = useMemo(
    () =>
      regionOptions.map((r) => ({
        value: r,
        label: r,
        selected: region === r,
      })),
    [regionOptions, region]
  );

  const stageItems: FilterItem[] = useMemo(
    () =>
      STANDARD_STAGES.map((s) => ({
        value: s,
        label: s,
        count: stageCounts.get(s) ?? 0,
        selected: stage === s,
      })),
    [STANDARD_STAGES, stageCounts, stage]
  );

  const filtered = useMemo(
    () =>
      companies.filter(
        (c) =>
          (activeTags.length === 0 || activeTags.some((t) => c.tags.includes(t))) &&
          (!stage || c.fundingStage === stage) &&
          (!region || c.region === region)
      ),
    [companies, activeTags, stage, region]
  );

  const hasFilter = activeTags.length > 0 || stage !== "" || region !== "";

  const PAGE_SIZE = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  // 防止筛选后页码越界
  const currentPage = Math.min(page, totalPages);
  const paged = useMemo(
    () => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [filtered, currentPage]
  );

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div>
      {/* Redesigned header */}
      <section className="bg-gradient-to-b from-blue-50 to-transparent px-6 pt-12 pb-8 sm:px-12 md:px-20 lg:px-28">
        <span className="inline-flex items-center rounded-full bg-blue-500 px-3 py-1 text-[12px] font-medium text-white">
          企业名录
        </span>
        <h1 className="mt-4 text-[1.75rem] font-semibold leading-tight text-gray-900 dark:text-gray-100 sm:text-[2rem]">
          汇聚全球知名<span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">具身智能</span>企业与科研机构
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-gray-500 dark:text-gray-400">
          浏览收录企业、了解其技术方向与数据产出，发现合作机会。
        </p>
      </section>

      <CompanyStats companies={companies} />

      <div id="company-results" className="px-6 pb-8 sm:px-12 md:px-20 lg:px-28">
        {/* Horizontal filter bar */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <SearchableFilterDropdown
            label="类型"
            activeCount={activeTags.length}
            searchPlaceholder="输入关键字搜索类型"
            options={tagItems}
            mode="multi"
            onToggle={toggleTag}
            onClear={() => setActiveTags([])}
          />

          <SearchableFilterDropdown
            label="生态"
            activeCount={0}
            searchPlaceholder="输入关键字搜索生态"
            options={[]}
            mode="single"
            onToggle={() => {}}
            emptyText="生态分类即将上线"
          />

          <SearchableFilterDropdown
            label="国家/地区"
            activeCount={region ? 1 : 0}
            searchPlaceholder="输入关键字搜索地区"
            options={regionItems}
            allItem={
              regionOptions.length > 0
                ? { label: "全部地区", selected: region === "" }
                : undefined
            }
            mode="single"
            onToggle={(value) => setRegion(value)}
            onClear={() => setRegion("")}
            emptyText="暂无地区数据"
          />

          <SearchableFilterDropdown
            label="融资状态"
            activeCount={stage ? 1 : 0}
            searchPlaceholder="输入关键字搜索融资状态"
            options={stageItems}
            allItem={{ label: "全部阶段", selected: stage === "" }}
            mode="single"
            onToggle={(value) => setStage(value)}
            onClear={() => setStage("")}
          />

          {hasFilter && (
            <button
              onClick={() => {
                setActiveTags([]);
                setStage("");
                setRegion("");
              }}
              className="ml-auto text-[12px] text-blue-500 hover:text-blue-600"
            >
              清除
            </button>
          )}
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[13px] text-gray-500 dark:text-gray-400">
            共 <strong className="font-semibold text-gray-900 dark:text-gray-100">{filtered.length}</strong> 家企业
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {paged.map((company) => (
            <CompanyCard key={company.id} company={company} onClick={onSelect} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="rounded-card border border-dashed border-gray-300 py-12 text-center text-[13px] text-gray-500 dark:border-gray-600 dark:text-gray-400">
            没有符合条件的企业，试试清除筛选。
          </div>
        )}
      </div>

      {/* 底部分页：编号胶囊 + 左右箭头胶囊 */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-center gap-2 px-6 pb-16 pt-6 sm:px-12 md:px-20 lg:px-28">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            aria-label="上一页"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:border-blue-300 hover:text-blue-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-blue-400 dark:disabled:hover:border-gray-600"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const num = i + 1;
            const active = num === currentPage;
            return (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`flex h-9 min-w-9 items-center justify-center rounded-full px-2 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-blue-500 text-white"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-blue-400"
                }`}
              >
                {num}
              </button>
            );
          })}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            aria-label="下一页"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-colors hover:border-blue-300 hover:text-blue-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-blue-400 dark:disabled:hover:border-gray-600"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
