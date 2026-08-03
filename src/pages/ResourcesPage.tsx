import { useState } from "react";
import PageHeader from "../components/PageHeader";
import CompanyLibrary from "../components/CompanyLibrary";
import ApplyModal from "../components/ApplyModal";
import { RESOURCE_COMPANIES, type BaseCompany } from "../data";

type Props = {
  onOpen: (c: BaseCompany) => void;
};

export default function ResourcesPage({ onOpen }: Props) {
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="资源公司库"
        title="连接数据、场景、设备、人力等产业资源方"
        description="汇聚具身数据产业上下游资源能力，帮助团队快速找到数据、场景、设备与人才合作方。"
      />

      {/* Apply entry — gives empty library an onward action */}
      <div className="bg-cream px-6 pb-8 sm:px-12 md:px-20 lg:px-28">
        <button
          onClick={() => setApplyOpen(true)}
          className="group inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
        >
          申请入驻
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>

      <CompanyLibrary
        companies={RESOURCE_COMPANIES}
        mode="resource"
        onOpen={onOpen}
      />

      <div className="bg-cream px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        <div className="rounded-card border border-dashed border-gray-300 bg-white/60 px-5 py-4 text-center">
          <p className="text-[13px] text-gray-500">
            更多数据、场景、设备、人力资源方持续收录中，欢迎点击「申请入驻」提交。
          </p>
        </div>
      </div>

      <ApplyModal open={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
