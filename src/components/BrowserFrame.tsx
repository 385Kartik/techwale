import React from "react";
import imageSizes from "@/data/imageSizes.json";

/** Light browser window used for product screenshots. */
export const BrowserFrame: React.FC<{ src: string; alt: string; url: string; priority?: boolean }> = ({
  src,
  alt,
  url,
  priority,
}) => {
  // Known dimensions reserve the space before the image arrives (no layout shift)
  const [width, height] = (imageSizes as Record<string, number[]>)[src] ?? [];
  return (
  <div className="rounded-xl overflow-hidden bg-white shadow-[0_40px_80px_-30px_rgba(15,23,42,0.35),0_8px_24px_-8px_rgba(15,23,42,0.12)]">
    <div className="flex items-center gap-3 px-4 py-2 bg-paper-2">
      <div className="flex gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
      </div>
      <div className="mx-auto max-w-[60%] truncate px-4 py-0.5 rounded text-[11px] text-stone-500 bg-white">{url}</div>
      <div className="w-10" />
    </div>
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className="w-full h-auto block"
    />
  </div>
  );
};
