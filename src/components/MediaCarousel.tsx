import { useState, useCallback, useRef } from "react";
import { Download, Copy, X, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import type { MediaItem } from "../types/supplier";
import { saveImage } from "../utils/saveImage";

type Props = {
  media: MediaItem[];
  entityId: string;
};

/**
 * MediaCarousel — image + video carousel with save, copy link, fullscreen.
 *
 * Reusable across SupplierDetail, DatasetDetail, etc.
 */
export default function MediaCarousel({ media, entityId }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [fullscreenIdx, setFullscreenIdx] = useState<number | null>(null);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const items = media.length > 0 ? media : [];
  const current = items[activeIdx];

  const showMsg = useCallback((msg: string) => {
    setSaveMsg(msg);
    setTimeout(() => setSaveMsg(null), 3000);
  }, []);

  const handleSave = useCallback(
    async (url: string, idx: number) => {
      const ext = url.split(".").pop()?.split("?")[0] ?? "png";
      const filename = `${entityId}-${idx + 1}.${ext}`;
      const result = await saveImage(url, filename);
      showMsg(result.message);
    },
    [entityId, showMsg],
  );

  const handleCopyLink = useCallback(
    async (url: string) => {
      try {
        await navigator.clipboard.writeText(url);
        showMsg("图片链接已复制到剪贴板");
      } catch {
        showMsg("复制失败，请手动复制链接");
      }
    },
    [showMsg],
  );

  const prev = () => setActiveIdx((p) => (p === 0 ? items.length - 1 : p - 1));
  const next = () => setActiveIdx((p) => (p === items.length - 1 ? 0 : p + 1));

  if (items.length === 0) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-card bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 text-[13px]">
        暂无媒体资源
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Toast */}
      {saveMsg && (
        <div className="absolute top-3 left-1/2 z-20 -translate-x-1/2 rounded-full bg-gray-900 dark:bg-gray-100 px-4 py-2 text-[12px] font-medium text-white dark:text-gray-900 shadow-lg whitespace-nowrap">
          {saveMsg}
        </div>
      )}

      {/* Main display */}
      <div className="relative overflow-hidden rounded-card bg-gray-100 dark:bg-gray-700 aspect-[4/3]">
        {current.type === "video" ? (
          <video
            ref={videoRef}
            src={current.url}
            poster={current.poster}
            controls
            className="h-full w-full object-cover"
            preload="metadata"
          />
        ) : (
          <img
            src={current.url}
            alt={current.alt ?? `Media ${activeIdx + 1}`}
            className="h-full w-full object-cover cursor-pointer"
            onClick={() => setFullscreenIdx(activeIdx)}
          />
        )}

        {/* Action buttons — bottom right */}
        <div className="absolute bottom-3 right-3 z-10 flex gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); handleCopyLink(current.url); }}
            className="flex items-center gap-1 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
            title="复制图片链接"
          >
            <Copy size={12} /> 复制链接
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleSave(current.url, activeIdx); }}
            className="flex items-center gap-1 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
            title="保存图片"
          >
            <Download size={12} /> 保存
          </button>
        </div>

        {/* Prev / Next arrows */}
        {items.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-1.5 text-white backdrop-blur-sm hover:bg-black/50 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-1.5 text-white backdrop-blur-sm hover:bg-black/50 transition-colors">
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {items.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                idx === activeIdx ? "border-blue-500" : "border-transparent"
              }`}
            >
              {item.type === "video" ? (
                <div className="relative h-12 w-16 sm:h-14 sm:w-20 bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                  {item.poster ? (
                    <img src={item.poster} alt="" className="h-full w-full object-cover" />
                  ) : null}
                  <Play size={14} className="absolute text-white drop-shadow" />
                </div>
              ) : (
                <img src={item.url} alt="" className="h-12 w-16 object-cover sm:h-14 sm:w-20" />
              )}
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen overlay */}
      {fullscreenIdx !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setFullscreenIdx(null)}>
          <button onClick={() => setFullscreenIdx(null)} className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
            <X size={20} />
          </button>
          <div className="relative max-h-[85vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            {items[fullscreenIdx].type === "video" ? (
              <video src={items[fullscreenIdx].url} controls className="max-h-[85vh] max-w-[90vw] rounded-lg" autoPlay />
            ) : (
              <img src={items[fullscreenIdx].url} alt={`全屏预览 ${fullscreenIdx + 1}`} className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain" />
            )}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button onClick={() => handleCopyLink(items[fullscreenIdx].url)} className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-sm hover:bg-white/30">
                <Copy size={14} /> 复制链接
              </button>
              <button onClick={() => handleSave(items[fullscreenIdx].url, fullscreenIdx)} className="flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 text-[13px] font-medium text-white backdrop-blur-sm hover:bg-white/30">
                <Download size={14} /> 保存图片
              </button>
            </div>
          </div>
          {items.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); setFullscreenIdx((p) => p! === 0 ? items.length - 1 : p! - 1); }} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm hover:bg-white/30"><ChevronLeft size={24} /></button>
              <button onClick={(e) => { e.stopPropagation(); setFullscreenIdx((p) => p! === items.length - 1 ? 0 : p! + 1); }} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm hover:bg-white/30"><ChevronRight size={24} /></button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
