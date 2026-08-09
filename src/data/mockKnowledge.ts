import type { KnowledgeArticle } from "../types/knowledge";

const CONTENT = {
  ka001: "## 背景\n\n双臂协作抓取是工业机器人的核心操作任务之一。本文分享我们在过去一年中为多个客户采集双臂操作数据的经验总结。\n\n## 设备配置\n\n- 机器人：Franka Emika Panda x 2（对称布置）\n- 视觉：RealSense D435i x 4（顶视+左右侧视+手腕）\n- 力觉：ATI Mini45 六维力/力矩传感器 x 2\n- 标定：OptiTrack Prime 13 动作捕捉系统\n\n## 采集流程\n\n1. 场景搭建：定义操作区域（600mm x 400mm），布置目标物体\n2. 标定：手眼标定、基座标定、相机外参标定\n3. 示教：人类操作员通过遥操作完成一次完整抓取-放置轨迹\n4. 自动采集：机器人复现轨迹，同步记录所有传感器数据\n5. 质检：检查数据完整性、时间戳对齐、标注准确性\n\n## 质量管控\n\n每条样本必须通过以下检查：RGB-D 帧无丢帧、力传感器读数在合理范围内、关节角度连续无跳变、标注框与物体实际位置偏差小于 5mm。\n\n## 总结\n\n标准化流程将采集效率提升了 40%，数据合格率从 85% 提高到 98%。",

  ka002: "## 引言\n\n仿真数据生成是解决具身智能数据稀缺问题的关键路径。本文详细介绍我们如何从仿真环境生成高质量抓取数据，并成功迁移到真机。\n\n## 仿真环境配置\n\n基于 NVIDIA Isaac Sim 2025.1，关键配置：RTX 实时渲染、PhysX 5 物理引擎、Franka Panda URDF 机器人模型、YCB + 自定义 3D 模型（200+ 物体）。\n\n## 域随机化策略\n\n光照强度 0.5x-3x、光照色温 2700K-6500K、相机位姿 +/-15度随机扰动、物体纹理 10 种随机、桌面高度 +/-5cm、背景场景 5 种 HDRI。\n\n## 真机验证\n\n在 100 次真机测试中，使用域随机化训练的策略成功率为 85%，而基线（无随机化）仅 52%。\n\n## 关键经验\n\n1. 域随机化参数不能过多，需要逐层增加\n2. 仿真中的物理参数校准至关重要\n3. 使用真实感渲染 + 域随机化的组合效果最佳",

  ka003: "## 概述\n\n2025-2026 年是具身智能评测基准爆发式增长的两年。本文综述该领域最重要的基准工作。\n\n## EmbodiedBench (ICML 2025 Oral)\n\n1,128 测试任务覆盖 4 个环境，评估 6 项核心能力：常识推理、空间感知、视觉感知、复杂指令理解、长程规划。测试 24 个 MLLM，GPT-4o 平均得分仅 28.9%。开源：github.com/EmbodiedBench/EmbodiedBench\n\n## ECBench (CVPR 2025)\n\n基于自我中心视频的整体具身认知评测，30 个认知维度，评估 LVLM 的机器人自我认知、动态场景感知和幻觉。\n\n## RoboMemArena (2026)\n\n首个面向长程操作的机器人记忆评测基准。26 个任务，151 个子任务，2,600 专家示范。68.9% 的任务依赖记忆能力。\n\n## OctoNav-Bench (CVPR 2026)\n\n400+ 3D 场景，45k+ 标注指令-轨迹对，多模态、多能力自由形式指令。\n\n## 趋势总结\n\n评测基准正从简单任务向复杂认知能力、从单一环境向多具身、从短程向长程记忆方向发展。",

  ka004: "## 背景\n\n具身数据采集成本高、门槛高是制约高校科研团队进入该领域的主要障碍。极目实验室自 2025 年成立以来，探索出一套高校联合采集模式。\n\n## 联合模式\n\n- 设备共享：5 所高校共同出资采购，共享使用\n- 场地轮换：每学期在一所高校设立主采集场地\n- 人才联合培养：研究生跨校轮岗，统一培训\n\n## 成果\n\n累计产出 6 个公开数据集，培训 60+ 名研究生，发表联合论文 12 篇。\n\n## 经验\n\n联合模式的核心挑战在于协调，建议：1. 建立明确的设备使用排期制度；2. 统一数据格式和质量标准；3. 设立联合管理委员会。",

  ka005: "## 引言\n\n触觉感知是灵巧操作的关键能力。本文提供 GelSight 触觉传感器的完整标定指南。\n\n## 标定原理\n\nGelSight 传感器通过软胶表面变形来测量接触几何和力分布。标定的目标是将图像变形映射到实际力/几何信息。\n\n## 实验步骤\n\n1. 准备标定台（精密力传感器 + 位移台）\n2. 采集不同压入深度的触觉图像\n3. 使用光度立体技术重建表面几何\n4. 建立图像-力映射模型\n5. 验证标定精度\n\n## 常见问题\n\n光照不均匀：检查 LED 照明是否对称。胶面老化：每 3 个月更换一次凝胶。温度漂移：预热 30 分钟后再采集。\n\n## 代码示例\n\nPython 实现：使用 numpy 和 scipy 进行光度立体深度重建，通过 solve_photometric_stereo 函数计算法向图，再用 integrate_normal_map 积分得到深度图。",

  ka006: "## 总体态势\n\n2026 上半年具身智能数据产业持续升温。\n\n## 关键事件\n\n- 1 月：Open X-Embodiment 数据集下载量突破 100 万次\n- 3 月：NVIDIA 发布 Isaac Sim 2026.1，新增灵巧手仿真支持\n- 4 月：VLA 数据集综述（arXiv 2604.23001）发布，系统梳理 50+ 数据集\n- 5 月：RoboMIND v2.0 发布，新增 107k 真实世界示教轨迹\n- 6 月：多家头部具身公司宣布开放部分数据集\n\n## 融资动态\n\n2026 H1 具身智能领域融资总额超过 50 亿美元，其中数据基础设施相关企业占比升至 25%。\n\n## 技术趋势\n\n1. 仿真数据占比持续上升（从 2025 年的 30% 到 2026 年的 45%）\n2. 多模态融合成为标配（RGB-D + 触觉 + 力觉 + 音频）\n3. 数据质量标准化进程加速\n4. Sim2Real 迁移差距持续缩小",
};

export const MOCK_ARTICLES: KnowledgeArticle[] = [
  {
    id: "ka-001", title: "双臂协作抓取数据采集最佳实践",
    summary: "深蓝数据工场分享双臂机器人抓取数据采集的标准化流程、设备配置方案与质量管控经验。",
    content: CONTENT.ka001, authorId: "u-002", authorName: "深蓝数据工场", supplierId: "sup-001",
    relatedDatasetIds: ["ds-001", "ds-002"], pinned: false,
    category: "tutorial", tags: ["数据采集", "RGB-D", "力觉"],
    coverUrl: "https://placehold.co/800x400/0052ff/ffffff?text=Dual-Arm+Practices",
    publishedAt: "2026-08-01", pvCount: 3820,
  },
  {
    id: "ka-002", title: "Sim2Real 迁移：从仿真抓取到真机部署的完整方法论",
    summary: "万象仿真平台分享基于 Isaac Sim 的仿真数据生成、域随机化策略与真机迁移验证的完整工作流。",
    content: CONTENT.ka002, authorId: "u-003", authorName: "万象仿真平台", supplierId: "sup-003",
    relatedDatasetIds: ["ds-004"], pinned: false,
    category: "tutorial", tags: ["仿真生成", "Sim2Real", "域随机化"],
    coverUrl: "https://placehold.co/800x400/0052ff/ffffff?text=Sim2Real+Methodology",
    publishedAt: "2026-07-25", pvCount: 5100,
  },
  {
    id: "ka-003", title: "具身智能评测基准综述：从 EmbodiedBench 到 RoboMemArena",
    summary: "概述 2025-2026 年具身智能领域最重要的评测基准，分析各基准的设计思路、评估维度与发展趋势。",
    content: CONTENT.ka003, authorId: "u-001", authorName: "wismira 编辑", supplierId: undefined,
    relatedDatasetIds: [], pinned: true,
    category: "paper", tags: ["基准", "多模态", "开源"],
    coverUrl: "https://placehold.co/800x400/0046db/ffffff?text=Benchmark+Survey+2026",
    publishedAt: "2026-07-20", pvCount: 7200,
  },
  {
    id: "ka-004", title: "极目实验室：高校联合数据采集模式的探索与实践",
    summary: "极目实验室介绍如何通过高校联合模式降低具身数据采集成本，实现设备、场地与技术人才的共享。",
    content: CONTENT.ka004, authorId: "u-004", authorName: "极目实验室", supplierId: "sup-002",
    relatedDatasetIds: ["ds-003", "ds-006"], pinned: false,
    category: "case-study", tags: ["实验场地", "设备共享", "科研合作"],
    coverUrl: "https://placehold.co/800x400/115e59/ffffff?text=Joint+Lab+Model",
    publishedAt: "2026-07-15", pvCount: 2400,
  },
  {
    id: "ka-005", title: "触觉传感器标定：从理论到实践的完整指南",
    summary: "详细介绍 GelSight 触觉传感器的标定原理、实验步骤与常见问题排查。",
    content: CONTENT.ka005, authorId: "u-004", authorName: "极目实验室", supplierId: "sup-002",
    relatedDatasetIds: ["ds-006"], pinned: false,
    category: "tutorial", tags: ["触觉", "力觉", "科研合作"],
    coverUrl: "https://placehold.co/800x400/14b8a6/ffffff?text=Tactile+Calibration",
    publishedAt: "2026-07-10", pvCount: 1800,
  },
  {
    id: "ka-006", title: "行业观察：2026 具身智能数据产业年中报告",
    summary: "wismira 编辑团队梳理 2026 上半年具身智能数据产业的关键事件、融资动态与技术趋势。",
    content: CONTENT.ka006, authorId: "u-001", authorName: "wismira 编辑", supplierId: undefined,
    relatedDatasetIds: [], pinned: true,
    category: "news", tags: ["多模态", "仿真", "开源"],
    coverUrl: "https://placehold.co/800x400/134e4a/ffffff?text=2026+Mid-Year+Report",
    publishedAt: "2026-07-01", pvCount: 9100,
  },
];
