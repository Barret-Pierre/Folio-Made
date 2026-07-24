"use client";

import { useEffect, useRef } from "react";
import SectionContent from "./SectionContent";
import { motion } from "framer-motion";

import { Section } from "../data/sections";

type Props = {
  section: Section;
  active: boolean;
  progress: number; // progression globale (0 à 1), la même pour tous les panels
  onHover: () => void;
  onWheelActive?: (deltaY: number) => void;
  onExpand?: () => void; // nouveau
};

export default function Panel({
  section,
  section: { title, color, description },
  active,
  progress,
  onHover,
  onWheelActive,
  onExpand, // nouveau
}: Readonly<Props>) {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null); // nouveau : ref sur le contenu scrollable
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !active || !onWheelActive) return;

    const atBoundary = (deltaY: number) => {
      const atMax = progressRef.current >= 1;
      if (!atMax) return false;

      const contentEl = contentRef.current;
      const atTop = !contentEl || contentEl.scrollTop <= 0;

      if (deltaY > 0) return true; // on descend : laisse le scroll natif du contenu
      if (deltaY < 0 && !atTop) return true; // on remonte mais le contenu n'est pas en haut

      return false;
    };

    const handleWheel = (e: WheelEvent) => {
      if (atBoundary(e.deltaY)) return;
      e.preventDefault();
      onWheelActive(e.deltaY);
    };

    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY; // sens inversé par rapport au wheel natif
      touchStartY = touchY;

      if (atBoundary(deltaY)) return;
      e.preventDefault();
      onWheelActive(deltaY);
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    el.addEventListener("touchstart", handleTouchStart, { passive: true });
    el.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      el.removeEventListener("wheel", handleWheel);
      el.removeEventListener("touchstart", handleTouchStart);
      el.removeEventListener("touchmove", handleTouchMove);
    };
  }, [active, onWheelActive]);

  const flex = active ? 6 + progress * 24 : 1 - progress;
  const opacity = active ? 1 : 1 - progress;

  return (
    <motion.div
      ref={ref}
      onMouseEnter={onHover}
      onClick={onHover}
      animate={{
        flex,
        opacity,
      }}
      transition={{
        flex: { duration: 0.4, ease: "easeOut" },
        opacity: { duration: 0.2 },
      }}
      style={{
        backgroundColor: color,
        overflow: "hidden",
        pointerEvents: active ? "auto" : progress > 0 ? "none" : "auto",
      }}
      className="panel"
    >
      {active ? (
        <div className="fullscreen-content" ref={contentRef}>
          <div className="panel-hero">
            <h1>{title}</h1>
            <p className="panel-description">{description}</p>
            <button
              className="panel-cta"
              onClick={(e) => {
                e.stopPropagation();
                onExpand?.();
              }}
            >
              En savoir plus
            </button>
          </div>
          {progress >= 1 && <SectionContent section={section} />}
        </div>
      ) : (
        <span className="vertical">{title}</span>
      )}
    </motion.div>
  );
}
