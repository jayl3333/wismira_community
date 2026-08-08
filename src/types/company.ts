/** Company card — used on list pages and detail pages. */
export interface Company {
  id: string;
  /** Logo image URL (relative path like ./assets/images/xxx.png or external URL) */
  logo: string;
  /** Full company name (Chinese + English) */
  name: string;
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
}

/** Parameters for creating a company (admin CRUD). */
export interface CompanyCreateParams {
  logo: string;
  name: string;
  shortDesc: string;
  tags: string[];
  datasetCount: number;
  projectCount: number;
  website: string;
  detail: string;
}

/** Parameters for updating a company (admin CRUD).  All fields optional. */
export type CompanyUpdateParams = Partial<CompanyCreateParams> & { id: string };
