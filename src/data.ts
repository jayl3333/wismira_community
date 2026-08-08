export type BaseCompany = {
  id: string;
  name: string;
  initial: string;
  color: string;
  tags: string[];
  desc: string;
  detail: string;
  members: number;
};

export type Company = BaseCompany;

export type ResourceType = "data" | "scene" | "device" | "talent";

export type ResourceCompany = BaseCompany & {
  resourceType: ResourceType;
};

export const COMPANIES: Company[] = [
  {
    id: "agibot",
    name: "智元机器人 AgiBot",
    initial: "智",
    color: "#2563EB",
    tags: ["具身大模型", "仿真"],
    desc: "面向通用具身智能的机器人公司与数据平台。",
    detail:
      "智元机器人聚焦通用具身智能体研发，开放大规模真实+仿真操作数据集，覆盖抓取、装配、导航等任务，并提供标注工具链与评测基准，支撑学术与产业快速迭代。",
    members: 42,
  },
  {
    id: "unitree",
    name: "宇树科技 Unitree",
    initial: "宇",
    color: "#16A34A",
    tags: ["四足机器人", "运动控制", "遥操作"],
    desc: "四足/人形机器人本体与运动控制领先企业。",
    detail:
      "宇树科技提供高动态四足与人形机器人平台，沉淀海量运动控制遥操作与步态数据，并向社区开放部分轨迹与真值，用于策略学习与仿真验证。",
    members: 31,
  },
  {
    id: "fourier",
    name: "傅利叶智能 Fourier",
    initial: "傅",
    color: "#9333EA",
    tags: ["康复机器人", "仿真数据", "医疗"],
    desc: "康复与通用人形机器人，专注医疗场景数据。",
    detail:
      "傅利叶智能围绕康复与通用人形机器人构建医疗级动作数据库，包含关节力矩、肌电与步态真值，支持康复评估模型训练与临床科研协作。",
    members: 27,
  },
  {
    id: "starsea",
    name: "星海图 StarSea",
    initial: "星",
    color: "#EA580C",
    tags: ["视觉抓取", "操作数据", "多模态"],
    desc: "以视觉-语言-动作为核心的具身操作公司。",
    detail:
      "星海图专注视觉-语言-动作（VLA）端到端操作，发布多视角抓取与长程任务数据集，配套可复现的训练与评测脚本，降低具身操作研究门槛。",
    members: 35,
  },
  {
    id: "galbot",
    name: "银河通用 Galbot",
    initial: "银",
    color: "#0891B2",
    tags: ["双臂操作", "仿真平台", "基准"],
    desc: "双臂通用机器人及大规模仿真数据平台。",
    detail:
      "银河通用提供双臂操作机器人与高保真仿真平台，生成十亿级合成操作样本，并建立可迁移到真机的训练范式，加速零售、物流等场景落地。",
    members: 38,
  },
  {
    id: "qianxun",
    name: "千寻智能 QianXun",
    initial: "千",
    color: "#DB2777",
    tags: ["抓取基准", "多模态", "开源"],
    desc: "开源抓取基准与多模态具身研究社区。",
    detail:
      "千寻智能维护开放抓取基准与多模态语料，倡导可复现研究，定期举办社区挑战赛，并汇总企业脱敏数据形成共享知识库。",
    members: 29,
  },
];

export const RESOURCE_TYPES: { key: ResourceType; label: string }[] = [
  { key: "data", label: "数据" },
  { key: "scene", label: "场景" },
  { key: "device", label: "设备" },
  { key: "talent", label: "人力" },
];

export const RESOURCE_COMPANIES: ResourceCompany[] = [];

export type KnowledgeCat = {
  key: string;
  label: string;
};

export const KNOWLEDGE_CATS: KnowledgeCat[] = [
  { key: "dataset", label: "公开数据集" },
  { key: "paper", label: "技术论文" },
  { key: "tutorial", label: "教程视频" },
  { key: "discuss", label: "社区讨论" },
];

export type KnowledgeItem = {
  cat: string;
  title: string;
  source: string;
  date: string;
  reads: number;
  /** Real URL — user can click to read */
  url: string;
};

export const KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  {
    cat: "dataset",
    title: "RoboMIND v2.0：多具身真实世界示范数据集（107k 轨迹）",
    source: "RSS 2025",
    date: "2025-06-15",
    reads: 4120,
    url: "https://huggingface.co/datasets/x-humanoid-robomind/RoboMIND",
  },
  {
    cat: "dataset",
    title: "RoVid-X：400 万标注机器人视频数据集（ICML 2026）",
    source: "ICML 2026",
    date: "2026-05-20",
    reads: 3850,
    url: "https://icml.cc/virtual/2026/poster/61543",
  },
  {
    cat: "paper",
    title: "EmbodiedBench：面向视觉驱动具身智能体的 MLLM 综合评测基准",
    source: "ICML 2025 Oral",
    date: "2025-07-22",
    reads: 5280,
    url: "https://github.com/EmbodiedBench/EmbodiedBench",
  },
  {
    cat: "paper",
    title: "ECBench：多模态基础模型能理解自我中心世界吗？整体具身认知评测",
    source: "CVPR 2025",
    date: "2025-06-10",
    reads: 3640,
    url: "https://github.com/Rh-Dang/ECBench",
  },
  {
    cat: "paper",
    title: "VLA in Robotics：数据集、基准与数据引擎综述（2026 持续更新）",
    source: "arXiv 2604.23001",
    date: "2026-04-30",
    reads: 2950,
    url: "https://arxiv.org/abs/2604.23001",
  },
  {
    cat: "dataset",
    title: "OctoNav-Bench：面向通用具身导航的大规模基准（400+ 3D 场景）",
    source: "CVPR 2026",
    date: "2026-03-15",
    reads: 2780,
    url: "https://github.com/buaa-colalab/OctoNav-R1",
  },
  {
    cat: "tutorial",
    title: "RoboMemArena：面向长程操作任务的机器人记忆能力评测基准",
    source: "arXiv 2605.10921",
    date: "2026-05-28",
    reads: 1890,
    url: "https://arxiv.org/abs/2605.10921",
  },
  {
    cat: "tutorial",
    title: "从仿真到真机：使用 Isaac Sim + MimicGen 生成大规模操作数据",
    source: "NVIDIA Developer",
    date: "2026-02-18",
    reads: 3120,
    url: "https://developer.nvidia.com/isaac-sim",
  },
  {
    cat: "discuss",
    title: "Open X-Embodiment 数据集如何影响具身大模型的泛化能力？",
    source: "Hugging Face 社区讨论",
    date: "2026-01-12",
    reads: 1560,
    url: "https://huggingface.co/spaces/Open-X-Embodiment/community",
  },
  {
    cat: "discuss",
    title: "如何为灵巧手操作任务设计高质量遥操作标注流程？",
    source: "社区讨论",
    date: "2026-07-09",
    reads: 980,
    url: "https://github.com/EmbodiedBench/EmbodiedBench/discussions",
  },
  {
    cat: "paper",
    title: "EmbodimentSemantic：空间场景图数据集与具身操作轨迹 VLM 评测",
    source: "arXiv 2607.00020",
    date: "2026-07-01",
    reads: 1340,
    url: "https://arxiv.org/abs/2607.00020",
  },
  {
    cat: "dataset",
    title: "Humanoid Everyday：面向开放世界人形机器人操作的综合数据集",
    source: "arXiv 2510.08807",
    date: "2025-10-08",
    reads: 2180,
    url: "https://arxiv.org/abs/2510.08807",
  },
];
