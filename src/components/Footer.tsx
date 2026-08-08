import Logo from "./Logo";

const FOOTER_LINKS = [
  { label: "企业名录", href: "#/companies" },
  { label: "供应商", href: "#/suppliers" },
  { label: "数据集", href: "#/datasets" },
  { label: "知识库", href: "#/knowledge" },
  { label: "关于我们", href: "#/about" },
  { label: "合规声明", href: "#/compliance" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-700 px-6 py-10 sm:px-12 md:px-20 lg:px-28 bg-cream dark:bg-gray-900">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo className="h-7 w-7" />
          <div>
            <div className="text-[14px] font-semibold text-gray-900 dark:text-gray-100">
              wismira 具身数据社区
            </div>
            <div className="mt-1 text-[12px] text-gray-500 dark:text-gray-400">
              汇聚具身数据产业力量，共建开放协作社区。
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-5">
          {FOOTER_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[13px] font-medium text-gray-700 transition-colors duration-200 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 border-t border-gray-100 dark:border-gray-700 pt-5 text-[12px] text-gray-500 dark:text-gray-400">
        © 2026 wismira 具身数据社区 · 数据驱动 · 开放协作
      </div>
    </footer>
  );
}
