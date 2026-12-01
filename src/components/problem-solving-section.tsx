"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Gauge, Trophy } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { problemSolvingProfiles } from "@/data/problem-solving";
import FadeInWrapper from "@/components/fade-in-wrapper";

function NumberTicker({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animated.current) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      el.textContent = `${value}`;
      animated.current = true;
      return;
    }

    const duration = 1400;
    let startTime: number | null = null;
    let raf = 0;

    function animate(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el!.textContent = `${Math.round(eased * value)}`;
      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          raf = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  // Render the real value server-side (readable without JS);
  // the count-up animation replays from 0 when scrolled into view.
  return <span ref={ref}>{value}</span>;
}

export default function ProblemSolvingSection() {
  if (problemSolvingProfiles.length === 0) return null;

  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section
        id="problem-solving"
        className="relative overflow-hidden border-t border-border py-24 sm:py-32"
      >
        {/* Distinct backdrop: faint accent glow over a muted band */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-muted/40" aria-hidden="true">
          <div className="absolute top-0 left-1/3 h-72 w-[36rem] rounded-full bg-primary/[0.09] blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Problem Solving"
            title="Competitive Programming"
            description="Data structures and algorithms practice — the training ground behind how I think about code."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:max-w-4xl">
            {problemSolvingProfiles.map((entry) => (
              <article
                key={entry.platform}
                className="group flex flex-col rounded-3xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/[0.05] sm:p-7"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/[0.08] font-mono text-sm font-bold text-primary ring-1 ring-primary/15 ring-inset">
                      {entry.platform.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {entry.platform}
                      </h3>
                      {entry.rank && (
                        <p className="font-mono text-xs text-muted-foreground">
                          {entry.rank}
                        </p>
                      )}
                    </div>
                  </div>
                  {entry.solved !== undefined ? (
                    <Trophy className="h-5 w-5 text-primary" aria-hidden="true" />
                  ) : (
                    <Gauge className="h-5 w-5 text-primary" aria-hidden="true" />
                  )}
                </div>

                <div className="mt-7">
                  {entry.solved !== undefined && (
                    <>
                      <p className="text-5xl font-bold tracking-tight text-foreground tabular-nums">
                        <NumberTicker value={entry.solved} />
                      </p>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        problems solved
                      </p>
                    </>
                  )}
                  {entry.rating !== undefined && (
                    <>
                      <p className="text-5xl font-bold tracking-tight text-foreground tabular-nums">
                        <NumberTicker value={entry.rating} />
                      </p>
                      <p className="mt-1.5 text-sm text-muted-foreground">
                        current rating
                      </p>
                    </>
                  )}
                </div>

                <Button
                  variant="outline"
                  className="mt-7 w-full"
                  render={
                    <a href={entry.url} target="_blank" rel="noopener noreferrer" />
                  }
                >
                  View Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </FadeInWrapper>
  );
}
