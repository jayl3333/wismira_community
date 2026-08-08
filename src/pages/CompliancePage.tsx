import { Shield, FileText, Lock, Eye } from "lucide-react";
import PageHeader from "../components/PageHeader";

const SECTIONS = [
  {
    icon: Shield,
    title: "数据安全承诺",
    body: "wismira 具身数据社区致力于保障数据安全与用户隐私。我们要求所有入驻供应商遵守数据安全最佳实践，包括但不限于：数据加密传输（TLS 1.3）、访问控制（RBAC）、操作审计日志、定期安全评估。",
  },
  {
    icon: Lock,
    title: "隐私保护",
    body: "社区不收集、不存储任何具身数据原始文件。所有数据集描述和元信息由供应商自行维护，社区仅提供索引和展示服务。用户个人信息（邮箱、联系方式）仅用于社区服务目的，不会出售或共享给第三方。用户通过咨询表单提交的联系方式仅传递给对应的供应商用于回复，不会被公开展示。",
  },
  {
    icon: FileText,
    title: "数据授权与合规",
    body: "所有在社区展示的数据集必须明确标注授权协议类型（开源 / 学术 / 商业 / 定制）。供应商有责任确保其数据来源合法合规，不包含个人可识别信息（PII）或受版权保护的内容。社区保留下架任何不合规数据集的权利。",
  },
  {
    icon: Eye,
    title: "透明度声明",
    body: "社区展示的供应商信息（企业名称、服务描述、数据集元信息）由供应商自行提供并负责真实性。社区对供应商资质进行基础审核（审核状态标记），但不为供应商服务质量提供担保。用户在选择合作方时应自行进行尽职调查。",
  },
];

export default function CompliancePage() {
  return (
    <div className="min-h-screen bg-cream dark:bg-gray-900">
      <PageHeader
        eyebrow="合规声明"
        title="数据安全与隐私保护"
        description="我们如何保障数据安全、保护用户隐私、确保合规运营。"
      />

      <section className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-soft">
                <span className="flex h-10 w-10 items-center justify-center rounded-card bg-blue-50 dark:bg-blue-900/30 text-blue-500 mb-3">
                  <Icon size={20} />
                </span>
                <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-2">{s.title}</h3>
                <p className="text-[13px] leading-relaxed text-gray-600 dark:text-gray-300">{s.body}</p>
              </div>
            );
          })}
        </div>

        {/* Contact for privacy issues */}
        <div className="mt-8 rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-6">
          <h3 className="text-[14px] font-semibold text-gray-900 dark:text-gray-100 mb-2">隐私问题反馈</h3>
          <p className="text-[13px] leading-relaxed text-gray-600 dark:text-gray-300">
            如果您发现社区中存在侵犯隐私或违反合规要求的内容，请通过关于页面联系社区管理员，或发送邮件至 privacy@wismira.example。我们将在 3 个工作日内响应处理。
          </p>
        </div>
      </section>
    </div>
  );
}
