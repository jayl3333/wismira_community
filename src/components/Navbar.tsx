import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Search, Globe, User } from "lucide-react";
import Logo from "./Logo";
import { useDarkMode } from "../hooks/useDarkMode";
import { useI18n } from "../i18n";
import { useAuth } from "../hooks/useAuth";

const NAV_LINKS = [
  { key: "home", label: "首页", href: "#/" },
  { key: "companies", label: "企业名录", href: "#/companies" },
  { key: "suppliers", label: "供应商", href: "#/suppliers" },
  { key: "datasets", label: "数据集", href: "#/datasets" },
  { key: "knowledge", label: "知识库", href: "#/knowledge" },
  { key: "qa", label: "问答", href: "#/qa" },
  { key: "about", label: "关于", href: "#/about" },
];

type Props = { active: string; onOpenLogin: () => void };

export default function Navbar({ active, onOpenLogin }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchScope, setSearchScope] = useState("all");
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle: toggleTheme } = useDarkMode();
  const { locale, toggleLocale } = useI18n();
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    const scopeMap: Record<string, string> = { all: "datasets", suppliers: "suppliers", companies: "companies", knowledge: "knowledge" };
    window.location.hash = "#/" + (scopeMap[searchScope] ?? "datasets") + "?q=" + encodeURIComponent(q);
    setSearchOpen(false);
    setSearchQuery("");
  };

  // Navbar bg: gradient overlay at top → frosted glass after scroll
  const navBg = scrolled
    ? "bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl shadow-sm"
    : "bg-gradient-to-b from-black/55 via-black/30 to-transparent";

  // Link colors
  const linkBase = "relative text-[12px] sm:text-[13px] font-medium transition-colors duration-200 whitespace-nowrap";
  const linkActive = "text-white";
  const linkActiveScrolled = "text-blue-500 dark:text-blue-400";
  const linkInactive = "text-white/85 hover:text-white";
  const linkInactiveScrolled = "text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100";

  function linkCls(isActive: boolean) {
    if (isActive) return linkBase + " px-3 py-2 rounded-lg " + (scrolled ? linkActiveScrolled : linkActive);
    return linkBase + " px-3 py-2 rounded-lg " + (scrolled ? linkInactiveScrolled : linkInactive);
  }

  // Action button color
  const actionCls = scrolled
    ? "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
    : "text-white/85 hover:bg-white/15";

  return (
    <>
      <nav className={"fixed top-0 left-0 right-0 z-50 transition-all duration-300 " + navBg}>
        <div className="flex items-center justify-between px-4 pt-4 pb-2 sm:px-8 sm:pt-6 sm:pb-2">
          {/* Left: LOGO + name */}
          <a
            href="#/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
            aria-label="wismira 具身数据社区 - 返回首页"
          >
            <Logo className="h-7 w-7 sm:h-8 sm:w-8" />
            <span className={"hidden text-[14px] font-semibold tracking-tight sm:inline " + (scrolled ? "text-gray-900 dark:text-gray-100" : "text-white")}>
              wismira
            </span>
            <span className={"hidden text-[13px] font-medium lg:inline " + (scrolled ? "text-gray-500 dark:text-gray-400" : "text-white/60")}>
              具身数据社区
            </span>
          </a>

          {/* Right: nav links + actions */}
          <div className="flex items-center gap-2">
            {/* Desktop nav */}
            <div className="hidden sm:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a key={link.key} href={link.href} className={linkCls(active === link.key)}>
                  <span className="relative inline-block">
                    {link.label}
                    <span className={
                      "absolute -bottom-0.5 left-0 h-[2px] transition-all duration-300 rounded-full " +
                      (scrolled ? "bg-blue-500" : "bg-white") + " " +
                      (active === link.key ? "w-full" : "w-0 group-hover:w-full")
                    } />
                  </span>
                </a>
              ))}
            </div>

            {/* Actions group */}
            <div className="flex items-center gap-1.5">
              {/* Search */}
              <button onClick={() => setSearchOpen((v) => !v)} className={"flex h-8 w-8 items-center justify-center rounded-lg transition-colors " + actionCls} aria-label="搜索">
                <Search size={16} />
              </button>

              {/* Language toggle */}
              <button onClick={toggleLocale} className={"flex h-8 items-center gap-0.5 rounded-lg px-1.5 text-[11px] font-semibold transition-colors " + actionCls} aria-label="Switch language">
                <Globe size={13} />
                <span className={locale === "zh" ? (scrolled ? "text-blue-500" : "text-blue-300") : ""}>CN</span>
                <span className="opacity-40">/</span>
                <span className={locale === "en" ? (scrolled ? "text-blue-500" : "text-blue-300") : ""}>EN</span>
              </button>

              {/* Dark mode toggle */}
              <button onClick={toggleTheme} className={"flex h-8 w-8 items-center justify-center rounded-lg transition-colors " + actionCls}
                aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}>
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>

              {/* Login / User */}
              {isLoggedIn ? (
                <a href="#/admin/dashboard" className={"flex h-8 items-center gap-1.5 rounded-lg px-2 text-[12px] font-medium transition-colors " + (scrolled ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" : "bg-white/15 text-white")}>
                  <User size={13} /> 后台
                </a>
              ) : (
                <button onClick={onOpenLogin} className={"flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-medium transition-colors " + (scrolled ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-white/15 text-white hover:bg-white/25")}>
                  <User size={13} /> 登录
                </button>
              )}

              {/* Mobile hamburger */}
              <button onClick={() => setMobileOpen((v) => !v)} className={"flex h-8 w-8 items-center justify-center rounded-lg transition-colors sm:hidden " + actionCls}
                aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}>
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Search dropdown with scope */}
      {searchOpen && (
        <div className="fixed top-16 right-4 z-50 w-[min(90vw,440px)] sm:right-8 sm:top-20">
          <form onSubmit={handleSearch} className="rounded-2xl shadow-lift p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索……" autoFocus
                  className="w-full rounded-full border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 pl-10 pr-4 py-2.5 text-[13px] text-gray-900 dark:text-gray-100 outline-none focus:border-blue-500" />
              </div>
              <select value={searchScope} onChange={(e) => setSearchScope(e.target.value)}
                className="shrink-0 rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 text-[12px] text-gray-700 dark:text-gray-300 outline-none">
                <option value="all">全部</option>
                <option value="suppliers">供应商</option>
                <option value="companies">企业</option>
                <option value="datasets">数据集</option>
                <option value="knowledge">知识库</option>
              </select>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="text-[11px] text-gray-400 dark:text-gray-500">🔥 热门搜索：</span>
              {["抓取数据集", "仿真数据", "触觉传感器", "灵巧手操作", "Sim2Real", "EmbodiedBench"].map((kw) => (
                <button key={kw} type="button" onClick={() => { setSearchQuery(kw); }}
                  className="rounded-full bg-gray-100 dark:bg-gray-700 px-2.5 py-0.5 text-[11px] text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600">{kw}</button>
              ))}
            </div>
          </form>
        </div>
      )}

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div className="fixed top-14 left-3 right-3 z-50 rounded-2xl shadow-lift p-3 sm:hidden bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
          {NAV_LINKS.map((link) => (
            <a key={link.key} href={link.href} onClick={() => setMobileOpen(false)}
              className={"block rounded-lg px-4 py-2.5 text-[14px] font-medium transition-colors " +
                (active === link.key ? "text-blue-500 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400" : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700")
              }>{link.label}</a>
          ))}
          <hr className="my-2 border-gray-100 dark:border-gray-700" />
          <button onClick={() => { setMobileOpen(false); onOpenLogin(); }}
            className="block w-full text-left rounded-lg px-4 py-2.5 text-[14px] font-medium text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700">
            👤 登录 / 后台
          </button>
        </div>
      )}
    </>
  );
}
