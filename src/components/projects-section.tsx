"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, Code, Trophy, Star } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { problemSolvingProfiles } from "@/data/problem-solving";
import FadeInWrapper from "@/components/fade-in-wrapper";

function NumberTicker({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    if (!ref.current || animated.current) return;
    const el = ref.current;
    const start = 0;
    const end = value;
    const duration = 1.5;
    let startTime: number | null = null;

    function animate(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * (end - start) + start);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        el.textContent = `${end}${suffix}`;
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function ProjectsSection() {
  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section
        id="projects"
        className="border-t border-border py-24 sm:py-32"
      >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've Built"
          description="A selection of projects I've worked on recently."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* Problem Solving / Competitive Programming */}
        {problemSolvingProfiles.length > 0 && (
          <div className="mt-16">
            <div className="mb-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Code className="h-5 w-5 shrink-0 text-primary" />
                <span>Problem Solving & Competitive Programming</span>
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                My profiles on competitive programming platforms.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {problemSolvingProfiles.map((entry) => (
                <Card key={entry.platform} className="p-5 transition-all hover:border-primary/30 hover:shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-semibold truncate">{entry.platform}</h4>
                      {entry.rank && (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          Rank: {entry.rank}
                        </p>
                      )}
                    </div>
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Star className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3">
                    {entry.solved !== undefined && (
                      <div className="flex items-center gap-1.5 text-sm">
                        <Trophy className="h-4 w-4 shrink-0 text-yellow-500" />
                        <span>
                          <strong>
                            <NumberTicker value={entry.solved} />
                          </strong>{" "}
                          solved
                        </span>
                      </div>
                    )}
                    {entry.rating !== undefined && (
                      <Badge variant="secondary" className="text-xs">
                        Rating: <NumberTicker value={entry.rating} /> Max Rating: <NumberTicker value={900} />
                      </Badge>
                    )}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4 w-full"
                    render={
                      <a href={entry.url} target="_blank" rel="noopener noreferrer" />
                    }
                  >
                    View Profile
                    <ExternalLink className="ml-1 h-3.5 w-3.5 shrink-0" />
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
      </section>
    </FadeInWrapper>
  );
}
