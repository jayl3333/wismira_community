import { Building2, Truck, Database, BookOpen, Cpu, Wifi, Camera, HardDrive, Check, Megaphone, type LucideIcon } from "lucide-react";
import Hero from "../components/Hero";
import { cbBtn } from "../components/ui/button";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useApprovedSuppliers } from "../data/SupplierStore";
import { useCompanyStore } from "../data/CompanyStore";
import { useDatasetStore } from "../data/DatasetStore";


// Hardware / platform showcase — JD Cloud style alternating layout
type ShowcaseItem = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  bullets: string[];
  imageUrl: string;
  reverse?: boolean;
};

const SHOWCASE: ShowcaseItem[] = [
  {
    icon: Camera,
    title: "多模态数据采集能力",
    subtitle: "覆盖 RGB-D、力觉、触觉、IMU、关节角度等主流模态",
    bullets: [
      "支持 200+ 种传感器同步采集与时间对齐",
      "标准化采集流程文档，降低采集门槛",
      "社区供应商提供场地 + 设备一站式服务",
    ],
    imageUrl: "https://placehold.co/600x400/0052ff/ffffff?text=Multi-Modal+Collection",
  },
  {
    icon: Cpu,
    title: "仿真数据规模化生成",
    subtitle: "基于 Isaac Sim、MuJoCo、AI2-THOR 的高保真仿真流水线",
    bullets: [
      "日生成千万级仿真样本，支持域随机化",
      "内置 Sim2Real 迁移验证报告",
      "覆盖工业、家庭、仓储等 50+ 场景模板",
    ],
    imageUrl: "https://placehold.co/600x400/0052ff/ffffff?text=Simulation+Pipeline",
    reverse: true,
  },
  {
    icon: HardDrive,
    title: "高质量数据标注与质检",
    subtitle: "200+ 专业标注员 + 三级质检流程 + 自动化预标注",
    bullets: [
      "支持 2D/3D 框、关键点、语义分割等多标注类型",
      "标注一致性 ≥ 95%，可定制质量标准",
      "交互式标注（DAgger）支持策略迭代优化",
    ],
    imageUrl: "https://placehold.co/600x400/0046db/ffffff?text=Data+Annotation",
  },
];

function AnimateSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, revealed } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={"transition-all duration-700 " + (revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6") + " " + className}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const approvedCount = useApprovedSuppliers().length;
  const companyCount = useCompanyStore().companies.length;
  const datasetCount = useDatasetStore().datasets.length;

  const QUICK = [
    { href: "#/companies", icon: Building2, title: "企业名录", desc: "浏览全球知名具身智能企业与科研机构，查看技术方向与数据产出。", stat: companyCount + " 家企业" },
    { href: "#/suppliers", icon: Truck, title: "供应商", desc: "连接数据采集、标注、仿真与场地服务商，找到合适合作伙伴。", stat: approvedCount + " 家供应商" },
    { href: "#/datasets", icon: Database, title: "数据集", desc: "探索开源/商业具身数据集，按模态、硬件、场景多维度筛选。", stat: datasetCount + " 个数据集" },
    { href: "#/knowledge", icon: BookOpen, title: "知识库", desc: "公开数据集、技术论文、教程视频与社区讨论，一处汇集。", stat: "12 篇内容" },
  ];

  return (
    <div>
      <Hero />

      {/* Quick-entry cards */}
      <section className="bg-cream dark:bg-gray-900 px-6 py-14 sm:px-12 md:px-20 lg:px-28">
        <AnimateSection>
          <div className="mb-8">
            <span className="text-[12px] font-medium uppercase tracking-wide text-blue-500">
              快速进入
            </span>
            <h2 className="mt-2 text-[1.5rem] font-semibold tracking-tight text-gray-900 dark:text-gray-100 sm:text-[1.75rem]">
              选择你感兴趣的方向
            </h2>
            <p className="mt-2 text-[14px] text-gray-500 dark:text-gray-400 max-w-lg">
              一站连接具身数据产业各方力量，找到你需要的数据、工具与合作伙伴。
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK.map((q, i) => {
              const Icon = q.icon;
              return (
                <a
                  key={q.href}
                  href={q.href}
                  className="group flex flex-col gap-3 rounded-card bg-blue-500 dark:bg-blue-600 p-5 transition-all duration-200 hover:-translate-y-1 hover:bg-blue-600 dark:hover:bg-blue-500"
                  style={{ transitionDelay: i * 80 + "ms" }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-card bg-white/15 text-white group-hover:scale-110 transition-transform duration-200">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <div>
                    <span className="text-[14px] font-semibold text-white">{q.title}</span>
                    <span className="mt-1 block text-[12px] leading-relaxed text-white/80">{q.desc}</span>
                  </div>
                  <span className="mt-auto inline-flex items-center justify-between">
                    <span className="text-[11px] font-medium font-mono text-blue-100">{q.stat}</span>
                    <span className={cbBtn("white", "sm") + " pointer-events-none"}>
                      进入
                      <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </AnimateSection>
      </section>

      {/* ─── 供应商入驻 CTA — 醒目入口 ─── */}
      <section className="bg-cream dark:bg-gray-900 px-6 py-8 sm:px-12 md:px-20 lg:px-28">
        <AnimateSection>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 p-8 sm:p-10 lg:p-12">
            {/* Decorative circles */}
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
            <div className="absolute -left-6 -bottom-6 h-24 w-24 rounded-full bg-white/8" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium text-white mb-3 backdrop-blur-sm">
                  <Megaphone size={11} /> 供应商招募
                </span>
                <h2 className="text-[1.5rem] font-bold text-white sm:text-[1.75rem] lg:text-[2rem] leading-tight">
                  拥有采集能力、数据集或场地设备？
                </h2>
                <p className="mt-3 text-[14px] text-white/80 max-w-lg leading-relaxed">
                  入驻 wismira 具身数据社区，展示你的数据采集服务、仿真平台、标注能力或场地设备资源。连接行业头部企业与科研机构，获取商业合作机会。
                </p>
                <div className="mt-4 flex flex-wrap gap-3 text-[13px] text-white/70">
                  <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-blue-200" />免费入驻展示</span>
                  <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-blue-200" />平台审核认证</span>
                  <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-blue-200" />直达企业客户</span>
                  <span className="inline-flex items-center gap-1.5"><Check size={13} className="text-blue-200" />数据集变现</span>
                </div>
              </div>
              <div className="flex shrink-0 flex-col sm:flex-row gap-3">
                <a href="#/register" className={"group " + cbBtn("white", "lg")}>
                  立即入驻
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </a>
                <a href="#/suppliers" className={"group " + cbBtn("white", "lg")}>
                  查看已有供应商
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </a>
              </div>
            </div>
          </div>
        </AnimateSection>
      </section>

      {/* Hardware / platform showcase — JD Cloud alternating layout */}
      <section className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 px-6 py-16 sm:px-12 md:px-20 lg:px-28">
        <AnimateSection>
          <div className="mb-10 text-center">
            <span className="text-[12px] font-medium uppercase tracking-wide text-blue-500">
              平台能力
            </span>
            <h2 className="mt-2 text-[1.5rem] font-semibold tracking-tight text-gray-900 dark:text-gray-100 sm:text-[1.75rem]">
              社区连接的核心能力
            </h2>
            <p className="mt-2 text-[14px] text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              从数据采集到标注质检，从仿真生成到真机验证 — 全链路能力覆盖。
            </p>
          </div>
        </AnimateSection>

        <div className="flex flex-col gap-16 lg:gap-24 max-w-5xl mx-auto">
          {SHOWCASE.map((item, idx) => {
            const Icon = item.icon;
            const { ref, revealed } = useScrollReveal();
            const isReverse = item.reverse ?? false;

            return (
              <div
                key={idx}
                ref={ref}
                className={"flex flex-col gap-8 lg:gap-12 lg:items-center transition-all duration-700 " + (isReverse ? "lg:flex-row-reverse" : "lg:flex-row") + " " + (revealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
              >
                {/* Text side */}
                <div className="flex-1 min-w-0 space-y-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-card bg-blue-50 dark:bg-blue-900/30 text-blue-500">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-[1.25rem] font-semibold text-gray-900 dark:text-gray-100 lg:text-[1.5rem]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-gray-500 dark:text-gray-400">
                    {item.subtitle}
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {item.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-gray-600 dark:text-gray-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Image side */}
                <div className="flex-1 min-w-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-700 shadow-soft">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Community CTA */}
      <section className="bg-cream dark:bg-gray-900 px-6 py-16 sm:px-12 md:px-20 lg:px-28">
        <AnimateSection>
          <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-blue-400 p-8 sm:p-12 text-center text-white">
            <h2 className="text-[1.5rem] font-bold sm:text-[2rem]">加入 wismira 具身数据社区</h2>
            <p className="mt-3 text-[14px] text-white/80 max-w-lg mx-auto">
              无论你是数据采购企业、采集供应商，还是高校科研团队 — 这里都有你的位置。
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="#/companies" className={"group " + cbBtn("white", "md")}>
                浏览企业名录
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
              <a href="#/suppliers" className={"group " + cbBtn("white", "md")}>
                探索供应商
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
            </div>
          </div>
        </AnimateSection>
      </section>
    </div>
  );
}
