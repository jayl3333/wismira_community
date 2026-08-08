/** A single dataset entry under a supplier. */
export interface SupplierDataset {
  name: string;
  desc: string;
  coverUrl: string;
}

/** Audit status for suppliers. */
export type AuditStatus = "pending" | "approved" | "rejected";

/** Media item in image arrays — supports images + videos. */
export interface MediaItem {
  /** URL to the image or video */
  url: string;
  /** "image" or "video" */
  type: "image" | "video";
  /** Optional thumbnail / poster frame for videos */
  poster?: string;
  /** Alt text or description */
  alt?: string;
}

/** Supplier — full type used on list and detail pages. */
export interface Supplier {
  id: string;
  /** Supplier display name */
  name: string;
  /** Logo image URL */
  logo: string;
  /** Short introduction (1–2 sentences) */
  shortDesc: string;
  /** Tag array — must use tags from global tag pool */
  tags: string[];
  /** Audit status — only "approved" suppliers are visible on the front end */
  auditStatus: AuditStatus;
  /** Contact entry point (text or URL) — hidden from public; use inquiry form instead */
  contact: string;
  /** Venue / lab / workshop real photos (images + optional videos) */
  siteImages: MediaItem[];
  /** Data resource sample screenshots (images + optional videos) */
  dataResourceImages: MediaItem[];
  /** Datasets this supplier can provide */
  datasets: SupplierDataset[];
  /** Service description (long text) */
  serviceDesc: string;
  /** Venue & hardware capability description */
  capabilityDesc: string;
  /** Cooperation case studies text */
  cases: string;
  /** Analytics: page view count (placeholder for backend) */
  pvCount: number;
  /** Analytics: inquiry click count (placeholder for backend) */
  inquiryCount: number;
  /** 名片分享次数 */
  shareCount: number;
  /** 是否允许分享名片（管理员可禁用） */
  canShare: boolean;
  /** 供应商自定义亮点标语 */
  tagline?: string;
}

/** Parameters for creating a supplier (admin CRUD). */
export interface SupplierCreateParams {
  name: string;
  logo: string;
  shortDesc: string;
  tags: string[];
  auditStatus: AuditStatus;
  contact: string;
  siteImages: MediaItem[];
  dataResourceImages: MediaItem[];
  datasets: SupplierDataset[];
  serviceDesc: string;
  capabilityDesc: string;
  cases: string;
}

/** Parameters for updating a supplier (admin CRUD). */
export type SupplierUpdateParams = Partial<SupplierCreateParams> & { id: string };
