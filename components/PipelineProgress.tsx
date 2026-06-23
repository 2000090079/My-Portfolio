"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "framer-motion";

const STAGES = [
  { id: "SOURCE", label: "SOURCE", sectionId: "about" },
  { id: "BUILD", label: "BUILD", sectionId: "skills" },
  { id: "ARTIFACTS", label: "ARTIFACTS", sectionId: "projects" },
  { id: "TEST", label: "TEST", sectionId: "game" },
  { id: "DEPLOY", label: "DEPLOY", sectionId: "contact" },
];

export default function PipelineProgress() {
  const [activeStage, setActiveStage] = useState(-1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number>(0);

  const springProgress = useSpring(0, { stiffness: 120, damping: 25, mass: 0.8 });

  useEffect(() => {
    springProgress.set(scrollProgress);
  }, [scrollProgress, springProgress]);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
        setScrollProgress(pct);
        setVisible(scrollTop > 100);

        let current = -1;
        for (let i = 0; i < STAGES.length; i++) {
          const el = document.getElementById(STAGES[i].sectionId);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.6) current = i;
          }
        }
        setActiveStage(current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      {/* Progress bar */}
      <motion.div
        className="h-0.5 bg-green origin-left"
        style={{ scaleX: springProgress }}
      />

      {/* Stage labels */}
      <div className="bg-bg/90 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-2">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {STAGES.map((stage, i) => {
              const isActive = i === activeStage;
              const isPast = i < activeStage;
              return (
                <button
                  key={stage.id}
                  onClick={() => scrollTo(stage.sectionId)}
                  className={`
                    flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono transition-all duration-300 whitespace-nowrap
                    ${isActive
                      ? "text-green bg-green/10 border border-green/30"
                      : isPast
                        ? "text-text-muted border border-transparent hover:text-text"
                        : "text-text-dim border border-transparent hover:text-text-muted"
                    }
                  `}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                      isActive ? "bg-green animate-pulse" : isPast ? "bg-text-dim" : "bg-text-dim/40"
                    }`}
                  />
                  {stage.label}
                  {i < STAGES.length - 1 && (
                    <span className={`ml-1.5 ${isPast ? "text-text-dim" : "text-text-dim/30"}`}>
                      /
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
