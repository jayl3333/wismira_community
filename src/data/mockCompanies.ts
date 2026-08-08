import type { Company } from "../types/company";

export const MOCK_COMPANIES: Company[] = [
  {
    id: "agibot",
    logo: "./assets/images/company-logos/agibot.png",
    name: "智元机器人 AgiBot",
    shortDesc: "面向通用具身智能的机器人公司与数据平台。",
    tags: ["具身大模型", "仿真", "数据平台"],
    datasetCount: 12,
    projectCount: 8,
    website: "https://www.agibot.com",
    detail:
      "智元机器人聚焦通用具身智能体研发，开放大规模真实+仿真操作数据集，覆盖抓取、装配、导航等任务，并提供标注工具链与评测基准，支撑学术与产业快速迭代。公司已与多家高校和科研机构建立合作，累计产出超过12个公开数据集，涵盖双臂操作、移动抓取、灵巧手操作等核心方向。",
  },
  {
    id: "unitree",
    logo: "./assets/images/company-logos/unitree.png",
    name: "宇树科技 Unitree",
    shortDesc: "四足/人形机器人本体与运动控制领先企业。",
    tags: ["四足机器人", "运动控制", "遥操作"],
    datasetCount: 8,
    projectCount: 5,
    website: "https://www.unitree.com",
    detail:
      "宇树科技提供高动态四足与人形机器人平台，沉淀海量运动控制遥操作与步态数据，并向社区开放部分轨迹与真值，用于策略学习与仿真验证。公司产品广泛应用于科研教育、巡检安防、物流配送等领域。",
  },
  {
    id: "fourier",
    logo: "./assets/images/company-logos/fourier.png",
    name: "傅利叶智能 Fourier",
    shortDesc: "康复与通用人形机器人，专注医疗场景数据。",
    tags: ["康复机器人", "仿真数据", "医疗"],
    datasetCount: 6,
    projectCount: 4,
    website: "https://www.fourierintelligence.com",
    detail:
      "傅利叶智能围绕康复与通用人形机器人构建医疗级动作数据库，包含关节力矩、肌电与步态真值，支持康复评估模型训练与临床科研协作。公司在康复医疗领域积累了大量临床数据，推动了具身智能在医疗场景的落地应用。",
  },
  {
    id: "starsea",
    logo: "./assets/images/company-logos/starsea.png",
    name: "星海图 StarSea",
    shortDesc: "以视觉-语言-动作为核心的具身操作公司。",
    tags: ["视觉抓取", "操作数据", "多模态"],
    datasetCount: 10,
    projectCount: 7,
    website: "https://www.starsea-ai.com",
    detail:
      "星海图专注视觉-语言-动作（VLA）端到端操作，发布多视角抓取与长程任务数据集，配套可复现的训练与评测脚本，降低具身操作研究门槛。团队来自国内外顶尖机器人实验室，在多模态具身智能方向持续产出高质量研究。",
  },
  {
    id: "galbot",
    logo: "./assets/images/company-logos/galbot.png",
    name: "银河通用 Galbot",
    shortDesc: "双臂通用机器人及大规模仿真数据平台。",
    tags: ["双臂操作", "仿真平台", "基准"],
    datasetCount: 15,
    projectCount: 10,
    website: "https://www.galbot.com",
    detail:
      "银河通用提供双臂操作机器人与高保真仿真平台，生成十亿级合成操作样本，并建立可迁移到真机的训练范式，加速零售、物流等场景落地。公司致力于打造通用机器人基础模型，推动具身智能从实验室走向产业化应用。",
  },
  {
    id: "qianxun",
    logo: "./assets/images/company-logos/qianxun.png",
    name: "千寻智能 QianXun",
    shortDesc: "开源抓取基准与多模态具身研究社区。",
    tags: ["抓取基准", "多模态", "开源"],
    datasetCount: 5,
    projectCount: 3,
    website: "https://www.qianxun-ai.com",
    detail:
      "千寻智能维护开放抓取基准与多模态语料，倡导可复现研究，定期举办社区挑战赛，并汇总企业脱敏数据形成共享知识库。公司以开源社区为核心驱动力，构建了覆盖抓取、操作、导航等任务的标准化评测体系。",
  },
];

/** Keep backward compatibility — re-export as COMPANIES for existing code. */
export { MOCK_COMPANIES as COMPANIES };
