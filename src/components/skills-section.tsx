"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { skills, type SkillCategory } from "@/data/skills";
import {
  Globe,
  Cpu,
  FileCode2,
  Paintbrush,
  Server,
  Database,
  Container,
  GitBranch,
  Terminal,
  Braces,
  Hash,
  Settings2,
} from "lucide-react";

const categoryLabels: Record<SkillCategory, string> = {
  Frontend: "Frontend",
  Backend: "Backend",
  Database: "Database",
  Tools: "Tools & DevOps",
  Other: "Other",
};

function getTechIcon(icon: string) {
  const i = icon.toLowerCase();
  if (i === "next.js" || i === "nextjs") return <Globe size={24} aria-hidden="true" />;
  if (i === "react") return <Cpu size={24} aria-hidden="true" />;
  if (i === "typescript") return <Braces size={24} aria-hidden="true" />;
  if (i === "tailwind css" || i === "tailwindcss") return <Paintbrush size={24} aria-hidden="true" />;
  if (i === "html5") return <FileCode2 size={24} aria-hidden="true" />;
  if (i === "css3") return <Paintbrush size={24} aria-hidden="true" />;
  if (i === "node.js" || i === "nodejs") return <Server size={24} aria-hidden="true" />;
  if (i === "express") return <Server size={24} aria-hidden="true" />;
  if (i === "python") return <Terminal size={24} aria-hidden="true" />;
  if (i === "rest apis" || i === "api") return <Settings2 size={24} aria-hidden="true" />;
  if (i === "postgresql") return <Database size={24} aria-hidden="true" />;
  if (i === "mongodb") return <Database size={24} aria-hidden="true" />;
  if (i === "prisma") return <Database size={24} aria-hidden="true" />;
  if (i === "git") return <GitBranch size={24} aria-hidden="true" />;
  if (i === "docker") return <Container size={24} aria-hidden="true" />;
  if (i === "vscode") return <FileCode2 size={24} aria-hidden="true" />;
  if (i === "figma") return <Paintbrush size={24} aria-hidden="true" />;
  if (i === "linux") return <Terminal size={24} aria-hidden="true" />;
  if (i === "data structures" || i === "dsa") return <Hash size={24} aria-hidden="true" />;
  if (i === "algorithms" || i === "algo") return <Cpu size={24} aria-hidden="true" />;
  return <Settings2 size={24} aria-hidden="true" />;
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("Frontend");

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
