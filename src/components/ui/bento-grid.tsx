import React from "react";
import { cn } from "@/lib/utils";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 max-w-[1680px] mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  badge,
  price,
  solves,
  chips,
  ctaText = "Explore Specifications",
  ctaLink,
  externalUrl,
  accentColor,
  hasDivider = false,
  onClick,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  price?: string;
  solves?: string;
  chips?: string[];
  ctaText?: string;
  ctaLink?: string;
  externalUrl?: string;
  accentColor?: string;
  hasDivider?: boolean;
  onClick?: () => void;
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "row-span-1 group/bento transition-all duration-300 bg-transparent flex flex-col justify-between space-y-4 relative cursor-pointer",
        className
      )}
    >
      {/* Floating Inset Vertical Divider (Matching the horizontal separator style, disconnected from edges) */}
      {hasDivider && (
        <div className="hidden lg:block absolute right-0 top-10 bottom-10 w-[1.5px] bg-gradient-to-b from-transparent via-orange-300/80 to-transparent pointer-events-none z-30" />
      )}

      {/* Visual Header: Sleek Device Window with Elevation Shadow */}
      <div className="w-full overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.03)] group-hover/bento:shadow-[0_20px_45px_-8px_rgba(234,88,12,0.16),0_4px_12px_rgba(0,0,0,0.04)] group-hover/bento:-translate-y-1 transition-all duration-300 ring-1 ring-black/[0.03]">
        {header}
      </div>

      {/* Card Content floating directly over the warm main background */}
      <div className="space-y-3.5 flex-1 flex flex-col justify-between pt-1">
        <div className="space-y-3">
          {/* Top Meta: Badge + Price */}
          <div className="flex items-center justify-between gap-2">
            {badge}
            {price && (
              <span className="text-xs font-mono font-bold text-slate-800 bg-white/95 px-2.5 py-0.5 rounded-md border border-slate-200/90 shadow-2xs">
                {price}
              </span>
            )}
          </div>

          {/* Title */}
          <div className="flex items-center gap-2 pt-0.5">
            {icon}
            <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight leading-snug group-hover/bento:text-orange-600 transition-colors">
              {title}
            </h3>
          </div>

          {/* Solves Accent Strip (Clean Marketing Grade — replaces clunky alert container) */}
          {solves && (
            <div className="border-l-2 border-orange-500 pl-3 py-1 bg-orange-500/[0.04] rounded-r-md">
              <div className="text-xs text-slate-700 leading-relaxed">
                <span className="font-bold text-orange-900">Solves: </span>
                <span>{solves}</span>
              </div>
            </div>
          )}

          {/* Description */}
          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            {description}
          </p>

          {/* Feature Chips */}
          {chips && chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {chips.map((chip, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-700 bg-white/90 px-2.5 py-1 rounded-md border border-slate-200/80 shadow-2xs group-hover/bento:border-orange-200/90 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{chip}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between select-none">
          <span className="text-xs sm:text-sm font-bold text-orange-600 group-hover/bento:text-orange-700 flex items-center gap-1.5 transition-colors">
            <span>{ctaText}</span>
            <span className="group-hover/bento:translate-x-1 transition-transform">→</span>
          </span>

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white/90 hover:bg-white px-2.5 py-1 rounded-md border border-slate-200/80 hover:border-slate-300 shadow-2xs transition-all"
              title="Open Live Console"
            >
              <span>Live Console</span>
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
