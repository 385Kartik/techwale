import React, { useState } from "react";
import { Project } from "@/data/projects";
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Layers,
  Clock,
  User,
  Calendar
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const currentImage = project.images && project.images.length > 0
    ? project.images[activeImageIndex] || project.image
    : project.image;

  const nextImage = () => {
    if (project.images && project.images.length > 0) {
      setActiveImageIndex((prev) => (prev + 1) % project.images.length);
    }
  };

  const prevImage = () => {
    if (project.images && project.images.length > 0) {
      setActiveImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white border border-black/[0.08] rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.18)] my-8 overflow-hidden max-h-[90vh] flex flex-col text-[#1d1d1f]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.06] bg-white/90 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase font-semibold bg-emerald-50 border border-emerald-200/80 text-emerald-700">
              {project.category}
            </span>
            <span className="text-xs text-[#86868b] font-mono hidden sm:inline">
              Ref: {project.id} · {project.year}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] flex items-center justify-center transition-colors border border-black/[0.08]"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          {/* Title & Headline */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] tracking-tight">
                {project.title}
              </h2>

              <div className="flex items-center gap-2">
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-black text-white hover:bg-zinc-800 transition-colors shadow-sm"
                  >
                    <span>Live Platform</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] transition-colors border border-black/[0.08]"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-[#515154] leading-relaxed">
              {project.fullDesc}
            </p>
          </div>

          {/* Image Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#f5f5f7] border border-black/[0.08] shadow-inner group">
              <img
                src={currentImage}
                alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                className="w-full h-full object-contain object-center"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/wheatflow1.png';
                }}
              />

              {project.images && project.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-black/[0.1] text-[#1d1d1f] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white border border-black/[0.1] text-[#1d1d1f] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-md bg-black/70 text-[10px] font-mono text-white backdrop-blur-sm">
                {activeImageIndex + 1} / {project.images?.length || 1}
              </div>
            </div>

            {/* Thumbnail row */}
            {project.images && project.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {project.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIndex === idx
                        ? "border-black shadow-sm"
                        : "border-black/[0.08] opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.stats.map((stat, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] text-center"
              >
                <div className="text-xl sm:text-2xl font-bold text-[#1d1d1f] font-mono">
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#86868b] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Meta Bar */}
          <div className="flex flex-wrap gap-4 p-4 rounded-2xl bg-[#f5f5f7] border border-black/[0.06] text-xs text-[#515154]">
            <div>
              <span className="text-[#86868b]">Role: </span>
              <span className="text-[#1d1d1f] font-medium">{project.role}</span>
            </div>
            <div>
              <span className="text-[#86868b]">Duration: </span>
              <span className="text-[#1d1d1f] font-medium">{project.duration}</span>
            </div>
            <div>
              <span className="text-[#86868b]">Engagement: </span>
              <span className="text-[#1d1d1f] font-medium">{project.type}</span>
            </div>
          </div>

          {/* Problem vs Solution */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#fbfbfd] border border-black/[0.08] space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                The Bottleneck
              </span>
              <h4 className="text-base font-bold text-[#1d1d1f]">Challenge</h4>
              <p className="text-xs sm:text-sm text-[#515154] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#fbfbfd] border border-black/[0.08] space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-orange-600 font-semibold">
                TechWale Engineering
              </span>
              <h4 className="text-base font-bold text-[#1d1d1f]">Solution</h4>
              <p className="text-xs sm:text-sm text-[#515154] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-[#1d1d1f] uppercase tracking-wider">
                Engineered Capabilities
              </h4>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.features.map((feat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#fbfbfd] border border-black/[0.06] space-y-1">
                    <div className="text-xs font-semibold text-[#1d1d1f]">{feat.title}</div>
                    <p className="text-xs text-[#515154] leading-relaxed">{feat.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Outcome */}
          <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-800 font-semibold">
              Business Outcome
            </div>
            <p className="text-sm text-[#1d1d1f] leading-relaxed font-medium">
              {project.outcome}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="space-y-2 pt-2 border-t border-black/[0.06]">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#86868b]">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-[#f5f5f7] border border-black/[0.06] text-[#1d1d1f]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-black/[0.06] bg-[#f5f5f7] flex items-center justify-between">
          <span className="text-xs text-[#86868b] font-mono">
            {project.title} · TechWale
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full text-xs font-medium uppercase tracking-wider bg-black hover:bg-zinc-800 text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
