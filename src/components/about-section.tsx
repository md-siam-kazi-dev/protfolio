"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import ImageWithFallback from "@/components/image-with-fallback";
import SectionHeading from "@/components/section-heading";
import { profile } from "@/data/profile";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      className="border-t border-border py-24 sm:py-32"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title="Who I Am"
          description="A bit about my journey, what drives me, and what I do when I'm not coding."
        />

        <div className="grid gap-12 md:grid-cols-5">
          {/* Text */}
          <div className="space-y-5 md:col-span-3">
            <p className="text-base leading-relaxed text-muted-foreground">
              {profile.about.journey}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {profile.about.enjoys}
            </p>

            <div className="pt-4">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                When I'm not coding
              </h3>
              <ul className="flex flex-wrap gap-2">
                {profile.about.hobbies.map((hobby) => (
                  <li
                    key={hobby}
                    className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground"
                  >
                    {hobby}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visual */}
          <div className="relative md:col-span-2">
            <div className="sticky top-28 overflow-hidden rounded-2xl border border-border">
              <div className="relative aspect-[4/5] w-full">
                <ImageWithFallback
                  src={profile.photo}
                  alt={`${profile.name} — about photo`}
                  fill
                  className="object-cover"
                  fallbackText={profile.name.split(" ").map((n) => n[0]).join("")}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}