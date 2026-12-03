"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AOSInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-aos]")
    );
    if (elements.length === 0) return;

    const belowFold: HTMLElement[] = [];

    elements.forEach((el) => {
      // Clear any previous state cleanly without hiding above-the-fold hero content
      el.classList.remove(
        "reveal-base",
        "reveal-up",
        "reveal-left",
        "reveal-right",
        "reveal-zoom",
        "reveal-visible"
      );

      const rect = el.getBoundingClientRect();
      // Only animate elements that start below the current viewport fold so navigation never blinks
      if (rect.top >= window.innerHeight * 0.94) {
        const type = el.getAttribute("data-aos") || "fade-up";
        el.classList.add("reveal-base");
        if (type === "fade-right") {
          el.classList.add("reveal-left");
        } else if (type === "fade-left") {
          el.classList.add("reveal-right");
        } else if (type === "zoom-in-up" || type === "zoom-in") {
          el.classList.add("reveal-zoom");
        } else {
          el.classList.add("reveal-up");
        }

        const delay = el.getAttribute("data-aos-delay");
        if (delay) {
          el.style.transitionDelay = `${delay}ms`;
        }
        belowFold.push(el);
      }
    });

    if (belowFold.length === 0) return;

    const revealElement = (el: HTMLElement) => {
      el.classList.add("reveal-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    belowFold.forEach((el) => observer.observe(el));

    // Scroll safety net so fast scrolling never leaves any block hidden
    const onScroll = () => {
      belowFold.forEach((el) => {
        if (el.classList.contains("reveal-visible")) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98) {
          revealElement(el);
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
