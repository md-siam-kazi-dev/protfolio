"use client";

import { useState } from "react";
import SectionHeading from "@/components/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StackIcon from "tech-stack-icons";
import { skills, type SkillCategory } from "@/data/skills";
import FadeInWrapper from "@/components/fade-in-wrapper";

const categoryLabels: Record<SkillCategory, string> = {
  Frontend: "Frontend",
  Backend: "Backend",
  Database: "Database",
  Tools: "Tools & DevOps",
  Other: "Other",
};

const categoryNotes: Record<SkillCategory, string> = {
  Frontend: "Interfaces, design systems, and everything the user sees.",
  Backend: "APIs, servers, and the logic behind the product.",
  Database: "Modeling, querying, and storing data reliably.",
  Tools: "The workflow that keeps shipping fast and safe.",
  Other: "Foundations that make all of the above stronger.",
};

function getTechIcon(icon: string) {
  const map: Record<string, string> = {
    nextjs: "nextjs",
    react: "react",
    typescript: "typescript",
    tailwindcss: "tailwindcss",
    html5: "html5",
    css3: "css3",
    nodejs: "nodejs",
    expressjs: "expressjs",
    python: "python",
    rest: "openapi",
    postgresql: "postgresql",
    mongodb: "mongodb",
    prisma: "prisma",
    git: "git",
    docker: "docker",
    vscode: "vscode",
    figma: "figma",
    linux: "linux",
    dsa: "thealgorithms",
    algo: "thealgorithms",
  };
  return map[icon.toLowerCase()] ?? "git";
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] =
    useState<SkillCategory>("Frontend");

  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="skills" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Skills"
            title="Technologies & Tools"
            description="A curated list of technologies I work with, organized by discipline."
          />

          <Tabs
            value={activeCategory}
            onValueChange={(v) => setActiveCategory(v as SkillCategory)}
            className="w-full"
          >
            <TabsList className="mb-10 flex h-auto w-full max-w-full flex-nowrap justify-start gap-1 overflow-x-auto rounded-2xl border border-border bg-card p-1.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:rounded-full [&::-webkit-scrollbar]:hidden">
              {skills.map((group) => (
                <TabsTrigger
                  key={group.category}
                  value={group.category}
                  className="h-auto flex-none shrink-0 rounded-full px-3.5 py-2 text-[13px] whitespace-nowrap sm:px-4 sm:text-sm"
                >
                  {categoryLabels[group.category]}
                  <span className="ml-1.5 font-mono text-[11px] opacity-60">
                    {group.items.length}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {skills.map((group) => (
              <TabsContent key={group.category} value={group.category}>
                <p className="mb-6 text-sm text-muted-foreground">
                  {categoryNotes[group.category]}
                </p>
                <div
                  key={group.category}
                  className="grid animate-in gap-3.5 fade-in duration-300 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {group.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-4.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/[0.06] sm:p-5"
                    >
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/[0.07] ring-1 ring-primary/15 ring-inset transition-colors group-hover:bg-primary/[0.12]">
                        <StackIcon
                          name={getTechIcon(skill.icon)}
                          className="h-7 w-7"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">
                          {skill.name}
                        </p>
                        <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                          {categoryLabels[group.category]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </FadeInWrapper>
  );
}
