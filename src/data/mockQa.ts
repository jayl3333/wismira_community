import type { QAQuestion, QAAnswer } from "../types/qa";

export const MOCK_QUESTIONS: QAQuestion[] = [
  {
    id: "q1", title: "Franka Panda + 4台RealSense D435i多目外参标定精度达不到0.5mm怎么办？",
    content: "## 环境\n- 机械臂：Franka Emika Panda\n- 相机：4台 Intel RealSense D435i，环绕布置\n- 标定板：Charuco 8x6\n\n## 现象\n使用 Kalibr 工具箱标定后，重投影误差约0.3px，但通过机械臂末端验证发现实际外参误差超过2mm。\n\n## 已尝试\n1. 增加标定图像数量（从50张到200张）\n2. 调整相机曝光参数\n3. 更换标定板尺寸\n\n## 期望\n将外参标定精度控制在0.5mm以内，用于后续高精度操作数据采集。",
    category: "multi-camera", tags: ["RGB-D", "Franka Panda", "RealSense D435i"],
    authorId: "u-005", authorName: "user01", anonymous: false,
    relatedDatasetIds: ["ds-003"], relatedArticleIds: [],
    acceptedAnswerId: "a1", answerCount: 2, pvCount: 1850, likeCount: 28, followCount: 5,
    status: "resolved", featured: true,
    createdAt: "2026-08-05", updatedAt: "2026-08-08",
  },
  {
    id: "q2", title: "Xsens MTi-100 IMU采集数据时出现周期性漂移，如何标定和补偿？",
    content: "## 配置\n- IMU：Xsens MTi-100 (9轴)\n- 采样率：200Hz\n- 环境：室内实验室，无强磁场干扰\n\n## 现象\n数据采集5分钟后，Yaw角累积漂移约3度/分钟。Allan方差分析显示零偏不稳定性约为15°/h。\n\n## 问题\n1. 标定流程中是否遗漏了关键步骤？\n2. 是否有推荐的滤波/补偿算法？",
    category: "imu-collection", tags: ["IMU", "标定"],
    authorId: "u-005", authorName: "user01", anonymous: false,
    relatedDatasetIds: [], relatedArticleIds: [],
    answerCount: 1, pvCount: 920, likeCount: 15, followCount: 3,
    status: "open", featured: false,
    createdAt: "2026-08-06", updatedAt: "2026-08-07",
  },
  {
    id: "q3", title: "Shadow Hand触觉手套数据采集时，GelSight信号噪声过大如何降噪？",
    content: "## 配置\n- 灵巧手：Shadow Hand Lite\n- 触觉传感器：GelSight Mini x5\n- 采集频率：60Hz\n\n## 现象\n指尖触觉图像出现高频条纹噪声，尤其在机械臂运动过程中。静止时噪声较小，怀疑是电磁干扰。\n\n## 已尝试\n1. 增加屏蔽层\n2. 更换USB线缆\n3. 调整采样率\n\n效果都不明显。",
    category: "tactile-glove", tags: ["触觉", "Shadow Hand", "GelSight"],
    authorId: "u-005", authorName: "user01", anonymous: true,
    relatedDatasetIds: ["ds-006"], relatedArticleIds: ["ka-005"],
    answerCount: 1, pvCount: 680, likeCount: 12, followCount: 4,
    status: "open", featured: true,
    createdAt: "2026-08-07", updatedAt: "2026-08-08",
  },
  {
    id: "q4", title: "使用RT-2架构训练操作策略时，如何处理多模态输入对齐问题？",
    content: "## 背景\n我们正在复现Robotics Transformer (RT-2)架构，使用自采集的RGB-D + 语言指令数据。\n\n## 问题\n1. 视觉token和语言token的时间对齐策略？\n2. 动作tokenization的最佳实践？\n3. 预训练权重如何选择？\n\n## 配置\n- 框架：PyTorch 2.2\n- GPU：8x A100\n- 数据量：5万条轨迹",
    category: "dataset-training", tags: ["具身大模型", "VLA", "RT-2"],
    authorId: "u-005", authorName: "user01", anonymous: false,
    relatedDatasetIds: ["ds-001"], relatedArticleIds: [],
    answerCount: 0, pvCount: 1150, likeCount: 32, followCount: 8,
    status: "open", featured: false,
    createdAt: "2026-08-08", updatedAt: "2026-08-08",
  },
  {
    id: "q5", title: "STM32H7驱动AX-12A舵机时，UART半双工通信不稳定如何排查？",
    content: "## 环境\n- MCU：STM32H743\n- 舵机：Dynamixel AX-12A x6\n- 通信：UART5 + SN74LVC2G241电平转换\n\n## 现象\n单舵机通信正常，但连接3个以上舵机后出现随机丢包（约5%）。示波器检查波形发现数据线在空闲时有异常跳变。\n\n## 已排查\n1. 电源：示波器确认舵机供电稳定（12V/3A）\n2. 上拉电阻：已加1kΩ上拉到5V\n3. 波特率：已降至57600\n\n问题仍然存在。",
    category: "embedded-driver", tags: ["STM32", "舵机", "UART"],
    authorId: "u-005", authorName: "user01", anonymous: false,
    relatedDatasetIds: [], relatedArticleIds: [],
    answerCount: 0, pvCount: 430, likeCount: 8, followCount: 2,
    status: "open", featured: false,
    createdAt: "2026-08-08", updatedAt: "2026-08-08",
  },
];

export const MOCK_ANSWERS: QAAnswer[] = [
  {
    id: "a1", questionId: "q1",
    content: "Kalibr 在4相机标定时外参精度下降的常见原因及解决方案：\n\n**1. 标定板尺寸选择**\nCharuco板的大小应与相机视野匹配。对于D435i在工作距离0.5-1m，建议使用至少A3尺寸的标定板（297x420mm）。\n\n**2. 拍摄策略优化**\n- 每个相机至少50张高质量图片（不是越多越好！模糊图片会降低精度）\n- 确保标定板在图像中占比超过30%\n- 覆盖相机视野的四角和中心\n\n**3. 关键参数调整**\n在Kalibr的camchain.yaml中：\n```yaml\nreprojection_error_filter: true\nreprojection_sigma: 1.0\n```\n\n**4. 基线约束**\n如果相机间基线超过1m，考虑分两组建标（左侧2台一组，右侧2台一组），再用机械臂末端验证组间变换。\n\n这是我们在极目实验室4机位标定验证过的流程，最终精度达到0.3mm。",
    authorId: "u-004", authorName: "极目实验室", authorBadge: "supplier",
    likeCount: 24, accepted: true,
    followUps: [
      { id: "fu1", answerId: "a1", content: "谢谢！请问左侧2台-右侧2台分组标定后，如何合并两组的外参？", authorId: "u-005", authorName: "user01", authorBadge: "user", createdAt: "2026-08-07" },
      { id: "fu2", answerId: "a1", content: "用机械臂末端在两组重叠区域采集几个点的3D坐标，用ICP求解两组之间的变换矩阵。", authorId: "u-004", authorName: "极目实验室", authorBadge: "supplier", createdAt: "2026-08-07" },
    ],
    createdAt: "2026-08-06",
  },
  {
    id: "a2", questionId: "q1",
    content: "补充一点：D435i的IMU也可以辅助外参标定。先标定相机-IMU内参，再用VINS-Mono做在线外参估计。但精度通常不如离线Kalibr，建议作为交叉验证使用。",
    authorId: "u-003", authorName: "万象仿真平台", authorBadge: "supplier",
    likeCount: 8, accepted: false, followUps: [],
    createdAt: "2026-08-07",
  },
  {
    id: "a3", questionId: "q2",
    content: "Xsens MTi-100的Yaw漂移是正常现象，因为它没有磁力计修正Yaw。解决方案：\n\n**1. 硬件方案（推荐）**\n升级到MTi-300（带磁力计）或外接HMC5983磁力计。\n\n**2. 算法方案**\n- Mahony/Madgwick AHRS在室内效果不如EKF\n- 推荐使用Error-State Kalman Filter (ESKF)\n- 如果场景允许，引入外部参考（如OptiTrack、VICON）定期修正\n\n**3. 标定流程**\n```python\n# 静止采集30分钟数据做Allan方差\n# 确定随机游走参数后写入传感器配置\nsensor.set_noise_density(gyro=0.01, accel=0.001)\n```\n\n**4. 实用技巧**\n采集前预热15分钟，让传感器温度稳定。我们在室内测试中通过ESKF+Yaw观测，将漂移控制在0.5°/10min。",
    authorId: "u-002", authorName: "深蓝数据工场", authorBadge: "supplier",
    likeCount: 16, accepted: false, followUps: [],
    createdAt: "2026-08-07",
  },
  {
    id: "a4", questionId: "q3",
    content: "GelSight运动噪声问题我们遇到过。排查步骤：\n\n**1. 先确认噪声来源**\n- 停止机械臂运动，仅采集触觉 → 如果噪声消失，是振动传导\n- 仅运动但不接触 → 如果出现噪声，是EMI\n\n**2. EMI解决方案**\n- GelSight USB线加磁环（TDK ZCAT系列）\n- 确保触觉传感器线缆远离电机驱动线（至少20cm）\n- 在传感器端加共模扼流圈\n\n**3. 振动解决方案**\n- 在传感器安装座加Sorbothane减震垫\n- 降低机械臂运动速度（采集时）\n\n**4. 软件后处理**\n如果是固定频率噪声，用陷波滤波器(notch filter)去除。我们在实验中通过加磁环+减震垫，将运动噪声从±5灰度值降到±1以内。",
    authorId: "u-004", authorName: "极目实验室", authorBadge: "supplier",
    likeCount: 14, accepted: false,
    followUps: [
      { id: "fu3", answerId: "a4", content: "磁环型号有具体推荐吗？", authorId: "u-005", authorName: "user01", authorBadge: "user", createdAt: "2026-08-08" },
    ],
    createdAt: "2026-08-08",
  },
];
