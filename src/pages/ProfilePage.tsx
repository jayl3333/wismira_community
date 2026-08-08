import { Heart, Database, Building2, ArrowLeft } from "lucide-react";
import type { UserProfile, FavoriteItem } from "../types/admin";
import { useSupplierStore } from "../data/SupplierStore";
import { useDatasetStore } from "../data/DatasetStore";

const MOCK_USER: UserProfile = {
  id: "user-001",
  name: "张三",
  avatar: "",
  role: "user",
  email: "zhangsan@example.com",
  favoriteSuppliers: ["sup-001", "sup-003"],
  favoriteDatasets: ["ds-001", "ds-004", "ds-006"],
  createdAt: "2026-06-15",
};

type Props = { onBack: () => void };

/**
 * ProfilePage — user profile + favorites placeholder.
 * Route: #/profile
 * No real backend; all data is mock.
 */
export default function ProfilePage({ onBack }: Props) {
  const { suppliers } = useSupplierStore();
  const { datasets } = useDatasetStore();

  const favs: FavoriteItem[] = [
    ...MOCK_USER.favoriteSuppliers.map((id) => {
      const s = suppliers.find((x) => x.id === id);
      return { type: "supplier" as const, id, name: s?.name ?? id, favAt: "2026-07-20" };
    }),
    ...MOCK_USER.favoriteDatasets.map((id) => {
      const d = datasets.find((x) => x.id === id);
      return { type: "dataset" as const, id, name: d?.name ?? id, favAt: "2026-08-01" };
    }),
  ];

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors">
          <ArrowLeft size={16} /> 返回首页
        </button>
      </div>

      <section className="px-6 pt-6 pb-10 sm:px-12 md:px-20 lg:px-28">
        {/* Profile card */}
        <div className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xl font-bold">
              {MOCK_USER.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100">{MOCK_USER.name}</h1>
              <p className="text-[13px] text-gray-500 dark:text-gray-400">{MOCK_USER.email}</p>
              <span className="mt-1 inline-block rounded-full bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400">
                {MOCK_USER.role === "admin" ? "管理员" : MOCK_USER.role === "supplier" ? "供应商" : "普通用户"}
              </span>
            </div>
          </div>
        </div>

        {/* Favorites */}
        <h2 className="mt-8 mb-4 text-[1.125rem] font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Heart size={18} className="text-red-500" /> 我的收藏
        </h2>

        {favs.length > 0 ? (
          <div className="space-y-2">
            {favs.map((fav) => (
              <a
                key={`${fav.type}-${fav.id}`}
                href={"#/" + (fav.type === "supplier" ? "supplier" : "dataset") + "/" + fav.id}
                className="flex items-center gap-3 rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 hover:shadow-soft transition-shadow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-500">
                  {fav.type === "supplier" ? <Building2 size={16} /> : <Database size={16} />}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-gray-900 dark:text-gray-100 truncate">{fav.name}</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    {fav.type === "supplier" ? "供应商" : "数据集"} · 收藏于 {fav.favAt}
                  </div>
                </div>
                <span className="text-[11px] text-gray-400 dark:text-gray-500">查看 →</span>
              </a>
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-dashed border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 px-6 py-10 text-center">
            <p className="text-[13px] text-gray-500 dark:text-gray-400">暂无收藏。浏览供应商和数据集时可以点击 ❤️ 收藏。</p>
          </div>
        )}
      </section>
    </div>
  );
}
