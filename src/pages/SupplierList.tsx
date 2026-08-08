import PageHeader from "../components/PageHeader";
import SupplierCard from "../components/SupplierCard";
import { useApprovedSuppliers } from "../data/SupplierStore";
import type { Supplier } from "../types/supplier";

type Props = { onSelect: (supplier: Supplier) => void };

export default function SupplierListPage({ onSelect }: Props) {
  const approved = useApprovedSuppliers();

  return (
    <div>
      <PageHeader
        eyebrow="供应商"
        title="连接数据采集、标注、仿真与场地服务商"
        description="浏览供应商能力介绍、数据集资源、场地设备信息，找到合适的合作伙伴。"
      />

      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        {approved.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {approved.map((supplier) => (
              <SupplierCard key={supplier.id} supplier={supplier} onClick={onSelect} />
            ))}
          </div>
        ) : (
          <div className="rounded-card border border-dashed border-gray-300 dark:border-gray-600 bg-white/60 dark:bg-gray-800/60 px-6 py-14 text-center">
            <div className="text-2xl">{'\u{1F4ED}'}</div>
            <p className="mt-3 text-[14px] font-medium text-gray-900 dark:text-gray-100">暂无已审核供应商</p>
            <p className="mt-1 text-[13px] text-gray-500 dark:text-gray-400">供应商正在持续收录中，敬请期待。</p>
          </div>
        )}
      </div>
    </div>
  );
}
