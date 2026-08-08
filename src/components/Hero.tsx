import { useCompanyStore } from "../data/CompanyStore";
import { useDatasetStore } from "../data/DatasetStore";
import { useApprovedSuppliers } from "../data/SupplierStore";

export default function Hero() {
  const supplierCount = useApprovedSuppliers().length;
  const companyCount = useCompanyStore().companies.length;
  const datasetCount = useDatasetStore().datasets.length;

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Video background */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Animated glow orbs — JD Cloud style */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -left-[10%] top-[10%] h-[min(60vw,500px)] w-[min(60vw,500px)] rounded-full bg-gradient-to-br from-blue-500/20 via-teal-400/10 to-transparent blur-[100px] animate-pulse" />
        <div className="absolute -right-[5%] bottom-[15%] h-[min(50vw,420px)] w-[min(70vw,600px)] rounded-full bg-gradient-to-bl from-purple-500/15 via-blue-400/10 to-transparent blur-[120px] animate-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute left-[30%] top-[50%] h-[min(40vw,350px)] w-[min(50vw,450px)] rounded-full bg-gradient-to-tr from-teal-400/10 via-cyan-300/8 to-transparent blur-[90px] animate-pulse" style={{ animationDelay: "3s" }} />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="flex flex-1 items-end px-6 pb-10 sm:px-12 sm:pb-16 md:px-20 lg:px-28 lg:pb-20">
          <div className="max-w-lg sm:max-w-xl">
            {/* Brand badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md px-4 py-1.5 text-[12px] font-medium text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
              wismira 具身数据社区
            </div>

            {/* Gradient headline */}
            <h1 className="mb-4 text-[1.75rem] font-bold leading-[1.12] tracking-tight sm:text-[2.25rem] lg:text-[3rem]">
              <span className="bg-gradient-to-r from-white via-teal-100 to-blue-200 bg-clip-text text-transparent">
                连接具身数据
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-300 to-purple-200 bg-clip-text text-transparent">
                加速智能进化
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mb-6 text-[14px] leading-relaxed text-white/70 sm:text-[15px] max-w-md">
              面向机器人、具身智能行业的数据协作社区 — 展示入驻企业、供应商、数据集资源，连接产业各方力量。
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#/companies"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-gray-900 transition-all duration-200 hover:bg-white/90 hover:shadow-lg hover:shadow-white/20"
              >
                浏览企业名录
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#/datasets"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-[14px] font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 hover:border-white/50"
              >
                探索数据集
              </a>
            </div>

            {/* Stats banner */}
            <div className="mt-10 flex gap-6 sm:gap-10">
              <div className="flex flex-col">
                <span className="text-[1.75rem] font-bold text-white sm:text-[2rem] tabular-nums">
                  {companyCount}+
                </span>
                <span className="text-[12px] text-white/60 sm:text-[13px]">入驻企业</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[1.75rem] font-bold text-white sm:text-[2rem] tabular-nums">
                  {supplierCount}+
                </span>
                <span className="text-[12px] text-white/60 sm:text-[13px]">认证供应商</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[1.75rem] font-bold text-white sm:text-[2rem] tabular-nums">
                  {datasetCount}+
                </span>
                <span className="text-[12px] text-white/60 sm:text-[13px]">数据集资源</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="pb-6 flex justify-center">
          <div className="flex flex-col items-center gap-2 text-white/50">
            <span className="text-[11px]">向下滚动探索</span>
            <span className="h-8 w-[1px] bg-gradient-to-b from-white/60 to-transparent animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
