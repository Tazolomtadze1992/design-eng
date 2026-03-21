"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const springIsland = {
  type: "spring" as const,
  bounce: 0.2,
  duration: 0.6,
};

const contentReveal = {
  initial: { opacity: 0, filter: "blur(16px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
};

const contentRevealTransition = {
  duration: 0.32,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function LowBatteryNotification() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExpandedContentVisible, setIsExpandedContentVisible] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);

  useEffect(() => {
    if (!isExpanded) {
      setIsExpandedContentVisible(false);
      return;
    }

    window.requestAnimationFrame(() => {
      setIsExpandedContentVisible(true);
    });
  }, [isExpanded]);

  useEffect(() => {
    if (!isCollapsing) return;

    const timeoutId = window.setTimeout(() => {
      setIsCollapsing(false);
    }, 320);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isCollapsing]);

  const handleToggle = () => {
    if (isExpanded) {
      setIsExpandedContentVisible(false);
      setIsCollapsing(true);
      setIsExpanded(false);
      return;
    }

    setIsCollapsing(false);
    setIsExpanded(true);
  };

  const expandedContent = (
    <>
      <motion.div
        layout={false}
        initial={false}
        animate={
          isExpandedContentVisible
            ? contentReveal.animate
            : contentReveal.initial
        }
        transition={contentRevealTransition}
        className="min-w-0 flex-1"
      >
        <p className="text-[14px] font-medium leading-tight tracking-[-0.01em] text-white">
          10% Battery
        </p>
        <p className="mt-0.5 text-[12px] font-normal leading-snug text-white/45">
          Tap to turn on Low Power Mode
        </p>
      </motion.div>
      <motion.div
        layout={false}
        initial={false}
        animate={
          isExpandedContentVisible
            ? contentReveal.animate
            : contentReveal.initial
        }
        transition={contentRevealTransition}
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-[#2A1212] px-4 py-3"
      >
        <style>{`
          @keyframes battery-pulse {
            0% { transform: translate(-50%, -50%) scaleX(1) scaleY(1); opacity: 1; }
            75% { transform: translate(-50%, -50%) scaleX(3.2) scaleY(1.6); opacity: 0; }
            100% { transform: translate(-50%, -50%) scaleX(3.2) scaleY(1.6); opacity: 0; }
          }
        `}</style>
        <img
          src="/icons/battery-svg.svg"
          alt=""
          width={44}
          height={22}
          className="relative h-[22px] w-[44px] object-contain"
          aria-hidden
        />
        <svg
          className="pointer-events-none absolute left-[23px] top-1/2 z-10 h-6 w-3 overflow-visible"
          viewBox="0 0 24 24"
          preserveAspectRatio="none"
          fill="none"
          style={{
            animation: "battery-pulse 2.5s ease-out infinite",
          }}
          aria-hidden
        >
          <circle
            cx="12"
            cy="12"
            r="11"
            stroke="#FF556E"
            strokeWidth="1"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>
    </>
  );

  return (
    <div className="relative flex min-h-[376px] w-full items-center justify-center">
      <motion.button
        type="button"
        layout
        transition={springIsland}
        onClick={handleToggle}
        className="relative flex cursor-pointer items-center overflow-hidden rounded-full bg-black text-left shadow-none outline-none ring-0 focus-visible:ring-2 focus-visible:ring-white/30"
        aria-expanded={isExpanded}
        aria-label={
          isExpanded
            ? "Low battery notification, tap to collapse"
            : "Low battery preview, tap to expand"
        }
      >
        {!isExpanded ? (
          <motion.div
            initial={{ opacity: 0, filter: "blur(12px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="h-10 min-w-[190px] shrink-0"
            aria-hidden
          />
        ) : (
          <div className="flex h-[94px] w-[356px] items-center gap-4 px-6 py-6 pr-8">
            {expandedContent}
          </div>
        )}

        {isCollapsing ? (
          <div className="pointer-events-none absolute inset-0 flex h-[94px] w-[356px] items-center gap-4 px-6 py-6 pr-8">
            {expandedContent}
          </div>
        ) : null}
      </motion.button>
    </div>
  );
}
