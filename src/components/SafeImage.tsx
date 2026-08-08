import { useState } from "react";
import { ImageOff } from "lucide-react";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  fallbackText?: string;
} & React.ImgHTMLAttributes<HTMLImageElement>;

/**
 * SafeImage — 图片加载占位 + 失败兜底
 * 文件路径: src/components/SafeImage.tsx
 */
export default function SafeImage({ src, alt = "", className = "", fallbackText, ...rest }: Props) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <>
      {state === "loading" && (
        <div className={"animate-pulse bg-gray-200 dark:bg-gray-700 flex items-center justify-center " + className}>
          <span className="text-gray-400 dark:text-gray-500 text-[11px]">加载中...</span>
        </div>
      )}
      {state === "error" && (
        <div className={"bg-gray-100 dark:bg-gray-800 flex flex-col items-center justify-center gap-1 " + className}>
          <ImageOff size={20} className="text-gray-400" />
          {fallbackText && <span className="text-[11px] text-gray-400">{fallbackText}</span>}
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={(state === "loaded" ? className : "hidden") + " object-cover"}
        onLoad={() => setState("loaded")}
        onError={() => setState("error")}
        loading="lazy"
        {...rest}
      />
    </>
  );
}
