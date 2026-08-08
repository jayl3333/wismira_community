import type { Dataset } from "../types/dataset";

const SAMPLE_IMG = (i: number, label: string) =>
  `https://placehold.co/800x600/0d9488/ffffff?text=${encodeURIComponent(label)}+${i}`;

const SAMPLE_VID = (i: number, label: string) =>
  `https://placehold.co/800x600/9333ea/ffffff?text=${encodeURIComponent(label)}+Video+${i}`;

export const MOCK_DATASETS: Dataset[] = [
  {
    id: "ds-001",
    supplierId: "sup-001",
    name: "双臂操作抓取数据集 v3",
    shortDesc: "包含 5 万组双臂协同抓取样本，覆盖 200+ 日常物品，含 RGB-D 与力觉真值。",
    detail:
      "该数据集由深蓝数据工场在标准化采集实验室中录制，使用两台 Franka Emika Panda 机械臂同步操作。每一条样本包含：4 视角 RGB-D 视频流（RealSense D435i）、机械臂关节角度与力矩、ATI 六维力/力矩传感器读数、物体 6D 位姿真值（OptiTrack 捕捉）。\n\n数据经过严格质检，标注了抓取成功/失败标签、操作动作类型（抓取、放置、推、拉、旋转）、操作物体类别。适用于端到端 VLA 模型训练、抓取策略评估、Sim2Real 迁移验证。",
    modalities: ["RGB-D", "力觉", "关节角度"],
    hardware: ["Franka Panda", "RealSense D435i", "OptiTrack", "ATI 力传感器"],
    sampleCount: 50000,
    frameRate: 30,
    durationSec: 18000,
    sampleMedia: [
      { url: SAMPLE_IMG(1, "抓取"), type: "image", alt: "双臂抓取样例 1" },
      { url: SAMPLE_IMG(2, "抓取"), type: "image", alt: "双臂抓取样例 2" },
      { url: SAMPLE_VID(1, "抓取"), type: "video", poster: SAMPLE_IMG(3, "视频封面"), alt: "抓取操作演示视频" },
      { url: SAMPLE_IMG(4, "抓取"), type: "image", alt: "双臂抓取样例 4" },
    ],
    license: "open",
    bibtex:
      `@dataset{deepblue_grasp_v3,\n` +
      `  title     = {Dual-Arm Grasping Dataset v3},\n` +
      `  author    = {DeepBlue DataWorks},\n` +
      `  year      = {2026},\n` +
      `  note      = {50k samples, 200+ objects, RGB-D + force}},\n` +
      `  url       = {https://wismira.example/datasets/ds-001}\n` +
      `}`,
    tags: ["数据采集", "RGB-D", "力觉"],
    scenarioTags: ["实验室研究", "工业制造"],
    relatedArticleIds: ["ka-001"], version: "3.0",
    versions: [{ version: "1.0", date: "2025-06", changes: "初始版本：2万组基础抓取样本", sampleCount: 20000 }, { version: "2.0", date: "2025-12", changes: "新增100+物体类别，增加力觉真值", sampleCount: 35000 }, { version: "3.0", date: "2026-03", changes: "扩展至5万组，增加OptiTrack位姿真值", sampleCount: 50000 }],
    sampleDownloadUrl: "https://example.com/samples/ds-001-sample.zip", pvCount: 4820,
  },
  {
    id: "ds-002",
    supplierId: "sup-001",
    name: "灵巧手操作轨迹数据集",
    shortDesc:
      "五指灵巧手在 50 种精细操作任务中的关节角度与力矩数据，含人类遥操作示教轨迹。",
    detail:
      "本数据集使用 Shadow Hand 五指灵巧手采集，覆盖 50 种精细操作任务（拧瓶盖、插钥匙、穿线、叠布等）。每条轨迹包含：灵巧手关节角度（24 DOF）、指尖触觉阵列读数（GelSight）、物体运动真值、人类遥操作示教轨迹（用于 DAgger 等交互式训练）。\n\n数据用于灵巧操作策略学习、触觉感知模型训练、人机技能迁移研究。",
    modalities: ["触觉", "关节角度", "RGB-D"],
    hardware: ["Shadow Hand", "GelSight", "RealSense D435i"],
    sampleCount: 8000,
    frameRate: 60,
    durationSec: 4800,
    sampleMedia: [
      { url: SAMPLE_IMG(5, "灵巧手"), type: "image", alt: "灵巧手操作样例 1" },
      { url: SAMPLE_IMG(6, "灵巧手"), type: "image", alt: "灵巧手操作样例 2" },
      { url: SAMPLE_VID(2, "灵巧手"), type: "video", poster: SAMPLE_IMG(7, "视频封面"), alt: "灵巧手操作演示视频" },
      { url: SAMPLE_IMG(8, "灵巧手"), type: "image", alt: "触觉数据可视化" },
    ],
    license: "academic",
    bibtex:
      `@dataset{deepblue_dexterous_v1,\n` +
      `  title     = {Dexterous Hand Manipulation Trajectory Dataset},\n` +
      `  author    = {DeepBlue DataWorks},\n` +
      `  year      = {2026},\n` +
      `  note      = {8k trajectories, 50 tasks, tactile + joint}},\n` +
      `  url       = {https://wismira.example/datasets/ds-002}\n` +
      `}`,
    tags: ["数据采集", "触觉"],
    scenarioTags: ["实验室研究", "人机协作"],
    relatedArticleIds: ["ka-001"], version: "1.0",
    versions: [{ version: "1.0", date: "2026-01", changes: "初始版本：8000条灵巧手操作轨迹", sampleCount: 8000 }],
    sampleDownloadUrl: undefined, pvCount: 3150,
  },
  {
    id: "ds-003",
    supplierId: "sup-002",
    name: "多视角操作视频数据集",
    shortDesc:
      "8 台 RGB-D 相机同步录制的操作视频，含相机内参与外参标定数据。",
    detail:
      "极目实验室在标准化实验台位上部署 8 台 ZED 2 双目相机，从不同视角同步录制操作过程。数据集包含：8 视角 RGB-D 视频流（30fps）、每台相机的精确内外参标定、场景点云重建结果。覆盖 20 种常见操作任务（抓取、放置、推拉、旋拧等）。\n\n适用于多视角操作理解、3D 场景重建、NeRF/3D Gaussian Splatting 新视角合成研究。",
    modalities: ["RGB-D", "多模态"],
    hardware: ["ZED 2", "UR5e"],
    sampleCount: 12000,
    frameRate: 30,
    durationSec: 7200,
    sampleMedia: [
      { url: SAMPLE_IMG(11, "多视角"), type: "image", alt: "多视角样例 1" },
      { url: SAMPLE_IMG(12, "多视角"), type: "image", alt: "多视角样例 2" },
      { url: SAMPLE_IMG(13, "多视角"), type: "image", alt: "多视角样例 3" },
    ],
    license: "open",
    bibtex:
      `@dataset{jimu_multiview_v1,\n` +
      `  title     = {Multi-View Manipulation Video Dataset},\n` +
      `  author    = {Jimu Lab},\n` +
      `  year      = {2026},\n` +
      `  note      = {8-view RGB-D, 20 tasks, calibrated}},\n` +
      `  url       = {https://wismira.example/datasets/ds-003}\n` +
      `}`,
    tags: ["RGB-D", "多模态", "科研合作"],
    scenarioTags: ["实验室研究", "科研教育"],
    relatedArticleIds: ["ka-004"], version: "2.0",
    versions: [{ version: "1.0", date: "2025-09", changes: "初始版本：6台相机录制", sampleCount: 6000 }, { version: "2.0", date: "2026-02", changes: "扩展至8台相机，新增相机标定数据", sampleCount: 12000 }],
    sampleDownloadUrl: "https://example.com/samples/ds-003-sample.zip", pvCount: 2100,
  },
  {
    id: "ds-004",
    supplierId: "sup-003",
    name: "大规模抓取仿真数据集",
    shortDesc:
      "基于 Isaac Sim 生成的百万级抓取仿真样本，含域随机化参数配置。",
    detail:
      "万象仿真平台基于 NVIDIA Isaac Sim 高保真渲染引擎，生成百万级抓取仿真样本。覆盖 500+ 3D 物体模型、50 种桌面/货架/箱柜场景布局。每条样本包含：RGB-D 渲染图像、精确分割掩码、物体 6D 位姿、夹具开合状态、域随机化参数（光照、纹理、相机位姿）。\n\n数据集自带 Sim2Real 迁移验证报告，使用域随机化策略训练的模型在真机上的抓取成功率达到 85%+。适用于大规模预训练、数据增强、域自适应研究。",
    modalities: ["RGB-D", "多模态"],
    hardware: ["Franka Panda", "RealSense D435i"],
    sampleCount: 1000000,
    frameRate: undefined,
    durationSec: undefined,
    sampleMedia: [
      { url: SAMPLE_IMG(21, "仿真抓取"), type: "image", alt: "仿真抓取样例 1" },
      { url: SAMPLE_IMG(22, "仿真抓取"), type: "image", alt: "仿真抓取样例 2" },
      { url: SAMPLE_VID(4, "仿真"), type: "video", poster: SAMPLE_IMG(23, "视频封面"), alt: "仿真抓取演示视频" },
      { url: SAMPLE_IMG(24, "仿真抓取"), type: "image", alt: "域随机化样例" },
    ],
    license: "commercial",
    bibtex:
      `@dataset{vientiane_grasp_sim_1M,\n` +
      `  title     = {Large-Scale Simulated Grasping Dataset},\n` +
      `  author    = {Vientiane Sim},\n` +
      `  year      = {2026},\n` +
      `  note      = {1M samples, Isaac Sim, domain randomized}},\n` +
      `  url       = {https://wismira.example/datasets/ds-004}\n` +
      `}`,
    tags: ["仿真生成", "Sim2Real", "域随机化"],
    scenarioTags: ["工业制造", "仓储物流"],
    relatedArticleIds: ["ka-002"], version: "1.0",
    versions: [{ version: "1.0", date: "2026-04", changes: "初始版本：百万级仿真抓取样本", sampleCount: 1000000 }],
    sampleDownloadUrl: undefined, pvCount: 6100,
  },
  {
    id: "ds-005",
    supplierId: "sup-003",
    name: "家庭场景交互数据集",
    shortDesc:
      "AI2-THOR 环境中的家庭任务交互数据，含动作序列与环境状态记录。",
    detail:
      "基于 AI2-THOR 交互式家庭仿真环境，生成大规模家庭场景任务数据。覆盖 120 种房间布局、200+ 可交互物体、30 种家庭任务（整理、清洁、烹饪、取物等）。每条样本记录：RGB-D 图像序列、动作序列（移动、抓取、打开、关闭等）、环境状态变化（物体位置、开关状态、容器内容）。\n\n适用于家庭服务机器人任务规划、视觉导航、交互式操作策略研究。",
    modalities: ["RGB-D", "多模态"],
    hardware: ["仿真平台"],
    sampleCount: 200000,
    frameRate: 10,
    durationSec: 72000,
    sampleMedia: [
      { url: SAMPLE_IMG(31, "家庭交互"), type: "image", alt: "家庭场景样例 1" },
      { url: SAMPLE_IMG(32, "家庭交互"), type: "image", alt: "家庭场景样例 2" },
      { url: SAMPLE_IMG(33, "家庭交互"), type: "image", alt: "家庭场景样例 3" },
      { url: SAMPLE_VID(5, "家庭"), type: "video", poster: SAMPLE_IMG(34, "视频封面"), alt: "家庭任务演示视频" },
    ],
    license: "academic",
    bibtex:
      `@dataset{vientiane_home_interact_v1,\n` +
      `  title     = {Home Environment Interaction Dataset},\n` +
      `  author    = {Vientiane Sim},\n` +
      `  year      = {2026},\n` +
      `  note      = {200k samples, AI2-THOR, 30 tasks}},\n` +
      `  url       = {https://wismira.example/datasets/ds-005}\n` +
      `}`,
    tags: ["仿真生成", "多模态"],
    scenarioTags: ["家庭服务", "科研教育"],
    relatedArticleIds: [], version: "1.0",
    versions: [{ version: "1.0", date: "2026-05", changes: "初始版本：20万组家庭场景交互数据", sampleCount: 200000 }],
    sampleDownloadUrl: "https://example.com/samples/ds-005-sample.zip", pvCount: 2800,
  },
  {
    id: "ds-006",
    supplierId: "sup-002",
    name: "触觉传感器标定数据集",
    shortDesc:
      "GelSight 触觉传感器在不同物体与压力下的形变图像与真值力数据。",
    detail:
      "本数据集对 GelSight Mini 触觉传感器进行系统标定，包含 100 种不同物体（材质、形状、硬度各异）在不同接触力下的触觉形变图像，以及对应的 ATI 六维力传感器真值读数。每条样本包含：高分辨率触觉图像（1280×720）、法向力与切向力真值、物体类别与属性标签。\n\n适用于触觉传感器标定、触觉图像重建、接触力估计、材质分类等研究。",
    modalities: ["触觉", "力觉", "RGB"],
    hardware: ["GelSight", "ATI 力传感器", "UR5e"],
    sampleCount: 50000,
    frameRate: undefined,
    durationSec: undefined,
    sampleMedia: [
      { url: SAMPLE_IMG(41, "触觉"), type: "image", alt: "触觉标定样例 1" },
      { url: SAMPLE_IMG(42, "触觉"), type: "image", alt: "触觉标定样例 2" },
      { url: SAMPLE_IMG(43, "触觉"), type: "image", alt: "触觉标定样例 3" },
    ],
    license: "open",
    bibtex:
      `@dataset{jimu_tactile_calib_v1,\n` +
      `  title     = {GelSight Tactile Sensor Calibration Dataset},\n` +
      `  author    = {Jimu Lab},\n` +
      `  year      = {2026},\n` +
      `  note      = {50k samples, 100 objects, force ground truth}},\n` +
      `  url       = {https://wismira.example/datasets/ds-006}\n` +
      `}`,
    tags: ["触觉", "力觉", "科研合作"],
    scenarioTags: ["实验室研究"],
    relatedArticleIds: ["ka-004", "ka-005"], version: "1.0",
    versions: [{ version: "1.0", date: "2026-02", changes: "初始版本：5万组触觉标定样本", sampleCount: 50000 }],
    sampleDownloadUrl: "https://example.com/samples/ds-006-sample.zip", pvCount: 1600,
  },
];

/** Toggle for mock/api mode. Currently always returns mock data. */
export function getMockDatasets(): Dataset[] {
  return MOCK_DATASETS;
}

/** Get datasets belonging to a specific supplier. */
export function getDatasetsBySupplier(supplierId: string): Dataset[] {
  return MOCK_DATASETS.filter((d) => d.supplierId === supplierId);
}
