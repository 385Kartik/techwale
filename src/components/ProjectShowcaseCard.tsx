import React, { useState, useRef, useEffect } from "react";
import { Project } from "@/data/projects";
import {
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Maximize2
} from "lucide-react";

interface ProjectShowcaseCardProps {
  project: Project;
  index: number;
  onInspect: (project: Project) => void;
}

export const ProjectShowcaseCard: React.FC<ProjectShowcaseCardProps> = ({
  project,
  index,
  onInspect,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [rot, setRot] = useState({ x: 0, y: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  // Available gallery images for this project (up to 4 key views)
  const availableImages = project.images && project.images.length > 0 
    ? project.images.slice(0, 4) 
    : [project.image];

  // 3D Perspective Tilt on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize -1 to 1
    const xPct = (x / rect.width) * 2 - 1;
    const yPct = (y / rect.height) * 2 - 1;

    // Max 10 deg rotation
    setRot({
      x: -yPct * 8,
      y: xPct * 10,
    });
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRot({ x: 0, y: 0 });
  };

  // Quick next/prev image
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % availableImages.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + availableImages.length) % availableImages.length);
  };

  // Mock URL display per project
  const displayUrl = project.liveUrl && project.liveUrl !== '#' 
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') 
    : `${project.slug}.techwale.in`;

  return (
    <div className="relative group/card rounded-[32px] p-6 sm:p-10 bg-gradient-to-b from-[#0c0c10] to-[#060608] border border-white/[0.08] hover:border-white/[0.20] transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Ambient Radial Color Glow behind device */}
      <div 
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full blur-[130px] pointer-events-none opacity-20 group-hover/card:opacity-35 transition-opacity duration-700"
        style={{ background: project.color || '#3b82f6' }}
      />

      {/* Cybernetic Accent Beam line along top edge */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* ─── LEFT COLUMN: 3D INTERACTIVE HARDWARE DEVICE FRAME ─── */}
        <div 
          className="lg:col-span-7 perspective-[1400px]"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            ref={frameRef}
            className="relative rounded-2xl sm:rounded-3xl bg-[#fbfbfd] border border-black/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.06)] overflow-hidden transition-transform duration-200 ease-out will-change-transform cursor-pointer"
            style={{
              transform: isHovered
                ? `rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale3d(1.02, 1.02, 1.02)`
                : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
              transformStyle: 'preserve-3d',
            }}
            onClick={() => onInspect(project)}
          >
            {/* Specular Glare / Flash on mouse movement */}
            {isHovered && (
              <div 
                className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0,0,0,0.04), transparent 70%)`,
                }}
              />
            )}

            {/* ─── APPLE MAC BROWSER HEADER BAR ─── */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#f5f5f7] border-b border-black/[0.06] select-none z-20 relative">
              {/* macOS Traffic Lights */}
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/90 border border-[#dc2626]/40 shadow-xs" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/90 border border-[#d97706]/40 shadow-xs" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/90 border border-[#059669]/40 shadow-xs" />
              </div>

              {/* Centered Precision Omnibar */}
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] text-[11px] font-mono text-[#515154] max-w-[260px] sm:max-w-xs truncate shadow-xs">
                <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                <span className="truncate text-[#1d1d1f]">{displayUrl}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse ml-auto shrink-0" />
              </div>

              {/* View Counter / Fullscreen action */}
              <div className="flex items-center gap-2 text-[#86868b]">
                <span className="text-[10px] font-mono hidden sm:inline text-[#86868b]">
                  {activeImageIndex + 1}/{availableImages.length}
                </span>
                <div 
                  className="p-1 rounded-md hover:bg-black/5 text-[#86868b] hover:text-[#1d1d1f] transition-colors"
                  title="Expand Gallery"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* ─── SCREEN DISPLAY / SCREENSHOT CANVAS ─── */}
            <div className="relative aspect-[16/10] bg-white overflow-hidden group/screen">
              {/* Real Project Image with Smooth Fade */}
              <img
                src={availableImages[activeImageIndex]}
                alt={`${project.title} Preview View ${activeImageIndex + 1}`}
                className="w-full h-full object-cover object-top transition-all duration-700 group-hover/screen:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/wheatflow1.png';
                }}
              />

              {/* Screen Subtle Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/[0.02] via-transparent to-black/[0.2] pointer-events-none" />

              {/* Left & Right Interactive Switcher Arrows */}
              {availableImages.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    aria-label="Previous view"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#1d1d1f] border border-black/10 flex items-center justify-center opacity-0 group-hover/screen:opacity-100 transition-all duration-300 backdrop-blur-md z-20 shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next view"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#1d1d1f] border border-black/10 flex items-center justify-center opacity-0 group-hover/screen:opacity-100 transition-all duration-300 backdrop-blur-md z-20 shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {/* Bottom Multi-View Interactive Pills */}
              {availableImages.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-black/10 shadow-lg">
                  {availableImages.map((_, i) => (
                    <button
                      key={i}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIndex(i);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        activeImageIndex === i ? 'w-5 bg-black' : 'w-1.5 bg-zinc-300 hover:bg-zinc-500'
                      }`}
                      aria-label={`Switch to screenshot view ${i + 1}`}
                    />
                  ))}
                </div>
              )}

              {/* Category Floating Micro-Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/90 backdrop-blur-md text-[#1d1d1f] border border-black/10 z-20 shadow-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>{project.category}</span>
              </div>
            </div>

            {/* ─── FLOATING TELEMETRY CHIP (3D PARALLAX) ─── */}
            <div 
              className="absolute -bottom-2 -right-2 sm:bottom-4 sm:right-4 z-30 px-3.5 py-2 rounded-xl bg-white/95 border border-black/10 backdrop-blur-xl shadow-lg flex items-center gap-2.5 pointer-events-none transform transition-transform duration-300"
              style={{
                transform: isHovered
                  ? `translateZ(40px) translate(${-rot.y * 1.5}px, ${-rot.x * 1.5}px)`
                  : 'translateZ(0px)',
              }}
            >
              <div className="w-6 h-6 rounded-lg bg-[#f5f5f7] flex items-center justify-center text-[#1d1d1f]">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#86868b] uppercase tracking-wider">
                  {project.stats[0]?.label || "Performance"}
                </div>
                <div className="text-xs font-mono font-bold text-[#1d1d1f]">
                  {project.stats[0]?.value || "100% Optimized"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── RIGHT COLUMN: EDITORIAL ARCHITECTURE DETAILS ─── */}
        <div className="lg:col-span-5 space-y-6">
          {/* Header Metadata */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5f7] border border-black/[0.08] text-[11px] font-mono text-[#515154]">
              <span className="text-[#1d1d1f] font-semibold">REF 0{index + 1}</span>
              <span className="text-zinc-300">//</span>
              <span>{project.year}</span>
            </div>

            <span className="text-xs font-mono text-[#86868b] uppercase tracking-wider">
              {project.type}
            </span>
          </div>

          {/* Project Title */}
          <div>
            <h3 
              onClick={() => onInspect(project)}
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1d1d1f] hover:text-emerald-700 transition-colors cursor-pointer group-hover/card:translate-x-1 duration-300"
            >
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#515154] leading-relaxed mt-2.5">
              {project.shortDesc}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {project.stats.slice(0, 2).map((stat, sIdx) => (
              <div 
                key={sIdx}
                className="p-3.5 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] hover:border-black/[0.12] transition-colors"
              >
                <div className="text-[11px] font-mono text-[#86868b] uppercase tracking-wider truncate">
                  {stat.label}
                </div>
                <div className="text-base sm:text-lg font-bold font-mono text-[#1d1d1f] mt-0.5">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Stack Chips */}
          <div className="space-y-2 pt-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#86868b]">
              Engineered With
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 5).map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white border border-black/[0.08] text-[#515154] hover:border-black/20 hover:text-[#1d1d1f] transition-colors shadow-2xs"
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 5 && (
                <span className="px-2 py-1 rounded-lg text-[11px] font-mono bg-[#f5f5f7] text-[#86868b] border border-black/[0.06]">
                  +{project.techStack.length - 5}
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center gap-3">
            <button
              onClick={() => onInspect(project)}
              className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-black hover:bg-zinc-800 transition-all shadow-sm flex items-center gap-2 group/btn cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Inspect Architecture</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#1d1d1f] bg-[#f5f5f7] hover:bg-[#e8e8ed] border border-black/[0.08] transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3 h-3 text-[#86868b]" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
