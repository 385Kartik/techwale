import React, { useState, useEffect, useRef, useCallback } from "react";

export const FloatingScrollbar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [thumbHeight, setThumbHeight] = useState<number>(64);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [hasOverflow, setHasOverflow] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const dragStartYRef = useRef<number>(0);
  const dragStartScrollRef = useRef<number>(0);

  // Calculate scroll geometry
  const updateScroll = useCallback(() => {
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = scrollHeight - clientHeight;

    if (maxScroll <= 10) {
      setHasOverflow(false);
      return;
    }

    setHasOverflow(true);

    // Dynamic thumb height proportional to page height (clamped between 48px and 140px)
    const ratio = clientHeight / scrollHeight;
    const trackHeight = clientHeight - 16; // 8px top and bottom margin
    const calculatedThumbHeight = Math.max(48, Math.min(140, trackHeight * ratio));
    setThumbHeight(calculatedThumbHeight);

    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    setScrollProgress(progress);

    // Active glow state when scrolling
    setIsScrolling(true);
    if (scrollTimeoutRef.current) {
      window.clearTimeout(scrollTimeoutRef.current);
    }
    scrollTimeoutRef.current = window.setTimeout(() => {
      setIsScrolling(false);
    }, 1200);
  }, []);

  useEffect(() => {
    updateScroll();

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    // Mutation observer to handle dynamic content height changes
    const observer = new MutationObserver(updateScroll);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      observer.disconnect();
      if (scrollTimeoutRef.current) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [updateScroll]);

  // Handle Dragging the floating bar
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setIsDragging(true);
    dragStartYRef.current = e.clientY;
    dragStartScrollRef.current = window.scrollY;

    document.body.style.userSelect = "none";

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaY = moveEvent.clientY - dragStartYRef.current;
      const clientHeight = window.innerHeight;
      const trackHeight = clientHeight - 16;
      const availableTrack = trackHeight - thumbHeight;

      if (availableTrack <= 0) return;

      const scrollHeight = document.documentElement.scrollHeight;
      const maxScroll = scrollHeight - clientHeight;
      const scrollDelta = (deltaY / availableTrack) * maxScroll;

      window.scrollTo({
        top: Math.max(0, Math.min(maxScroll, dragStartScrollRef.current + scrollDelta)),
        behavior: "instant" as ScrollBehavior
      });
    };

    const onMouseUp = () => {
      setIsDragging(false);
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  // Click on track to jump
  const handleTrackClick = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const availableTrack = rect.height - thumbHeight;

    if (availableTrack <= 0) return;

    const targetProgress = Math.max(0, Math.min(1, (clickY - thumbHeight / 2) / availableTrack));
    const scrollHeight = document.documentElement.scrollHeight;
    const maxScroll = scrollHeight - window.innerHeight;

    window.scrollTo({
      top: targetProgress * maxScroll,
      behavior: "smooth"
    });
  };

  if (!hasOverflow) return null;

  const trackHeight = typeof window !== "undefined" ? window.innerHeight - 16 : 700;
  const availableTrack = trackHeight - thumbHeight;
  const thumbTranslateY = scrollProgress * availableTrack;

  const isActive = isScrolling || isDragging || isHovered;

  return (
    <div
      ref={trackRef}
      onClick={handleTrackClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed right-0.5 sm:right-1 top-2 bottom-2 w-2 z-[9999] pointer-events-auto select-none flex justify-center cursor-pointer group"
      style={{ background: "transparent" }}
      aria-hidden="true"
    >
      {/* Sleek Minimal Precision Floating Bar right at the edge */}
      <div
        onMouseDown={handleMouseDown}
        style={{
          height: `${thumbHeight}px`,
          transform: `translateY(${thumbTranslateY}px)`,
        }}
        className={`relative transition-[color,background-color,box-shadow,opacity] duration-150 ease-out flex items-center justify-center cursor-grab active:cursor-grabbing ${
 isActive ? "w-1.5" : "w-1"
 }`}
      >
        {/* Clean, professional precision pill with zero messy halo */}
        <div
          className={`w-full h-full rounded-full transition-[color,background-color,box-shadow,opacity] duration-200 ${
 isActive
 ? "bg-orange-600 opacity-90 "
 : "bg-slate-400/40 hover:bg-orange-700/75 opacity-60 group-hover:opacity-100"
 }`}
        />
      </div>
    </div>
  );
};
