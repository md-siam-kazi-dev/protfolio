"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { experience, emptyExperienceMessage } from "@/data/experience";
import type { ExperienceEntry } from "@/data/experience";
import FadeInWrapper from "@/components/fade-in-wrapper";
import { scrollToSection } from "@/components/smooth-scroll-provider";

/* Editor chrome shared by the populated and empty states.
   The editor surface stays dark in both themes, like a real code editor. */
function EditorWindow({
  filename,
  children,
}: {
  filename: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0f] shadow-2xl shadow-black/20">
      <div className="flex items-center gap-3 border-b border-white/[0.07] bg-[#121216] px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-zinc-400">
          {filename}
        </span>
      </div>
      {children}
    </div>
  );
}

function CodeLines({ entry }: { entry: ExperienceEntry }) {
  const kw = "text-[#c792ea]";
  const prop = "text-[#82aaff]";
  const str = "text-[#c3e88d]";
  const punct = "text-zinc-500";
  return (
    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:text-sm sm:leading-7">
      <code>
        <span className={kw}>const</span>{" "}
        <span className="text-[#ffcb6b]">experience</span>{" "}
        <span className={punct}>=</span> <span className={punct}>{"{"}</span>
        {"\n  "}
        <span className={prop}>title</span>
        <span className={punct}>:</span>{" "}
        <span className={str}>&quot;{entry.title}&quot;</span>
        <span className={punct}>,</span>
        {"\n  "}
        <span className={prop}>company</span>
        <span className={punct}>:</span>{" "}
        <span className={str}>&quot;{entry.company}&quot;</span>
        <span className={punct}>,</span>
        {"\n  "}
        <span className={prop}>from</span>
        <span className={punct}>:</span>{" "}
        <span className={str}>&quot;{entry.from}&quot;</span>
        <span className={punct}>,</span>
        {"\n  "}
        <span className={prop}>to</span>
        <span className={punct}>:</span>{" "}
        <span className={str}>&quot;{entry.to ?? "Present"}&quot;</span>
        <span className={punct}>,</span>
        {"\n"}
        <span className={punct}>{"}"}</span>
        <span className={punct}>;</span>
      </code>
    </pre>
  );
}

export default function ExperienceEditor() {
  const hasExperience = experience.length > 0;
  const [activeJob, setActiveJob] = useState<string>(
    experience[0]?.id ?? ""
  );
  const activeEntry = experience.find((e) => e.id === activeJob) ??
    experience[0];

  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="experience" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Experience"
            title="Where I've Worked"
            description={
              hasExperience
                ? "Click through the tabs to explore my professional experience."
                : "Every engineer starts somewhere — here's where I am right now."
            }
          />

          {!hasExperience ? (
            <div className="mx-auto max-w-3xl">
              <EditorWindow filename="experience.ts">
                <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 sm:p-6 sm:text-sm sm:leading-7">
                  <code>
                    <span className="text-[#c792ea]">const</span>{" "}
                    <span className="text-[#ffcb6b]">experience</span>{" "}
                    <span className="text-zinc-500">=</span>{" "}
                    <span className="text-zinc-300">[]</span>
                    <span className="text-zinc-500">;</span>
                    {"\n\n"}
                    <span className="text-zinc-500 italic">
                      {"// "}
                      {emptyExperienceMessage}
                    </span>
                    {"\n"}
                    <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink-cursor bg-primary" />
                  </code>
                </pre>
                <div className="border-t border-white/[0.07] bg-[#121216] px-5 py-4 sm:px-6">
                  <p className="text-sm leading-relaxed text-zinc-400">
                    Until the first entry lands here, my projects are the
                    proof of work — real products, shipped and live.
                  </p>
                </div>
              </EditorWindow>

              <div className="mt-6 text-center">
                <Button
                  size="lg"
                  render={
                    <a
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("#projects");
                      }}
                    />
                  }
                >
                  See the projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-6 lg:flex-row">
              {/* Tab strip */}
              <div
                className="flex shrink-0 flex-row gap-2 overflow-x-auto lg:flex-col"
                role="tablist"
                aria-label="Jobs"
              >
                {experience.map((entry) => (
                  <button
                    key={entry.id}
                    role="tab"
                    aria-selected={activeEntry?.id === entry.id}
                    onClick={() => setActiveJob(entry.id)}
                    className={`rounded-xl border px-4 py-3 text-left whitespace-nowrap transition-all lg:min-w-52 ${
                      activeEntry?.id === entry.id
                        ? "border-primary/50 bg-primary/[0.07] text-foreground"
                        : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                    }`}
                  >
                    <span className="block font-mono text-[11px] opacity-60">
                      {entry.id}.ts
                    </span>
                    <span className="mt-0.5 block text-sm font-medium">
                      {entry.company}
                    </span>
                  </button>
                ))}
              </div>

              {/* Editor */}
              <div className="min-w-0 flex-1">
                {activeEntry && (
                  <EditorWindow filename={`${activeEntry.id}.ts`}>
                    <CodeLines entry={activeEntry} />
                    <div className="border-t border-white/[0.07] bg-[#121216] p-5 sm:p-6">
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {activeEntry.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {activeEntry.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </EditorWindow>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </FadeInWrapper>
  );
}
