"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Download, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import ThemeToggle from "@/components/theme-toggle";
import { profile } from "@/data/profile";
import { scrollToSection } from "@/components/smooth-scroll-provider";
import { socialIcons } from "@/components/social-icons";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const spySections = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "problem-solving",
  "education",
  "resume",
  "contact",
];

// Map sections without their own nav link to the closest nav entry
const navAlias: Record<string, string> = {
  "problem-solving": "projects",
  education: "experience",
  resume: "contact",
};

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#home"
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        scrollToSection("#home");
      }}
      className="flex items-center gap-2.5"
      aria-label={`${profile.name} — home`}
    >
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
        S
      </span>
      <span className="text-[15px] font-semibold tracking-tight text-foreground">
        siam<span className="text-primary">.</span>kazi
      </span>
    </a>
  );
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    spySections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const activeNav = navAlias[activeSection] ?? activeSection;

  useEffect(() => {
    if (!underlineRef.current || !navListRef.current) return;
    const activeEl = navListRef.current.querySelector(
      `a[href="#${activeNav}"]`
    ) as HTMLAnchorElement | null;
    if (activeEl) {
      gsap.to(underlineRef.current, {
        x: activeEl.offsetLeft + 12,
        width: Math.max(activeEl.offsetWidth - 24, 0),
        opacity: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: true,
      });
    }
  }, [activeNav]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <nav
          aria-label="Primary"
          className={`mt-3 flex items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-all duration-300 sm:mt-4 sm:px-4 ${
            scrolled
              ? "border-border bg-background/80 shadow-lg shadow-black/[0.04] backdrop-blur-xl"
              : "border-transparent bg-background/40 backdrop-blur-md"
          }`}
        >
          <Wordmark />

          {/* Desktop nav */}
          <ul ref={navListRef} className="relative hidden items-center md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  aria-current={
                    activeNav === link.href.slice(1) ? "true" : undefined
                  }
                  className={`block rounded-full px-3 py-2 text-sm font-medium transition-colors hover:text-foreground ${
                    activeNav === link.href.slice(1)
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <span
              ref={underlineRef}
              className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-primary opacity-0"
              style={{ width: 0 }}
              aria-hidden="true"
            />
          </ul>

          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              className="hidden sm:inline-flex"
              render={
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                />
              }
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </Button>
            <ThemeToggle />

            {/* Mobile nav */}
            <div className="md:hidden">
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger
                  render={
                    <Button variant="ghost" size="icon" aria-label="Open menu">
                      <Menu className="h-5 w-5" />
                    </Button>
                  }
                />
                <SheetContent side="right" className="w-[300px] p-0">
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <div className="flex h-full flex-col p-6">
                    <Wordmark onClick={() => setMobileOpen(false)} />
                    <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1">
                      {navLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          onClick={(e) => handleClick(e, link.href)}
                          className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted ${
                            activeNav === link.href.slice(1)
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {link.label}
                        </a>
                      ))}
                    </nav>
                    <div className="mt-auto space-y-5">
                      <Button
                        className="w-full"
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
                      <div className="flex items-center gap-2">
                        {profile.socials.map((social) => {
                          const Icon = socialIcons[social.icon];
                          return (
                            <a
                              key={social.label}
                              href={social.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={social.label}
                              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                            >
                              {Icon && <Icon className="h-4 w-4" />}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
