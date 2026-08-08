import PageHeader from "../components/PageHeader";
import CompanyCard from "../components/CompanyCard";
import { useCompanyStore } from "../data/CompanyStore";
import type { Company } from "../types/company";

type Props = {
  onSelect: (company: Company) => void;
};

/**
 * CompaniesPage — grid list of all partner companies.
 * Route: #/companies
 */
export default function CompaniesPage({ onSelect }: Props) {
  const { companies } = useCompanyStore();

  return (
    <div>
      <PageHeader
        eyebrow="企业名录"
        title="汇聚全球知名具身智能企业与科研机构"
        description="浏览入驻企业、了解其技术方向与数据产出，发现合作机会。"
      />

      <div className="px-6 pb-16 sm:px-12 md:px-20 lg:px-28">
        {/* Responsive grid: 1 col mobile, 2 col tablet, 4 col desktop */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {companies.map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
              onClick={onSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
