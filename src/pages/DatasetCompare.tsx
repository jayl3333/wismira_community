import { ArrowLeft } from "lucide-react";
import { useDatasetStore } from "../data/DatasetStore";

type Props = { ids: string; onBack: () => void };

/** 资源对比页 Route: #/datasets/compare?ids=ds-001,ds-002 */
export default function DatasetCompare({ ids, onBack }: Props) {
  const { datasets } = useDatasetStore();
  const idList = ids.split(",").filter(Boolean);
  const selected = datasets.filter((d) => idList.includes(d.id));

  if (selected.length < 2) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-gray-900 pt-20">
        <div className="text-center">
          <p className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">请至少选择 2 个数据集进行对比</p>
          <button onClick={onBack} className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600"><ArrowLeft size={16} /> 返回数据集列表</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <div className="px-6 pt-28 pb-16 sm:px-12 md:px-20 lg:px-28">
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors mb-6">
          <ArrowLeft size={16} /> 返回数据集列表
        </button>

        <h1 className="text-[1.5rem] font-bold text-gray-900 dark:text-gray-100 sm:text-[1.75rem] mb-6">数据集对比</h1>

        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <th className="px-5 py-3 text-[11px] font-semibold uppercase text-gray-500 w-28">维度</th>
                {selected.map((ds) => (
                  <th key={ds.id} className="px-5 py-3 text-[13px] font-semibold text-gray-900 dark:text-gray-100">
                    <a href={"#/dataset/" + ds.id} className="hover:text-blue-500">{ds.name}</a>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800/50">
              {[
                { label: "授权类型", render: (d: typeof selected[0]) => d.license === "open" ? "开源" : d.license === "commercial" ? "商业" : d.license },
                { label: "当前版本", render: (d: typeof selected[0]) => "v" + d.version },
                { label: "样本数量", render: (d: typeof selected[0]) => (d.sampleCount / 10000).toFixed(1) + " 万" },
                { label: "数据模态", render: (d: typeof selected[0]) => d.modalities.join(" / ") },
                { label: "采集硬件", render: (d: typeof selected[0]) => d.hardware.join(" / ") },
                { label: "帧率", render: (d: typeof selected[0]) => d.frameRate ? d.frameRate + " fps" : "—" },
                { label: "时长", render: (d: typeof selected[0]) => d.durationSec ? Math.round(d.durationSec / 60) + " 分钟" : "—" },
                { label: "版本数", render: (d: typeof selected[0]) => d.versions.length + " 个版本" },
                { label: "业务场景", render: (d: typeof selected[0]) => d.scenarioTags.join(" / ") },
                { label: "浏览量", render: (d: typeof selected[0]) => d.pvCount.toLocaleString() },
              ].map((row) => (
                <tr key={row.label}>
                  <td className="px-5 py-3 text-[12px] font-medium text-gray-500 dark:text-gray-400">{row.label}</td>
                  {selected.map((ds) => (
                    <td key={ds.id} className="px-5 py-3 text-[13px] text-gray-700 dark:text-gray-300">{row.render(ds)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
