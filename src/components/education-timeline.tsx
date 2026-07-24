"use client";

import { useEffect, useRef } from "react";
import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { education } from "@/data/education";

export default function EducationTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // GSAP animation will be added in the animation pass
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="border-t border-border py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="My formal education and qualifications."
        />

        <div className="relative space-y-8 before:absolute before:left-[23px] before:top-2 before:h-[calc(100%-32px)] before:w-0.5 before:bg-border">
          {education.map((entry, index) => (
            <div key={index} className="relative flex gap-6">
              {/* Icon */}
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>

              {/* Content */}
              <Card className="flex-1 p-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-semibold">{entry.institution}</h3>
                    <p className="text-sm text-muted-foreground">
                      {entry.degree} in {entry.field}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-muted-foreground">
                    {entry.duration}
                  </span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {entry.note}
                </p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}