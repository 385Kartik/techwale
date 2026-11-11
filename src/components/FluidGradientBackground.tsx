import React from "react";

/** Warm cream backdrop with two soft colour washes, matching the Home hero. */
export const FluidGradientBackground: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 select-none" aria-hidden="true">
    <div className="absolute inset-0 bg-[#fff6ea]" />
    <div className="aurora-a absolute -top-40 -left-24 w-[520px] h-[520px] rounded-full bg-orange-200/60 blur-[110px]" />
    <div className="aurora-b absolute -top-20 right-[-6%] w-[480px] h-[480px] rounded-full bg-emerald-200/50 blur-[110px]" />
  </div>
);
