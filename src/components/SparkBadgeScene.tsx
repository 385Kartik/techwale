import React, { useEffect, useRef } from "react";
import { SparkBadge } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";

// Cast SparkBadge to support runtime control props
const SparkBadgeRenderer = SparkBadge as React.ComponentType<{
  className?: string;
  sourceUrl?: string;
  variant?: "hero" | "badge" | "browser" | "iphone" | "studio-display";
  speed?: number;
  particleAmount?: number;
  rainAmount?: number;
  turbulence?: number;
  spread?: number;
}>;

export interface SceneProps {
  speed?: number;
  particleAmount?: number;
  rainAmount?: number;
  turbulence?: number;
  spread?: number;
  variant?: "hero" | "badge" | "browser" | "iphone" | "studio-display";
  word?: string;
  className?: string;
}

export function Scene({
  speed = 1.0,
  particleAmount = 1.0,
  rainAmount = 1.0,
  turbulence = 1.0,
  spread = 1.0,
  variant = "hero",
  word = "Automation",
  className = ""
}: SceneProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sourceUrl = `/spark-badge.html?variant=${variant}`;

  // Sync runtime controls to the canvas iframe
  useEffect(() => {
    const timer = setTimeout(() => {
      const iframe = containerRef.current?.querySelector("iframe");
      if (iframe?.contentWindow) {
        iframe.contentWindow.postMessage(
          {
            type: "spark-badge-controls",
            controls: { speed, particleAmount, rainAmount, turbulence, spread, word }
          },
          "*"
        );
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [speed, particleAmount, rainAmount, turbulence, spread, word, sourceUrl]);

  return (
    <div ref={containerRef} className={`shader-frame ${className}`}>
      <SparkBadgeRenderer
        sourceUrl={sourceUrl}
        speed={speed}
        particleAmount={particleAmount}
        rainAmount={rainAmount}
        turbulence={turbulence}
        spread={spread}
      />
    </div>
  );
}

export const SparkBadgeScene = Scene;
export default Scene;
