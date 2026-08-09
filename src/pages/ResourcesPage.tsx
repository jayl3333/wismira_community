import { useState } from "react";
import PageHeader from "../components/PageHeader";
import ApplyModal from "../components/ApplyModal";
import type { Company } from "../types/company";
import { Inbox } from "lucide-react";
import { cbBtn } from "../components/ui/button";

type Props = {
  onOpen: (c: Company) => void;
};

/**
 * ResourcesPage — legacy resource company library.
 * Currently shows an empty state with "apply to list" CTA.
 * In the future this page may be merged into the supplier system.
 * Route: #/resources
 */
export default function ResourcesPage({ onOpen: _onOpen }: Props) {
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <div>
      <PageHeader
        eyebrow="资源公司库"
        title="连接数据、场景、设备、人力等产业资源方"
        description="汇聚具身数据产业上下游资源能力，帮助团队快速找到数据、场景、设备与人才合作方。"
      />

      {/* Apply entry */}
      <div className="bg-cream dark:bg-gray-900 px-6 pb-8 sm:px-12 md:px-20 lg:px-28">
        <button
          onClick={() => setApplyOpen(true)}
          className={cbBtn("primary","sm") + " group"}
        >
          申请入驻
          <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </div>

      {/* Empty state — resource companies not yet populated */}
      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        <div className="rounded-card border border-dashed border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 px-6 py-14 text-center">
          <div className="text-2xl text-gray-300"><Inbox size={28} /></div>
          <p className="mt-3 text-[14px] font-medium text-gray-900 dark:text-gray-100">
            暂无资源公司信息
          </p>
          <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">
            更多数据、场景、设备、人力资源方持续收录中，欢迎点击「申请入驻」提交。
          </p>
        </div>
      </div>

      <ApplyModal open={applyOpen} onClose={() => setApplyOpen(false)} />
    </div>
  );
}
