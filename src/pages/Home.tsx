import { Building2, Layers, BookOpen, type LucideIcon } from "lucide-react";
import Hero from "../components/Hero";

type QuickEntry = {
  href: string;
  icon: LucideIcon;
  title: string;
  desc: string;
};

const QUICK: QuickEntry[] = [
  {
    href: "#/companies",
    icon: Building2,
    title: "产业公司库",
    desc: "浏览全球知名具身智能企业，查看其能力标签。",
  },
  {
    href: "#/resources",
    icon: Layers,
    title: "资源公司库",
    desc: "数据、场景、设备、人力等产业资源方，一站式检索与合作对接。",
  },
  {
    href: "#/knowledge",
    icon: BookOpen,
    title: "知识库",
    desc: "公开数据集、技术论文、教程视频与社区讨论，一处汇集，随时检索。",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero screen — video background scoped here */}
      <Hero />

      {/* Quick-entry band — gives the landing real onward paths */}
      <section className="bg-cream px-6 py-14 sm:px-12 md:px-20 lg:px-28">
        <div className="mb-6">
          <span className="text-[12px] font-medium uppercase tracking-wide text-blue-500">
            快速进入
          </span>
          <h2 className="mt-2 text-[1.375rem] font-semibold tracking-tight text-gray-900 sm:text-[1.5rem]">
            选择你感兴趣的方向
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {QUICK.map((q) => {
            const Icon = q.icon;
            return (
              <a
                key={q.href}
                href={q.href}
                className="group flex flex-col gap-3 rounded-card border border-gray-100 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-card bg-blue-50 text-blue-500">
                  <Icon size={20} strokeWidth={2} />
                </span>
                <span className="text-[14px] font-semibold text-gray-900">
                  {q.title}
                </span>
                <span className="text-[13px] leading-relaxed text-gray-500">
                  {q.desc}
                </span>
                <span className="mt-1 inline-block text-[13px] font-medium text-blue-500 transition-transform duration-200 group-hover:translate-x-0.5">
                  进入 →
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
