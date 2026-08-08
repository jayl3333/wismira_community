import { useState, useRef, useCallback, useEffect } from "react";
import { X, Download, Copy, Loader2, Check } from "lucide-react";
import html2canvas from "html2canvas";
import BusinessCard from "./BusinessCard";
import { useToast } from "./Toast";
import type { Supplier } from "../types/supplier";

type Props = { open: boolean; onClose: () => void; supplier: Supplier };

export default function ShareModal({ open, onClose, supplier }: Props) {
  const [style, setStyle] = useState<"social" | "business">("social");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const hiddenRef = useRef<HTMLDivElement>(null);
  const caseCount = supplier.cases ? supplier.cases.split("\n").filter(Boolean).length : 0;

  const profileUrl = window.location.origin + window.location.pathname + "#/supplier/" + supplier.id;

  useEffect(() => {
    if (!open || !hiddenRef.current) return;
    const S = style === "social";
    const W = S ? 750 : 1280, H = S ? 1333 : 720;
    const bgGrad = S ? "linear-gradient(160deg,#0b7a6e 0%,#0d8f80 30%,#0a6b60 60%,#08564e 100%)" : "linear-gradient(155deg,#1a2332 0%,#14202e 35%,#0f1927 65%,#0a1220 100%)";
    const accent = S ? "rgba(45,212,191,0.18)" : "rgba(99,145,215,0.14)";
    const tagBg = S ? "rgba(255,255,255,0.13)" : "rgba(255,255,255,0.10)";
    const pad = S ? "44px 40px" : "32px 48px";
    const qrSrc = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(profileUrl);
    const s = [
      { v: supplier.datasets.length, l: "数据集" },
      { v: caseCount, l: "案例" },
      { v: supplier.inquiryCount, l: "咨询" },
      { v: supplier.pvCount, l: "浏览" },
    ];

    hiddenRef.current.innerHTML = `<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;font-family:system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:white;border-radius:${S?"20px":"16px"}"><div style="position:absolute;inset:0;background:${bgGrad}"></div><div style="position:absolute;inset:0;opacity:0.025;background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22280%22%3E%3Ctext x=%2230%22 y=%22240%22 font-size=%22100%22 font-weight=%22700%22 fill=%22white%22 transform=%22rotate(-25 160 140)%22%3Ewismira%3C/text%3E%3C/svg%3E');background-size:${S?"320px 280px":"380px 320px"}"></div><div style="position:absolute;right:-60px;top:-80px;width:300px;height:300px;border-radius:50%;background:${accent};filter:blur(80px);opacity:0.5"></div><div style="position:absolute;left:-40px;bottom:-60px;width:220px;height:220px;border-radius:50%;background:${accent};filter:blur(70px);opacity:0.4"></div><div style="position:relative;z-index:10;display:flex;flex-direction:column;height:100%;padding:${pad}"><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:${S?"36px":"20px"}"><div style="display:flex;align-items:center;gap:10px"><div style="width:${S?"44":"34"}px;height:${S?"44":"34"}px;border-radius:14px;background:rgba(255,255,255,0.18);display:flex;align-items:center;justify-content:center"><img src="./assets/images/wismira-logo.svg" style="width:${S?"26":"20"}px;filter:brightness(0) invert(1)"></div><div><div style="font-size:${S?"20":"16"}px;font-weight:700;line-height:1.15">wismira</div><div style="font-size:${S?"12":"10"}px;opacity:0.5;line-height:1.2">具身数据社区</div></div></div><div style="border-radius:999px;background:rgba(255,255,255,0.16);padding:${S?"6px 16px":"5px 12px"};font-size:${S?"13":"11"}px;font-weight:600;display:flex;align-items:center;gap:6px"><span style="width:8px;height:8px;border-radius:50%;background:#4ade80;display:inline-block;box-shadow:0 0 6px rgba(74,222,128,0.6)"></span>认证供应商</div></div><div style="display:flex;align-items:center;gap:${S?"20":"16"}px;margin-bottom:${S?"32":"20"}px"><div style="width:${S?"88":"68"}px;height:${S?"88":"68"}px;border-radius:22px;border:2px solid rgba(255,255,255,0.25);background:rgba(255,255,255,0.08);overflow:hidden"><img src="${supplier.logo}" style="width:100%;height:100%;object-fit:cover"></div><div style="flex:1;min-width:0"><div style="font-size:${S?"28":"22"}px;font-weight:800;line-height:1.2;margin-bottom:${S?"6":"4"}px">${supplier.name}</div><div style="font-size:${S?"15":"13"}px;opacity:0.62;line-height:1.45">${supplier.tagline || supplier.shortDesc}</div></div></div><div style="margin-bottom:${S?"28":"18"}px"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:${S?"12":"10"}px;margin-bottom:${S?"20":"14"}px">${s.map(function(x){return'<div style="background:rgba(255,255,255,0.09);border-radius:14px;padding:'+(S?"14px 10px":"10px 8px")+';text-align:center"><div style="font-size:'+(S?"30":"24")+'px;font-weight:800;line-height:1.1">'+(typeof x.v==="number"?x.v.toLocaleString():x.v)+'</div><div style="font-size:'+(S?"12":"10")+'px;opacity:0.45;margin-top:3px;font-weight:500">'+x.l+'</div></div>'}).join("")}</div><div style="display:flex;flex-wrap:wrap;gap:8px">${supplier.tags.slice(0,5).map(function(t){return'<span style="background:'+tagBg+';border-radius:999px;padding:'+(S?"7px 18px":"5px 14px")+';font-size:'+(S?"14":"12")+'px;font-weight:500">'+t+'</span>'}).join("")}</div></div><div style="flex:1"></div><div style="display:flex;align-items:flex-end;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.10);padding-top:${S?"24":"16"}px"><div><div style="font-size:${S?"13":"11"}px;opacity:0.38;margin-bottom:3px">扫码访问供应商主页</div><div style="font-size:${S?"11":"9"}px;opacity:0.22">© 2026 wismira 具身数据社区</div></div><div style="position:relative;width:${S?"106":"80"}px;height:${S?"106":"80"}px"><div style="width:100%;height:100%;border-radius:16px;background:white;overflow:hidden;padding:5px"><img src="${qrSrc}" style="width:100%;height:100%;display:block"></div><div style="position:absolute;top:50%;left:50%;margin-left:${S?"-13":"-10"}px;margin-top:${S?"-13":"-10"}px;width:${S?"26":"20"}px;height:${S?"26":"20"}px;border-radius:8px;background:white;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.12)"><img src="./assets/images/wismira-logo.svg" style="width:${S?"18":"14"}px"></div></div></div></div></div>`;
  }, [open, style, supplier, profileUrl, caseCount]);

  const handleSave = useCallback(async () => {
    setSaving(true);
    try {
      const el = hiddenRef.current?.firstElementChild as HTMLElement | null;
      if (!el) { toast("渲染失败", "error"); return; }
      const canvas = await html2canvas(el, {
        scale: 2, useCORS: true, allowTaint: true, backgroundColor: null,
        width: style === "social" ? 750 : 1280,
        height: style === "social" ? 1333 : 720,
      });
      const link = document.createElement("a");
      link.download = "wismira-" + supplier.id + "-" + style + ".png";
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast("名片已保存（" + canvas.width + "×" + canvas.height + "）");
    } catch { toast("保存失败", "error"); }
    setSaving(false);
  }, [supplier.id, style, toast]);

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl).then(() => {
      setCopied(true); toast("链接已复制"); setTimeout(() => setCopied(false), 2000);
    }).catch(() => toast("复制失败", "error"));
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div ref={hiddenRef} style={{ position: "fixed", left: "-9999px", top: 0, zIndex: -1 }} />
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-[560px] w-full max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <div>
            <div className="text-[16px] font-semibold text-gray-900 dark:text-gray-100">分享供应商名片</div>
            <div className="text-[11px] text-gray-500 mt-0.5">{supplier.name}</div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <div className="flex items-center gap-2 px-6 py-3 border-b border-gray-100 dark:border-gray-700">
          <span className="text-[12px] text-gray-500 mr-2">版式：</span>
          {(["social","business"] as const).map((s) => (
            <button key={s} onClick={() => setStyle(s)} className={"rounded-full px-4 py-1.5 text-[12px] font-medium transition-colors " + (style === s ? "bg-blue-500 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300")}>
              {s === "social" ? "简约社交版" : "商务专业版"}
            </button>
          ))}
        </div>
        <div className="flex justify-center p-4 bg-gray-100 dark:bg-gray-900 overflow-auto" style={{ minHeight: "320px" }}>
          <BusinessCard supplier={supplier} style={style} />
        </div>
        <div className="flex items-center gap-3 px-6 py-4 border-t border-gray-100 dark:border-gray-700">
          <button onClick={handleSave} disabled={saving} className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-blue-600 disabled:opacity-60">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
            {saving ? "生成中…" : "保存高清图片"}
          </button>
          <button onClick={handleCopy} className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 dark:border-gray-600 px-5 py-2.5 text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
            {copied ? "已复制" : "复制链接"}
          </button>
        </div>
        <p className="text-center text-[10px] text-gray-400 pb-3">导出尺寸：{style === "social" ? "1500×2666" : "2560×1440"} px</p>
      </div>
    </div>
  );
}
