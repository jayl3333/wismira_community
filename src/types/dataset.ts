import type { MediaItem } from "./supplier";

export type DatasetLicense = "open" | "commercial" | "academic" | "custom";

export type DataModality =
  | "RGB" | "RGB-D" | "点云" | "触觉" | "力觉" | "IMU"
  | "关节角度" | "音频" | "热成像" | "事件相机" | "激光雷达" | "多模态";

/** 数据集版本记录 */
export interface DatasetVersion {
  version: string;
  date: string;
  changes: string;
  sampleCount: number;
}

export interface Dataset {
  id: string;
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
  /** 关联的知识文章 ID 列表（双向关联） */
  relatedArticleIds: string[];
  /** 开源数据集样例下载 URL */
  sampleDownloadUrl?: string;
  /** 当前版本号 */
  version: string;
  /** 版本历史 */
  versions: DatasetVersion[];
  pvCount: number;
}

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
  relatedArticleIds: string[];
  version: string;
}

export type DatasetUpdateParams = Partial<DatasetCreateParams> & { id: string };
