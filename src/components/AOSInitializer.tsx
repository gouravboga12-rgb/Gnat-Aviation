"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AOSInitializer() {
  const pathname = usePathname();

  useEffect(() => {
    const trackedBelowFold = new Set<HTMLElement>();

    const revealElement = (el: HTMLElement) => {
      el.classList.add("reveal-visible");
      trackedBelowFold.delete(el);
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

    const setupElement = (el: HTMLElement, forceReset = false) => {
      if (!forceReset && el.dataset.aosInit === "1") return;
      el.dataset.aosInit = "1";

      // Clear any previous state cleanly without hiding above-the-fold hero content
      el.classList.remove(
        "reveal-base",
        "reveal-up",
        "reveal-left",
        "reveal-right",
        "reveal-zoom",
        "reveal-visible"
      );
      el.style.transitionDelay = "";

      const rect = el.getBoundingClientRect();
      // Only animate elements that start below the visible fold so navigation never blinks or clips peeking headers
      if (rect.top >= window.innerHeight * 0.97) {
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
        trackedBelowFold.add(el);
        observer.observe(el);
      }
    };

    const initialElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-aos]")
    );
    initialElements.forEach((el) => setupElement(el, true));

    // Scroll safety net so fast scrolling never leaves any block hidden
    const onScroll = () => {
      trackedBelowFold.forEach((el) => {
        if (el.classList.contains("reveal-visible")) {
          trackedBelowFold.delete(el);
          return;
        }
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98) {
          revealElement(el);
          observer.unobserve(el);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // Observe dynamically mounted elements (e.g. filter/search updates on /clients/ or /insights/)
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.hasAttribute("data-aos")) {
            setupElement(node, false);
          }
          node
            .querySelectorAll<HTMLElement>("[data-aos]")
            .forEach((child) => setupElement(child, false));
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
