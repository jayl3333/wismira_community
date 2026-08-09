/** Company card — used on list pages and detail pages. */
export interface Company {
  id: string;
  /** Logo image URL (relative path like ./assets/images/xxx.png or external URL) */
  logo: string;
  /** Full company name (Chinese + English) */
  name: string;
  /** English alias / brand name, e.g. "AgiBot" (optional) */
  englishName?: string;
  /** One-line short description */
  shortDesc: string;
  /** Tag array */
  tags: string[];
  /** Number of datasets produced/published */
  datasetCount: number;
  /** Number of collaborative projects */
  projectCount: number;
  /** External official website URL */
  website: string;
  /** Full detail / long description text */
  detail: string;
  /** Heat score for ranking display (optional) */
  heat?: number;
  /** Founded year with optional round, e.g. "2023 上市" (optional) */
  founded?: string;
  /** Funding stage label, e.g. "数亿美元" (optional) */
  fundingStage?: string;
  /** Region / country of the company, e.g. "中国" / "美国" (optional) */
  region?: string;
}

/** Parameters for creating a company (admin CRUD). */
export interface CompanyCreateParams {
  logo: string;
  name: string;
  englishName?: string;
  shortDesc: string;
  tags: string[];
  datasetCount: number;
  projectCount: number;
  website: string;
  detail: string;
}

/** Parameters for updating a company (admin CRUD).  All fields optional. */
export type CompanyUpdateParams = Partial<CompanyCreateParams> & { id: string };
