"use client";

import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/section-heading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StackIcon from "tech-stack-icons";
import { skills, type SkillCategory } from "@/data/skills";
import { useState } from "react";
import FadeInWrapper from "@/components/fade-in-wrapper";

const categoryLabels: Record<SkillCategory, string> = {
  Frontend: "Frontend",
  Backend: "Backend",
  Database: "Database",
  Tools: "Tools & DevOps",
  Other: "Other",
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

  const activeSkills = skills.find((s) => s.category === activeCategory);

  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section
        id="skills"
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
                <AnimatePresence mode="wait">
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {group.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex flex-col items-center gap-3 p-6 text-center transition-all hover:bg-primary/5 rounded-xl"
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all duration-300 hover:shadow-[0_0_12px_rgba(56,189,248,0.5),0_0_24px_rgba(56,189,248,0.3),0_0_48px_rgba(56,189,248,0.1)]">
                            <StackIcon
                              name={getTechIcon(skill.icon)}
                              className="h-8 w-8"
                            />
                          </div>
                          <p className="font-medium">{skill.name}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
             ))}
           </Tabs>
         </div>
      </section>
    </FadeInWrapper>
  );
}