/**
 * Dataset type — many-to-one with Supplier.
 *
 * Route: /datasets (list)  /dataset/:id (detail)
 */

import type { MediaItem } from "./supplier";

/** License / authorization type for a dataset. */
export type DatasetLicense =
  | "open"        // 开源 — free to download
  | "commercial"  // 商业 — inquiry required
  | "academic"    // 学术 — free for research only
  | "custom";     // 定制 — negotiated terms

/** Data modality tags (must come from global tag pool). */
export type DataModality =
  | "RGB"
  | "RGB-D"
  | "点云"
  | "触觉"
  | "力觉"
  | "IMU"
  | "关节角度"
  | "音频"
  | "热成像"
  | "事件相机"
  | "激光雷达"
  | "多模态";

export interface Dataset {
  id: string;
  /** FK — which supplier owns this dataset */
  supplierId: string;
  /** Human-readable dataset name */
  name: string;
  /** Short description (1–2 sentences) */
  shortDesc: string;
  /** Full detailed description */
  detail: string;
  /** Data modality tags */
  modalities: DataModality[];
  /** Collection hardware (e.g. "Franka Emika Panda", "RealSense D435i") */
  hardware: string[];
  /** Number of samples / frames */
  sampleCount: number;
  /** Frame rate (fps), if applicable */
  frameRate?: number;
  /** Total duration in seconds, if applicable */
  durationSec?: number;
  /** Sample images + optional preview videos */
  sampleMedia: MediaItem[];
  /** License type */
  license: DatasetLicense;
  /** BibTeX citation text */
  bibtex: string;
  /** General tags (from global pool) */
  tags: string[];
  /** Business scenario tags (from global pool) */
  scenarioTags: string[];
  /** Analytics: page view count placeholder */
  pvCount: number;
}

/** Parameters for creating a dataset (admin CRUD). */
export interface DatasetCreateParams {
  supplierId: string;
  name: string;
  shortDesc: string;
  detail: string;
  modalities: DataModality[];
  hardware: string[];
  sampleCount: number;
  frameRate?: number;
  durationSec?: number;
  sampleMedia: MediaItem[];
  license: DatasetLicense;
  bibtex: string;
  tags: string[];
  scenarioTags: string[];
}

/** Parameters for updating a dataset (admin CRUD). */
export type DatasetUpdateParams = Partial<DatasetCreateParams> & { id: string };
