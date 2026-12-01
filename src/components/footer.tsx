"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { socialIcons } from "@/components/social-icons";
import { getLenis } from "@/components/smooth-scroll-provider";

export default function Footer() {
  const year = new Date().getFullYear();

  const backToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a href="#home" className="flex items-center gap-2.5" aria-label={`${profile.name} — back to top`}>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                S
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-foreground">
                siam<span className="text-primary">.</span>kazi
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                </a>
              );
            })}
            <button
              type="button"
              onClick={backToTop}
              aria-label="Back to top"
              className="ml-1 grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {profile.name}. All rights reserved.
          </p>
          <p>
            Designed &amp; built by{" "}
            <span className="font-medium text-foreground">{profile.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
