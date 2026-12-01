import { GraduationCap } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { education } from "@/data/education";
import FadeInWrapper from "@/components/fade-in-wrapper";

export default function EducationTimeline() {
  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="education" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Education"
            title="Academic Background"
            description="My formal education and qualifications."
          />

          <div className="relative max-w-3xl">
            {/* Rail */}
            <span
              className="absolute top-2 bottom-2 left-[23px] w-px bg-border"
              aria-hidden="true"
            />
            <div className="space-y-6">
              {education.map((entry) => (
                <div key={entry.institution} className="relative flex gap-5 sm:gap-6">
                  <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border bg-background">
                    <GraduationCap className="h-5 w-5 text-primary" />
                  </div>

                  <div className="min-w-0 flex-1 rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary/30 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold tracking-tight text-foreground">
                          {entry.institution}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {entry.degree} · {entry.field}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">
                        {entry.duration}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {entry.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </FadeInWrapper>
  );
}
