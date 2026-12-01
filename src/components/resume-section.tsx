import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import FadeInWrapper from "@/components/fade-in-wrapper";

export default function ResumeSection() {
  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="resume" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-card px-6 py-14 text-center sm:px-12 sm:py-20">
            {/* Decorative glow + grid */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -top-24 left-1/2 h-64 w-[36rem] max-w-none -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
              <div
                className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, color-mix(in srgb, var(--foreground) 4%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 4%, transparent) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
            </div>

            <div className="relative">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.3em] text-primary">
                Resume
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
                Let&apos;s build something meaningful.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Interested in working together? Explore my background and
                experience.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Button
                  size="lg"
                  className="h-11 px-5 text-[15px]"
                  render={
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    />
                  }
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-11 px-5 text-[15px]"
                  render={<a href="#contact" />}
                >
                  Contact Me
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>

              <p className="mt-6 font-mono text-xs text-muted-foreground">
                {profile.name} · {profile.role} · PDF
              </p>
            </div>
          </div>
        </div>
      </section>
    </FadeInWrapper>
  );
}
