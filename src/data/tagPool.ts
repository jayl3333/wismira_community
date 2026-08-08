/**
 * Global unified tag pool.
 *
 * ALL tags used across the community must come from this pool.
 * Components must NOT accept or render free-form tags.
 *
 * Tags are organized by category for the filter panel.
 */

export interface TagCategory {
  key: string;
  label: string;
  tags: string[];
}

export const TAG_POOL: TagCategory[] = [
  {
    key: "modality",
    label: "数据模态",
    tags: [
      "RGB", "RGB-D", "点云", "触觉", "力觉", "IMU",
      "关节角度", "音频", "热成像", "事件相机", "激光雷达", "多模态",
    ],
  },
  {
    key: "hardware",
    label: "采集硬件",
    tags: [
      "Franka Panda", "Kinova Gen3", "UR5e", "Baxter",
      "RealSense D435i", "ZED 2", "OptiTrack", "GelSight",
      "ATI 力传感器", "Shadow Hand", "Allegro Hand",
    ],
  },
  {
    key: "scenario",
    label: "业务场景",
    tags: [
      "家庭服务", "工业制造", "仓储物流", "医疗康复",
      "零售服务", "农业", "科研教育", "安防巡检",
      "自动驾驶", "人机协作", "实验室研究",
    ],
  },
  {
    key: "tech",
    label: "技术方向",
    tags: [
      "具身大模型", "仿真", "运动控制", "遥操作",
      "视觉抓取", "操作数据", "多模态", "四足机器人",
      "康复机器人", "双臂操作", "仿真平台", "基准",
      "开源", "抓取基准", "仿真生成", "域随机化",
      "Sim2Real", "数据采集", "标注", "质量管控",
      "众包管理", "实验场地", "设备共享", "科研合作",
    ],
  },
  {
    key: "license",
    label: "授权类型",
    tags: ["开源", "商业", "学术", "定制"],
  },
];

/** Flatten all tags into a single deduplicated array. */
export function getAllTags(): string[] {
  const set = new Set<string>();
  TAG_POOL.forEach((cat) => cat.tags.forEach((t) => set.add(t)));
  return Array.from(set).sort();
}

/** Validate that all supplied tags are in the global pool. */
export function validateTags(tags: string[]): boolean {
  const all = new Set(getAllTags());
  return tags.every((t) => all.has(t));
}

/** Get the category for a given tag. */
export function getTagCategory(tag: string): string | undefined {
  return TAG_POOL.find((c) => c.tags.includes(tag))?.key;
}
