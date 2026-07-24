"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // gsap.context() scopes all tweens/triggers created inside it so that
    // ctx.revert() can properly undo them (including resetting inline
    // styles like opacity/transform) instead of just killing the tween
    // wherever it happens to be — which is what was leaving elements
    // stuck invisible.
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

      // Make sure ScrollTrigger re-measures positions once everything
      // (images, fonts) has settled, so elements already in view on load
      // (like the Hero) are correctly detected and played immediately
      // instead of relying on a stale first measurement.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    // ctx.revert() undoes everything gsap.context() created — including
    // resetting any inline styles gsap.from() applied — so a Strict Mode
    // double-invoke (or real unmount) can't leave elements stuck at
    // opacity: 0.
    return () => ctx.revert();
  }, []);

  return <>{children}</>;
}

export default SmoothScrollProvider;