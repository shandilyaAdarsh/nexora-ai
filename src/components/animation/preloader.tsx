"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";

export function Preloader() {
  const [visible, setVisible] = React.useState(false);
  const [progress, setProgress] = React.useState(18);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = sessionStorage.getItem("nexora_preloader_seen");

    if (prefersReduced || alreadySeen) {
      return;
    }

    sessionStorage.setItem("nexora_preloader_seen", "1");
    const raf = window.requestAnimationFrame(() => setVisible(true));

    const t1 = window.setTimeout(() => setProgress(62), 140);
    const t2 = window.setTimeout(() => setProgress(100), 380);
    const t3 = window.setTimeout(() => setVisible(false), 680);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nexora-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08090D]"
          role="status"
          aria-label="Loading NEXORA AI"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="relative h-14 w-14 flex items-center justify-center">
              <svg
                width="56"
                height="56"
                viewBox="0 0 56 56"
                fill="none"
                aria-hidden="true"
              >
                <motion.circle
                  cx="28"
                  cy="28"
                  r="24"
                  stroke="rgba(156,123,255,0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="150"
                  initial={{ strokeDashoffset: 150 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
                <path
                  d="M17 37V19L39 37V19"
                  stroke="#9C7BFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="17" cy="19" r="3" fill="#9C7BFF" />
                <circle cx="39" cy="19" r="3" fill="#65D6FF" />
                <circle cx="17" cy="37" r="3" fill="#F5F5FA" />
                <circle cx="39" cy="37" r="3" fill="#9C7BFF" />
              </svg>
            </div>

            <div className="flex flex-col items-center gap-3">
              <span className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-[#F5F5FA]">
                NEXORA <span className="text-[#9C7BFF]">AI</span>
              </span>
              <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#9C7BFF] to-[#65D6FF]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#6B7085]">
                INITIALIZING LAYER / {String(progress).padStart(3, "0")}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
