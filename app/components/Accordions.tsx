"use client";

import { useCallback, useState } from "react";
import Panel from "./Panel";
import { sections } from "../data/sections";

export default function Accordion() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const handleExpand = useCallback(() => {
    setProgress(1);
  }, []);

  const handleHover = (index: number) => {
    // on ignore le hover pendant qu'un panel est en train de s'ouvrir au scroll
    if (progress > 0) return;
    setActive(index);
  };

  const handleWheel = useCallback((deltaY: number) => {
    setProgress((p) => Math.min(Math.max(p + deltaY * 0.002, 0), 1));
  }, []);

  return (
    <div className="accordion">
      {progress > 0 && (
        <button className="back-button" onClick={() => setProgress(0)}>
          ← Retour
        </button>
      )}
      {sections.map((section, index) => (
        <Panel
          key={section.id}
          section={section}
          active={index === active}
          progress={progress}
          onHover={() => handleHover(index)}
          onWheelActive={index === active ? handleWheel : undefined}
          onExpand={index === active ? handleExpand : undefined}
        />
      ))}
    </div>
  );
}
