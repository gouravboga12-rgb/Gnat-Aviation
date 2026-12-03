"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  fallbackDisplay: string;
}

export default function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  fallbackDisplay,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(fallbackDisplay);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 950;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Smooth ease-out-quart
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = target * eased;

            if (progress >= 1) {
              setDisplay(fallbackDisplay);
            } else {
              const formatted =
                decimals > 0
                  ? current.toFixed(decimals)
                  : Math.round(current).toString();
              setDisplay(`${prefix}${formatted}${suffix}`);
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, prefix, suffix, decimals, fallbackDisplay]);

  return (
    <div
      ref={ref}
      className="font-display text-4xl sm:text-[50px] font-semibold text-[#0B2545] leading-none tabular-nums"
    >
      {display}
    </div>
  );
}
