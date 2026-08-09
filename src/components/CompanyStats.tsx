import { Flame, Calendar, TrendingUp } from "lucide-react";
import type { Company } from "../types/company";
import type { LucideIcon } from "lucide-react";

type Props = {
  companies: Company[];
};

type StatCardProps = {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
};

function StatCard({ icon: Icon, title, children }: StatCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl bg-blue-500 p-5 text-white shadow-md dark:bg-blue-600">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
        <Icon size={20} className="text-white" />
      </div>
      <h3 className="mb-3 text-[16px] font-semibold">{title}</h3>
      {children}
    </div>
  );
}

export default function CompanyStats({ companies }: Props) {
  const byHeat = [...companies]
    .filter((c) => typeof c.heat === "number")
    .sort((a, b) => (b.heat ?? 0) - (a.heat ?? 0))
    .slice(0, 3);

  const byLatest = [...companies]
    .filter((c) => c.founded)
    .sort((a, b) => (b.founded ?? "").localeCompare(a.founded ?? ""))
    .slice(0, 3);

  const byFunding = [...companies]
    .filter((c) => c.fundingStage)
    .slice(0, 3);

  return (
    <section className="px-6 pb-12 sm:px-12 md:px-20 lg:px-28">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Heat ranking */}
        <StatCard icon={Flame} title="热度排名">
          <ul className="space-y-2.5">
            {byHeat.map((c, i) => (
              <li key={c.id} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-[11px] font-semibold">
                  {i + 1}
                </span>
                <span className="flex-1 truncate text-[13px] text-white/90">{c.name}</span>
                <span className="text-[12px] font-mono font-semibold text-white">{c.heat}</span>
              </li>
            ))}
          </ul>
        </StatCard>

        {/* Latest founded */}
        <StatCard icon={Calendar} title="最新成立">
          <ul className="space-y-2.5">
            {byLatest.map((c) => (
              <li key={c.id} className="flex items-center justify-between">
                <span className="truncate text-[13px] text-white/90">{c.name}</span>
                <span className="text-[12px] font-mono font-semibold text-white">{c.founded}</span>
              </li>
            ))}
          </ul>
        </StatCard>

        {/* Funding overview */}
        <StatCard icon={TrendingUp} title="融资阶段概览">
          <ul className="space-y-2.5">
            {byFunding.map((c) => (
              <li key={c.id} className="flex items-center justify-between">
                <span className="truncate text-[13px] text-white/90">{c.name}</span>
                <span className="whitespace-nowrap text-[12px] font-semibold text-white">{c.fundingStage}</span>
              </li>
            ))}
          </ul>
        </StatCard>
      </div>
    </section>
  );
}
