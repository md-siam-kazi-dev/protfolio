"use client";

import ImageWithFallback from "@/components/image-with-fallback";
import SectionHeading from "@/components/section-heading";
import { profile } from "@/data/profile";
import FadeInWrapper from "@/components/fade-in-wrapper";

export default function AboutSection() {
  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section
        id="about"
        className="border-t border-border py-24 sm:py-32"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="About"
            title="Who I Am"
            description="A bit about my journey, what drives me, and what I do when I'm not coding."
          />

          <div className="grid gap-12 md:grid-cols-5">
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
      </section>
    </FadeInWrapper>
  );
}