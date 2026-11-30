import React from "react";

/** Flat warm surface behind page headers. */
export const FluidGradientBackground: React.FC = () => (
  <div className="absolute inset-0 bg-paper pointer-events-none" aria-hidden="true" />
);
