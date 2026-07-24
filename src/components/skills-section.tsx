"use client";

import SectionHeading from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skills, type SkillCategory } from "@/data/skills";
import {
  Braces,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Hash,
  Paintbrush,
  Server,
  Settings2,
  Terminal,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const categoryLabels: Record<SkillCategory, string> = {
  Frontend: "Frontend",
  Backend: "Backend",
  Database: "Database",
  Tools: "Tools & DevOps",
  Other: "Other",
};

function getTechIcon(icon: string) {
  const i = icon.toLowerCase();
  if (i === "next.js" || i === "nextjs") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm4.8 14.1-1.7-1.2 1.7-1.2-1.3-2.1-2.2.1 1.6-1.3h-1.6l-1.5 1.3 1.6-1.3H10l-2.2-.1 1.3 2.1 1.7 1.2-1.7 1.2 1.3.1 2.2-.1-1.6 1.3h1.6l1.5-1.3-1.6 1.3h1.6l2.2.1-1.3-2.1z" />
      </svg>
    );
  }
  if (i === "react") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 10.5c-1.5 0-2.7 1.2-2.7 2.7s1.2 2.7 2.7 2.7 2.7-1.2 2.7-2.7-1.2-2.7-2.7-2.7zm0 4.4c-.9 0-1.7-.7-1.7-1.7s.7-1.7 1.7-1.7 1.7.7 1.7 1.7-.8 1.7-1.7 1.7z" />
      </svg>
    );
  }
  if (i === "typescript") return <Braces size={24} aria-hidden="true" />;
  if (i === "tailwind css" || i === "tailwindcss")
    return <Paintbrush size={24} aria-hidden="true" />;
  if (i === "html5" || i === "html") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3.6 2.3h16.8l-1.6 18.1L12 22l-6.8-1.6L3.6 2.3zM11 6.8h1.6l.4 2.6H11V6.8zm2.5 4.9h-2.1v2h2.1v-2z" />
      </svg>
    );
  }
  if (i === "css3" || i.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M2.5 2h19l-1.6 18.6L12 22l-7.9-1.4L2.5 2zM11 6.5h1.5l.3 2.2H11V6.5zm2.5 4.7h-2v2h2v-2z" />
      </svg>
    );
  }
  if (i === "node.js" || i === "nodejs") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm4.8 14.1-1.7-1.2 1.7-1.2-1.3-2.1-2.2.1 1.6-1.3h-1.6l-1.5 1.3 1.6-1.3H10l-2.2-.1 1.3 2.1 1.7 1.2-1.7 1.2 1.3.1 2.2-.1-1.6 1.3h1.6l1.5-1.3-1.6 1.3h1.6l2.2.1-1.3-2.1z" />
      </svg>
    );
  }
  if (i === "express") return <Server size={24} aria-hidden="true" />;
  if (i === "python") return <Terminal size={24} aria-hidden="true" />;
  if (i === "rest apis" || i === "api")
    return <Settings2 size={24} aria-hidden="true" />;
  if (i === "postgresql") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
      </svg>
    );
  }
  if (i === "mongodb") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm1.5 13.5c-.5 1-2.3 2.2-3.3 2.2l-.2-.7h-.1c-.5-.2-.8-.6-.8-1.2l3.4.7z" />
      </svg>
    );
  }
  if (i === "prisma") return <Database size={24} aria-hidden="true" />;
  if (i === "git") return <GitBranch size={24} aria-hidden="true" />;
  if (i === "docker") return <Container size={24} aria-hidden="true" />;
  if (i === "vscode" || i === "vs code")
    return <FileCode2 size={24} aria-hidden="true" />;
  if (i === "figma") return <Paintbrush size={24} aria-hidden="true" />;
  if (i === "linux") return <Terminal size={24} aria-hidden="true" />;
  if (i === "data structures" || i === "dsa")
    return <Hash size={24} aria-hidden="true" />;
  if (i === "algorithms" || i === "algo")
    return <Cpu size={24} aria-hidden="true" />;
  return <Settings2 size={24} aria-hidden="true" />;
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] =
    useState<SkillCategory>("Frontend");

  useEffect(() => {
    // GSAP animation will be added in the animation pass
  }, []);

  const activeSkills = skills.find((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="border-t border-border py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies & Tools"
          description="A curated list of technologies I work with, organized by discipline."
        />

        <Tabs
          defaultValue="Frontend"
          value={activeCategory}
          onValueChange={(v) => setActiveCategory(v as SkillCategory)}
          className="w-full"
        >
          <TabsList className="mb-8 flex-wrap">
            {skills.map((group) => (
              <TabsTrigger key={group.category} value={group.category}>
                {categoryLabels[group.category]}
              </TabsTrigger>
            ))}
          </TabsList>

          {skills.map((group) => (
            <TabsContent key={group.category} value={group.category}>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {group.items.map((skill) => (
                  <Card
                    key={skill.name}
                    className="flex flex-col items-center gap-3 p-6 text-center transition-all hover:border-primary/30 hover:shadow-sm"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {getTechIcon(skill.icon)}
                    </div>
                    <div>
                      <p className="font-medium">{skill.name}</p>
                      {skill.level && (
                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary transition-all duration-500"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      )}
                    </div>
                    {skill.level && (
                      <Badge variant="secondary" className="text-xs">
                        {skill.level}%
                      </Badge>
                    )}
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
