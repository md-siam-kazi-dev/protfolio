"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, ArrowRight, Download, Mail, MapPin } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { emptyExperienceMessage } from "@/data/experience";
import { scrollToSection } from "@/components/smooth-scroll-provider";
import { socialIcons } from "@/components/social-icons";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-item]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.1,
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        "[data-hero-photo]",
        { opacity: 0, y: 40, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.35,
          clearProps: "transform",
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative overflow-hidden pt-36 pb-20 sm:pt-40 lg:pb-28"
    >
      {/* Backdrop: technical grid + soft accent glow */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in srgb, var(--foreground) 5%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--foreground) 5%, transparent) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="absolute -top-32 left-1/2 h-96 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Content */}
        <div className="lg:col-span-7">
          <div data-hero-item className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {emptyExperienceMessage.split(" — ")[0]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {profile.location}
            </span>
          </div>

          <p
            data-hero-item
            className="mt-8 font-mono text-xs font-medium uppercase tracking-[0.35em] text-primary sm:text-sm"
          >
            Hello, I&apos;m Siam
          </p>

          <h1
            data-hero-item
            className="mt-4 text-[2.65rem] leading-[1.05] font-bold tracking-tight text-foreground sm:text-6xl lg:text-[4.35rem]"
          >
            Building digital experiences that solve{" "}
            <span className="bg-gradient-to-r from-primary via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              real problems.
            </span>
          </h1>

          <p
            data-hero-item
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            I&apos;m a software developer passionate about building scalable web
            applications, backend systems, and useful digital products.
          </p>

          <div data-hero-item className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="h-11 px-5 text-[15px]"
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
              Explore My Work
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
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
          </div>

          <div data-hero-item className="mt-9 flex items-center gap-2.5">
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  {Icon && <Icon className="h-[18px] w-[18px]" />}
                </a>
              );
            })}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
            <span className="ml-2 hidden font-mono text-xs text-muted-foreground sm:block">
              {profile.email}
            </span>
          </div>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5">
          <div data-hero-photo className="relative mx-auto max-w-sm lg:max-w-none">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-primary/25 via-primary/5 to-transparent blur-2xl"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border border-primary/25"
              aria-hidden="true"
            />
            <figure className="relative rounded-[2rem] border border-border bg-card p-2.5 shadow-2xl shadow-black/10">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem]">
                <ImageWithFallback
                  src={profile.photo}
                  alt={`${profile.name}'s profile photo`}
                  fill
                  className="object-cover"
                  priority
                  fallbackText={profile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <figcaption className="flex items-center justify-between px-3 pt-3.5 pb-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {profile.name}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {profile.role}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Bangladesh
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="mt-16 hidden justify-center lg:flex" aria-hidden="true">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}
