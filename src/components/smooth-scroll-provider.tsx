"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Expose Lenis instance so other components (e.g. navbar) can call scrollTo()
let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

/** Smooth-scroll to an in-page section (falls back to native scrolling,
 *  and to home-page navigation when the section isn't on this page). */
export function scrollToSection(selector: string) {
  const target = document.querySelector(selector);
  if (!target) {
    window.location.href = `/${selector}`;
    return;
  }
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target as HTMLElement, { offset: -96 });
  } else {
    (target as HTMLElement).scrollIntoView({ behavior: "smooth" });
  }
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    lenisInstance = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time: number) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const elements = document.querySelectorAll("[data-animate]");

      elements.forEach((el) => {
        const element = el as HTMLElement;
        const animationType = element.dataset.animate;

        const base = {
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            end: "top 70%",
            toggleActions: "play none none reverse",
          },
        };

        if (animationType === "fade-in") {
          gsap.from(element, { ...base, y: 20, duration: 0.6, ease: "power2.out" });
        } else if (animationType === "fade-in-up") {
          gsap.from(element, {
            ...base,
            y: 40,
            scrollTrigger: { ...base.scrollTrigger, toggleActions: "play none none none" },
          });
        } else if (animationType === "fade-in-down") {
          gsap.from(element, { ...base, y: -40 });
        } else if (animationType === "scale-in") {
          gsap.from(element, {
            ...base,
            scale: 0.8,
            duration: 0.5,
            ease: "back.out(1.7)",
          });
        }
      });

      const heroElements = document.querySelectorAll("[data-animate-hero]");
      heroElements.forEach((el) => {
        const element = el as HTMLElement;
        const animationType = element.dataset.animateHero;
        if (animationType === "fade-in-up") {
          gsap.from(element, { opacity: 0, y: 40, duration: 0.8, ease: "power2.out", delay: 0.1 });
        } else if (animationType === "fade-in") {
          gsap.from(element, { opacity: 0, duration: 0.8, ease: "power2.out", delay: 0.1 });
        }
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove((time: number) => {
        lenis.raf(time * 1000);
      });
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  return <>{children}</>;
}

export default SmoothScrollProvider;