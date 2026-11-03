import React, { useState } from "react";
import { projects, Project } from "@/data/projects";
import { ProjectModal } from "@/components/ProjectModal";
import { FluidGradientBackground } from "@/components/FluidGradientBackground";
import { ArrowRight, ExternalLink } from "lucide-react";

export const WorkPage: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = [
    "All",
    "Campus Startup",
    "Enterprise B2B",
    "D2C E-Commerce",
    "AI & Automation",
    "Hackathon Winner"
  ];

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Campus Startup") return p.category.toLowerCase().includes("campus") || p.category.toLowerCase().includes("edtech");
    if (activeFilter === "Enterprise B2B") return p.category.toLowerCase().includes("b2b") || p.category.toLowerCase().includes("admin");
    if (activeFilter === "D2C E-Commerce") return p.category.toLowerCase().includes("commerce") || p.category.toLowerCase().includes("retail");
    if (activeFilter === "AI & Automation") return p.category.toLowerCase().includes("ai") || p.tech.toLowerCase().includes("ai");
    if (activeFilter === "Hackathon Winner") return p.type.toLowerCase().includes("hackathon");
    return true;
  });

  return (
    <div className="w-full text-slate-900 bg-white">
      {/* ─── 1. SIGNATURE CURVED HERO WITH ORANGE FLUID GRADIENT ─── */}
      <section className="relative -mt-[68px] sm:-mt-[72px] pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-8 text-center w-full overflow-hidden bg-gradient-to-b from-orange-50/20 via-amber-50/20 to-orange-100/40">
        <FluidGradientBackground />

        <div className="relative z-10 space-y-4 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span>Portfolio & Case Studies</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
            Selected Engineering{" "}
            <span className="inline-block bg-orange-600 text-white px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-xs sm:rounded-sm shadow-xs">
              Work
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Detailed case studies across all production platforms — featuring real adoption metrics, database concurrency architectures, and measured business impact.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === cat
                    ? "bg-slate-900 text-white font-bold shadow-xs"
                    : "bg-white/90 backdrop-blur-sm border border-slate-200 text-slate-600 hover:text-orange-600 hover:bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ─── Architectural Curved Bottom Border Divider ─── */}
        <div className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none z-10">
          <svg
            viewBox="0 0 1440 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 sm:h-10 lg:h-14 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0,25 C480,90 960,90 1440,25"
              stroke="#fb923c"
              strokeWidth="2"
              fill="none"
              className="opacity-75"
            />
            <path
              d="M0,25 C480,90 960,90 1440,25 L1440,90 L0,90 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* ─── 2. PROJECTS GRID BODY (WITH SUBTLE AMBIENT TOUCHES) ─── */}
      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 py-16 space-y-16 overflow-hidden">
        {/* Soft Ambient Warm Glow Orbs in Background */}
        <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-gradient-to-tr from-orange-400/8 via-amber-300/5 to-transparent blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute bottom-1/3 -right-32 w-[600px] h-[600px] bg-gradient-to-bl from-amber-400/8 via-orange-400/5 to-transparent blur-[140px] pointer-events-none rounded-full" />

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="rounded-xl overflow-hidden flex flex-col justify-between group bg-white border border-slate-200 hover:border-orange-300 hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image Preview with interactive trigger */}
              <div
                className="relative aspect-[16/10] bg-slate-100 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/wheatflow1.png';
                  }}
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-semibold bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xs">
                  {project.category}
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-900 font-mono bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200">
                  <span className="text-[11px] text-slate-500">{project.type}</span>
                  <span className="text-[11px] text-slate-900 font-semibold">{project.year}</span>
                </div>
              </div>

              {/* Content Details */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {project.fullDesc}
                  </p>

                  <div className="text-[11px] font-mono text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-200">
                    {project.tech}
                  </div>
                </div>

                {/* Stats showcase */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  {project.stats.slice(0, 2).map((s, sIdx) => (
                    <div key={sIdx} className="p-2.5 rounded-lg bg-slate-50 text-center border border-slate-200/60">
                      <div className="text-sm font-bold text-slate-900 font-mono">
                        {s.value}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-slate-950 hover:bg-slate-800 text-white transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl && project.liveUrl !== '#' && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-lg bg-slate-100 hover:bg-orange-50 hover:text-orange-600 text-slate-700 border border-slate-200 transition-colors"
                      aria-label={`Visit live ${project.title}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
};
