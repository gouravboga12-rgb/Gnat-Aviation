"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isFirstLayout = useRef(true);
  const isFirstEffect = useRef(true);
  const [barActive, setBarActive] = useState(false);

  // Force immediate scroll-to-top before paint on every route navigation
  useLayoutEffect(() => {
    if (isFirstLayout.current) {
      isFirstLayout.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    if (isFirstEffect.current) {
      isFirstEffect.current = false;
      return;
    }
    setBarActive(true);
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    });
    const timer = setTimeout(() => {
      setBarActive(false);
    }, 320);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className={`fixed top-0 left-0 right-0 z-[70] h-[3px] bg-[#F0B000] transition-all duration-300 ease-out origin-left pointer-events-none ${
          barActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        }`}
      />
      {children}
    </div>
  );
}
