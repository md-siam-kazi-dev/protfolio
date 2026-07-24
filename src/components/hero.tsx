"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import ImageWithFallback from "@/components/image-with-fallback";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const socialIcons: Record<string, React.FC<{ className?: string }>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  facebook: FacebookIcon,
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <motion.section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center px-4 pt-20"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.85 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="absolute inset-0  " aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-cener gap-8 md:flex-row md:gap-10 xl:gap-50">
        {/* Photo */}
        <div className="relative order-1 shrink-0 md:order-2">
          <div
            className="relative rounded-xl h-54 w-50 border-4 border-primary/20 bg-card/60 backdrop-blur-md sm:h-62 sm:w-56 md:h-80 md:w-72"
            style={{ transform: 'rotate(15deg)' }}
          >
            <ImageWithFallback
              src={profile.photo}
              alt={`${profile.name}'s profile photo`}
              fill
              className="object-cover rounded-xl h-60"
              priority
              fallbackText={profile.name.split(" ").map((n) => n[0]).join("")}
            />
          </div>

          {profile.heroBadges?.map((badge, idx) => (
            <motion.div
              key={badge.label}
              className="absolute z-10"
              style={{
                top:
                  badge.side === "top"
                    ? "-10%"
                    : badge.side === "bottom"
                      ? "auto"
                      : "50%",
                bottom:
                  badge.side === "bottom" ? "-14%" : undefined,
                left:
                  badge.side === "left"
                    ? "-14%"
                    : badge.side === "right"
                      ? "auto"
                      : "50%",
                right:
                  badge.side === "right" ? "-14%" : undefined,
                translateX:
                  badge.side === "top" || badge.side === "bottom"
                    ? "-50%"
                    : badge.side === "left" || badge.side === "right"
                      ? "0"
                      : "-50%",
                translateY:
                  badge.side === "top" || badge.side === "bottom"
                    ? "0"
                    : "-50%",
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
                y: [0, -6, 0],
              }}
              transition={{
                scale: { duration: 0.6, delay: 0.2 + idx * 0.1, ease: "backOut" },
                opacity: { duration: 0.4, delay: 0.15 + idx * 0.1 },
                y: { duration: 3 + idx * 0.2, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-sm">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Content */}
        <div className="order-2 flex flex-col items-center text-center md:order-1 md:items-start md:text-left">
          <p className="mb-2 text-sm font-medium text-primary">Hi, I'm</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-xl text-muted-foreground sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-4 max-w-lg text-base text-muted-foreground">
            {profile.tagline}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button render={<a href="#contact" />} size="lg">
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Button>
            <Button
              variant="outline"
              size="lg"
              render={
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                />
              }
            >
              <Download className="mr-2 h-4 w-4" />
              Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              render={
                <a
                  href={profile.socials.find((s) => s.icon === "github")?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GithubIcon className="mr-2 h-4 w-4" />
              GitHub
            </Button>
          </div>

          {/* Social links */}
          <div className="mt-6 flex items-center gap-3">
            {profile.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <Button
                  key={social.label}
                  variant="ghost"
                  size="icon"
                  aria-label={social.label}
                  render={
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  {Icon && <Icon className="h-5 w-5" />}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </motion.section>
  );
}