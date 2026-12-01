import { ArrowRight, Briefcase, Mail, MapPin, User } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";
import SectionHeading from "@/components/section-heading";
import { profile } from "@/data/profile";
import { emptyExperienceMessage } from "@/data/experience";
import FadeInWrapper from "@/components/fade-in-wrapper";

const infoRows = [
  { icon: User, label: "Name", value: profile.name },
  { icon: Briefcase, label: "Role", value: profile.role },
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
];

export default function AboutSection() {
  return (
    <FadeInWrapper direction="up" duration={0.6}>
      <section id="about" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="About"
            title="Who I Am"
            description="A bit about my journey, what drives me, and what I do when I'm not coding."
          />

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial text */}
            <div className="lg:col-span-7">
              <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl sm:leading-relaxed">
                {profile.about.journey}
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {profile.about.enjoys}
              </p>

              <div className="mt-10 border-t border-border pt-8">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                  When I&apos;m not coding
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {profile.about.hobbies.map((hobby) => (
                    <li
                      key={hobby}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      {hobby}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Personal info panel */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="rounded-3xl border border-border bg-card p-6 sm:p-7">
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/25">
                      <ImageWithFallback
                        src={profile.photo}
                        alt={`${profile.name} — profile photo`}
                        fill
                        className="object-cover"
                        fallbackText={profile.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">
                        {profile.name}
                      </p>
                      <p className="truncate font-mono text-xs text-muted-foreground">
                        {profile.role}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 space-y-1 border-t border-border pt-5">
                    {infoRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-4 py-2"
                      >
                        <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                          <row.icon className="h-4 w-4 text-primary" />
                          {row.label}
                        </dt>
                        <dd className="truncate text-sm font-medium text-foreground">
                          {row.href ? (
                            <a
                              href={row.href}
                              className="transition-colors hover:text-primary"
                            >
                              {row.value}
                            </a>
                          ) : (
                            row.value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-4 rounded-3xl border border-primary/25 bg-primary/[0.06] p-6 sm:p-7">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
                    Currently
                  </p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-foreground">
                    {emptyExperienceMessage}
                  </p>
                  <a
                    href="#projects"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                  >
                    See my projects
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeInWrapper>
  );
}
