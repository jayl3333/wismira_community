import type { Supplier, MediaItem } from "../types/supplier";

function img(url: string, alt?: string): MediaItem {
  return { url, type: "image", alt };
}
function vid(url: string, poster?: string, alt?: string): MediaItem {
  return { url, type: "video", poster, alt };
}

const PLH = {
  site: (i: number) => `https://placehold.co/800x600/0d9488/ffffff?text=Site+${i}`,
  data: (i: number) => `https://placehold.co/800x600/9333ea/ffffff?text=Data+${i}`,
  cover: (i: number) => `https://placehold.co/400x300/2563eb/ffffff?text=Cover+${i}`,
  logo: (n: string) => `https://placehold.co/200x200/0d9488/ffffff?text=${encodeURIComponent(n.slice(0, 4))}`,
};

export const MOCK_SUPPLIERS: Supplier[] = [
  {
    id: "sup-001",
    name: "深蓝数据工场 DeepBlue DataWorks",
    logo: PLH.logo("深蓝"),
    shortDesc: "专业具身数据采集与标注服务商，提供全链条数据解决方案。",
    tags: ["数据采集", "标注", "仿真生成"],
    auditStatus: "approved",
    contact: "contact@deepblue-data.com",
    siteImages: [
      img(PLH.site(1), "采集实验室全景"),
      img(PLH.site(2), "机械臂操作台位"),
      img(PLH.site(3), "传感器标定区域"),
      img(PLH.site(4), "数据标注工作区"),
    ],
    dataResourceImages: [
      img(PLH.data(1), "RGB-D 数据样例"),
      vid("https://placehold.co/800x600/9333ea/ffffff?text=Demo+Video", PLH.data(2), "数据采集演示视频"),
      img(PLH.data(3), "标注工具界面"),
    ],
    datasets: [
      { name: "双臂操作抓取数据集 v3", desc: "5万组双臂协同抓取样本，200+日常物品，含RGB-D与力觉真值。", coverUrl: PLH.cover(1) },
      { name: "灵巧手操作轨迹数据集", desc: "五指灵巧手50种精细操作轨迹，含触觉+关节角度数据。", coverUrl: PLH.cover(2) },
      { name: "家庭场景导航数据集", desc: "10个真实家庭环境中的导航路径与传感器日志。", coverUrl: PLH.cover(3) },
    ],
    serviceDesc:
      "深蓝数据工场专注于具身智能领域的全链条数据服务，涵盖数据采集方案设计、现场采集执行、数据清洗与标注、仿真数据生成等环节。团队拥有自建采集实验室和专业设备，支持 RGB-D、力觉、触觉、IMU 等多模态数据同步采集。累计服务超过 30 家具身智能企业与科研机构。",
    capabilityDesc:
      "**采集场地**：200㎡ 专业采集实验室（含家庭、厨房、办公室模拟场景）；合作工厂车间 3 处；室外导航测试场 1 处。\n\n**硬件设备**：Franka Emika Panda × 4；Kinova Gen3 × 2；RealSense D435i × 10；OptiTrack 动作捕捉系统；ATI 六维力/力矩传感器 × 6。\n\n**数据处理能力**：日处理标注数据 5000+ 帧，支持 2D/3D 框标注、关键点标注、语义分割、实例分割等多种标注类型。",
    cases:
      "• 为某头部人形机器人公司提供 10 万组双臂操作采集与标注，支撑其端到端 VLA 模型训练。\n• 与某高校合作构建大规模家居场景 RGB-D 导航数据集，覆盖 100+ 真实家庭环境。\n• 为某物流机器人企业提供仓储场景仿真数据生成服务，合成 50 万组抓取样本。",
    pvCount: 12800,
    inquiryCount: 56,
    shareCount: 128, canShare: true, tagline: "专业具身数据采集 · 全链条服务闭环",
  },
  {
    id: "sup-002",
    name: "极目实验室 Jimu Lab",
    logo: PLH.logo("极目"),
    shortDesc: "高校联合具身智能实验室，提供场地与设备共享服务。",
    tags: ["实验场地", "设备共享", "科研合作"],
    auditStatus: "approved",
    contact: "lab@jimu-robotics.cn",
    siteImages: [
      img(PLH.site(5), "标准实验台位"),
      img(PLH.site(6), "工业场景模拟区"),
      img(PLH.site(7), "家庭场景模拟区"),
    ],
    dataResourceImages: [
      img(PLH.data(4), "多视角操作数据样例"),
      img(PLH.data(5), "触觉标定数据样例"),
      img(PLH.data(6), "3D重建结果"),
      img(PLH.data(7), "实验流程文档截图"),
    ],
    datasets: [
      { name: "多视角操作视频数据集", desc: "8台RGB-D相机同步录制，含相机内参外参标定。", coverUrl: PLH.cover(4) },
      { name: "触觉传感器标定数据集", desc: "GelSight在不同物体与压力下的形变图像与真值力。", coverUrl: PLH.cover(5) },
    ],
    serviceDesc:
      "极目实验室是多家高校联合共建的具身智能开放实验平台，面向社区提供场地预约、设备租赁、技术支持等服务。实验室配备完善的操作机器人平台、传感器套件和计算资源，支持远程协作实验与现场实验两种模式。",
    capabilityDesc:
      "**采集场地**：标准实验台位 8 个；工业场景模拟区（含传送带、料箱）；家庭场景模拟区（含厨房、客厅布置）。\n\n**硬件设备**：UR5e × 6；Baxter 双臂机器人 × 2；ZED 2 双目相机 × 8；GelSight Mini 触觉传感器 × 4；NVIDIA RTX 4090 计算节点 × 4。\n\n**特色能力**：支持远程遥操作采集；提供标准化的实验流程文档与数据格式规范。",
    cases:
      "• 与 5 所高校联合开展「通用抓取基准」项目，产出多机器人平台标准化抓取数据集。\n• 为 3 家初创企业提供实验场地与设备租赁，降低早期研发成本。\n• 举办 2 期「具身数据采集实训营」，培训 60+ 学员掌握标准化数据采集流程。",
    pvCount: 9100,
    inquiryCount: 32,
    shareCount: 85, canShare: true, tagline: "高校联合实验室 · 开放共享平台",
  },
  {
    id: "sup-003",
    name: "万象仿真平台 Vientiane Sim",
    logo: PLH.logo("万象"),
    shortDesc: "高保真仿真数据生成平台，支持大规模并行数据合成。",
    tags: ["仿真生成", "域随机化", "Sim2Real"],
    auditStatus: "approved",
    contact: "hello@vientiane-sim.com",
    siteImages: [
      img(PLH.site(8), "GPU 渲染集群"),
      img(PLH.site(9), "仿真场景截图"),
    ],
    dataResourceImages: [
      img(PLH.data(8), "仿真抓取样例"),
      img(PLH.data(9), "域随机化对比"),
      img(PLH.data(10), "Sim2Real迁移报告"),
      vid("https://placehold.co/800x600/9333ea/ffffff?text=Sim+Demo", PLH.data(11), "仿真数据生成演示"),
    ],
    datasets: [
      { name: "大规模抓取仿真数据集", desc: "基于Isaac Sim的百万级抓取仿真样本，含域随机化参数。", coverUrl: PLH.cover(6) },
      { name: "灵巧操作仿真数据集", desc: "五指手在200+物体上的仿真操作轨迹。", coverUrl: PLH.cover(7) },
      { name: "家庭场景交互数据集", desc: "AI2-THOR环境中的家庭任务交互数据。", coverUrl: PLH.cover(8) },
      { name: "工业装配仿真数据集", desc: "基于MuJoCo的精密装配任务仿真数据。", coverUrl: PLH.cover(9) },
    ],
    serviceDesc:
      "万象仿真平台专注于高保真具身智能仿真数据生成，基于 Isaac Sim、MuJoCo、AI2-THOR 等主流仿真引擎，提供可定制化的数据合成流水线。平台支持域随机化、Sim2Real 迁移验证、大规模并行渲染等高级功能。",
    capabilityDesc:
      "**仿真引擎**：NVIDIA Isaac Sim（主平台）；MuJoCo；AI2-THOR；PyBullet。\n\n**计算资源**：GPU 渲染集群（等效 32× RTX 4090）；支持日生成千万级仿真样本。\n\n**核心功能**：物理真实感渲染；域随机化参数自动调优；Sim2Real 迁移差距量化评估；自动化标注流水线。",
    cases:
      "• 为某物流机器人公司生成 500 万组仓储抓取仿真样本，真机迁移成功率提升 23%。\n• 与某研究所合作构建大规模灵巧操作仿真基准，涵盖 200+ 物体与 50+ 任务。\n• 为 3 家具身大模型团队提供定制化仿真数据生成服务，支撑预训练与微调阶段数据需求。",
    pvCount: 15000,
    inquiryCount: 78,
    shareCount: 210, canShare: true, tagline: "高保真仿真生成 · 百万级数据合成",
  },
  {
    id: "sup-004",
    name: "启明数据标注 Qiming Annotation",
    logo: PLH.logo("启明"),
    shortDesc: "专业的具身数据标注团队，提供高质量人工标注与质检服务。",
    tags: ["数据标注", "质量管控", "众包管理"],
    auditStatus: "approved",
    contact: "bd@qiming-annotation.cn",
    siteImages: [
      img(PLH.site(10), "标注团队工作区"),
      img(PLH.site(11), "质检流程"),
      img(PLH.site(12), "标注工具平台截图"),
    ],
    dataResourceImages: [
      img(PLH.data(12), "标注结果样例"),
      img(PLH.data(13), "质量统计仪表盘"),
    ],
    datasets: [
      { name: "操作动作标注数据集", desc: "精细化的操作动作时序标注，支持DAgger等交互式标注。", coverUrl: PLH.cover(10) },
    ],
    serviceDesc:
      "启明数据标注深耕具身智能数据标注领域，拥有 200+ 经过专业培训的标注员团队。提供从标注规范制定、标注工具开发、标注执行到质量抽检的全流程服务。支持操作动作、3D 点云、语义分割、关系图等多种具身数据特有的标注类型。",
    capabilityDesc:
      "**标注团队**：200+ 专业标注员，均经过具身智能基础知识培训；10 人质检团队。\n\n**标注类型**：操作动作时序标注；3D 点云框/关键点标注；RGB-D 语义分割；物体关系图标注；语言指令对齐标注。\n\n**质量保障**：三级质检流程；标注一致性 ≥ 95%；支持客户自定义质检标准。",
    cases:
      "• 为 5 家具身智能企业提供累计超 200 万帧的操作数据标注服务。\n• 与某平台合作开发具身数据标注规范与培训体系，推动行业标注标准化。\n• 完成多个大规模 3D 场景语义分割标注项目，平均交付质量超过客户要求标准。",
    pvCount: 7200,
    inquiryCount: 41,
    shareCount: 56, canShare: true, tagline: "专业标注团队 · 质检保障",
  },
  {
    id: "sup-005",
    name: "待审核供应商 Demo",
    logo: PLH.logo("待审核"),
    shortDesc: "这是一个待审核的供应商示例，审核通过前不会在前台展示。",
    tags: ["数据采集", "仿真生成"],
    auditStatus: "pending",
    contact: "pending@example.com",
    siteImages: [img(PLH.site(20))],
    dataResourceImages: [img(PLH.data(20))],
    datasets: [],
    serviceDesc: "待审核状态，不可见。",
    capabilityDesc: "待审核。",
    cases: "无。",
    pvCount: 0,
    inquiryCount: 0,
    shareCount: 0, canShare: false, tagline: undefined,
  },
];

/** Only return approved suppliers for front-end display. */
export function getApprovedSuppliers(): Supplier[] {
  return MOCK_SUPPLIERS.filter((s) => s.auditStatus === "approved");
}
