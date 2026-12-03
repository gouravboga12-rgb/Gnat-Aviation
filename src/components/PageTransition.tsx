"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [barActive, setBarActive] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setBarActive(true);
    const timer = setTimeout(() => {
      setBarActive(false);
    }, 380);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="relative">
      {/* Non-blocking top progress bar on client-side route transitions */}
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
