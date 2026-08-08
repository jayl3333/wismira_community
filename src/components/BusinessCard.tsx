import type { Supplier } from "../types/supplier";

type Props = { supplier: Supplier; style: "social" | "business" };

/** wismira 供应商名片 — 科技简约风
 *  文件路径: src/components/BusinessCard.tsx */
export default function BusinessCard({ supplier, style }: Props) {
  const profileUrl = window.location.origin + window.location.pathname + "#/supplier/" + supplier.id;
  const isSocial = style === "social";
  const caseCount = supplier.cases ? supplier.cases.split("\n").filter(Boolean).length : 0;

  // 尺寸和色系
  const W = isSocial ? 750 : 1280;
  const H = isSocial ? 1333 : 720;
  const bg = isSocial
    ? "linear-gradient(160deg, #0b7a6e 0%, #0d8f80 30%, #0a6b60 60%, #08564e 100%)"
    : "linear-gradient(155deg, #1a2332 0%, #14202e 35%, #0f1927 65%, #0a1220 100%)";
  const accent = isSocial ? "rgba(45,212,191,0.18)" : "rgba(99,145,215,0.14)";
  const tagBg = isSocial ? "rgba(255,255,255,0.13)" : "rgba(255,255,255,0.10)";

  // QR API
  const qrSrc = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(profileUrl);

  return (
    <div
      id="wismira-business-card"
      style={{
        width: W, height: H, position: "relative", overflow: "hidden",
        fontFamily: "system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif",
        color: "white", borderRadius: isSocial ? "20px" : "16px",
      }}
    >
      {/* ── 背景 ── */}
      <div style={{ position: "absolute", inset: 0, background: bg }} />

      {/* ── 水印 — 稀疏克制 ── */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.025,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='280'%3E%3Ctext x='30' y='240' font-size='100' font-weight='700' fill='white' transform='rotate(-25 160 140)'%3Ewismira%3C/text%3E%3C/svg%3E")`,
        backgroundSize: isSocial ? "320px 280px" : "380px 320px",
        backgroundRepeat: "repeat",
      }} />

      {/* ── 装饰光斑 ── */}
      <div style={{ position: "absolute", right: "-60px", top: "-80px", width: "300px", height: "300px", borderRadius: "50%", background: accent, filter: "blur(80px)", opacity: 0.5 }} />
      <div style={{ position: "absolute", left: "-40px", bottom: "-60px", width: "220px", height: "220px", borderRadius: "50%", background: accent, filter: "blur(70px)", opacity: 0.4 }} />

      {/* ═══════════════ 内容区 ═══════════════ */}
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", height: "100%", padding: isSocial ? "44px 40px" : "32px 48px" }}>

        {/* ── Zone 1: 品牌头部 ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: isSocial ? "36px" : "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: isSocial ? "44px" : "34px", height: isSocial ? "44px" : "34px",
              borderRadius: "14px", background: "rgba(255,255,255,0.18)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <img src="./assets/images/wismira-logo.svg" alt="" style={{ width: isSocial ? "26px" : "20px", filter: "brightness(0) invert(1)" }} />
            </div>
            <div>
              <div style={{ fontSize: isSocial ? "20px" : "16px", fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.3px" }}>wismira</div>
              <div style={{ fontSize: isSocial ? "12px" : "10px", opacity: 0.5, lineHeight: 1.2 }}>具身数据社区</div>
            </div>
          </div>
          {/* 认证徽章 */}
          <div style={{
            borderRadius: "999px", background: "rgba(255,255,255,0.16)", backdropFilter: "blur(4px)",
            padding: isSocial ? "6px 16px" : "5px 12px",
            fontSize: isSocial ? "13px" : "11px", fontWeight: 600,
            display: "flex", alignItems: "center", gap: "6px",
          }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", display: "inline-block", boxShadow: "0 0 6px rgba(74,222,128,0.6)" }} />
            认证供应商
          </div>
        </div>

        {/* ── Zone 2: 主体信息 ── */}
        <div style={{ display: "flex", alignItems: "center", gap: isSocial ? "20px" : "16px", marginBottom: isSocial ? "32px" : "20px" }}>
          {/* 头像 */}
          <div style={{
            width: isSocial ? "88px" : "68px", height: isSocial ? "88px" : "68px",
            borderRadius: "22px", border: "2px solid rgba(255,255,255,0.25)",
            background: "rgba(255,255,255,0.08)", overflow: "hidden", flexShrink: 0,
          }}>
            <img src={supplier.logo} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} crossOrigin="anonymous" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: isSocial ? "28px" : "22px", fontWeight: 800, lineHeight: 1.2, letterSpacing: "-0.5px", marginBottom: isSocial ? "6px" : "4px" }}>
              {supplier.name}
            </div>
            <div style={{ fontSize: isSocial ? "15px" : "13px", opacity: 0.62, lineHeight: 1.45, fontWeight: 400 }}>
              {supplier.tagline || supplier.shortDesc}
            </div>
          </div>
        </div>

        {/* ── Zone 3: 数据卡片 + 标签 ── */}
        <div style={{ marginBottom: isSocial ? "28px" : "18px" }}>
          {/* 4 数据卡片 */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: isSocial ? "12px" : "10px", marginBottom: isSocial ? "20px" : "14px" }}>
            {[
              { v: supplier.datasets.length, l: "数据集" },
              { v: caseCount, l: "案例" },
              { v: supplier.inquiryCount, l: "咨询" },
              { v: supplier.pvCount, l: "浏览" },
            ].map((s) => (
              <div key={s.l} style={{
                background: "rgba(255,255,255,0.09)", borderRadius: "14px",
                padding: isSocial ? "14px 10px" : "10px 8px", textAlign: "center",
              }}>
                <div style={{ fontSize: isSocial ? "30px" : "24px", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
                  {typeof s.v === "number" ? s.v.toLocaleString() : s.v}
                </div>
                <div style={{ fontSize: isSocial ? "12px" : "10px", opacity: 0.45, marginTop: "3px", fontWeight: 500 }}>{s.l}</div>
              </div>
            ))}
          </div>
          {/* 标签 */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {supplier.tags.slice(0, 5).map((t) => (
              <span key={t} style={{
                background: tagBg, borderRadius: "999px",
                padding: isSocial ? "7px 18px" : "5px 14px",
                fontSize: isSocial ? "14px" : "12px", fontWeight: 500,
                letterSpacing: "0.2px",
              }}>{t}</span>
            ))}
          </div>
        </div>

        {/* 弹性空间 */}
        <div style={{ flex: 1 }} />

        {/* ── Zone 4: 底部 QR + 版权 ── */}
        <div style={{
          display: "flex", alignItems: "flex-end", justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.10)",
          paddingTop: isSocial ? "24px" : "16px",
        }}>
          <div>
            <div style={{ fontSize: isSocial ? "13px" : "11px", opacity: 0.38, marginBottom: "3px" }}>扫码访问供应商主页</div>
            <div style={{ fontSize: isSocial ? "11px" : "9px", opacity: 0.22 }}>© 2026 wismira 具身数据社区</div>
          </div>
          {/* QR + 内嵌logo */}
          <div style={{ position: "relative", width: isSocial ? "106px" : "80px", height: isSocial ? "106px" : "80px", flexShrink: 0 }}>
            <div style={{
              width: "100%", height: "100%", borderRadius: "16px",
              background: "white", overflow: "hidden", padding: "5px",
            }}>
              <img src={qrSrc} alt="" style={{ width: "100%", height: "100%", display: "block" }} crossOrigin="anonymous" />
            </div>
            {/* 内嵌 logo */}
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              marginLeft: isSocial ? "-13px" : "-10px",
              marginTop: isSocial ? "-13px" : "-10px",
              width: isSocial ? "26px" : "20px",
              height: isSocial ? "26px" : "20px",
              borderRadius: "8px", background: "white",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            }}>
              <img src="./assets/images/wismira-logo.svg" alt="" style={{ width: isSocial ? "18px" : "14px" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
