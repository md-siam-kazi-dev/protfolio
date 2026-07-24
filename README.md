# Developer Portfolio

A modern, responsive developer portfolio built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, and GSAP.

## Tech Stack

- **Framework:** Next.js 16 (App Router), TypeScript
- **UI Components:** shadcn/ui (Radix + Tailwind)
- **Styling:** Tailwind CSS v4
- **Animation:** GSAP + ScrollTrigger
- **Theme:** next-themes (light/dark)
- **Icons:** lucide-react + custom SVG icons
- **Fonts:** Geist (via next/font)

## Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Build for production
bun run build

# Start production server
bun start
```

## Project Structure

```
src/
├── app/
│   ├── actions.ts           # Server actions (contact form)
│   ├── layout.tsx           # Root layout with navbar & footer
│   ├── page.tsx             # Home page (all sections)
│   ├── globals.css          # Global styles & theme variables
│   ├── sitemap.ts           # Auto-generated sitemap
│   ├── robots.ts            # Robots.txt config
│   └── projects/[slug]/     # Project detail pages
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── theme-provider.tsx   # next-themes provider
│   ├── theme-toggle.tsx     # Dark/light toggle
│   ├── navbar.tsx           # Sticky navigation
│   ├── hero.tsx             # Hero section
│   ├── about-section.tsx    # About me
│   ├── skills-section.tsx   # Skills grid with category tabs
│   ├── education-timeline.tsx
│   ├── experience-editor.tsx # Code-editor-styled experience widget
│   ├── project-card.tsx     # Project card component
│   ├── projects-section.tsx # Projects grid
│   ├── problem-solving-stats.tsx # CP profiles
│   ├── resume-section.tsx   # Resume download
│   ├── contact-form.tsx     # Contact form
│   ├── footer.tsx           # Site footer
│   ├── section-heading.tsx  # Reusable section heading
│   └── image-with-fallback.tsx # Image with fallback handling
├── data/
│   ├── profile.ts           # Personal info & social links
│   ├── skills.ts            # Skills by category
│   ├── education.ts         # Education entries
│   ├── experience.ts        # Work experience entries
│   ├── projects.ts          # Project entries
│   └── problem-solving.ts   # CP platform profiles
└── lib/
    └── utils.ts             # Utility functions
```

## Editing Content

All personal content lives in `src/data/*.ts` files. Edit these to update your portfolio without touching component code.

### To add a new project:

1. Add an entry to `src/data/projects.ts` following the `Project` interface.
2. Add a screenshot to `public/images/projects/`.
3. The project card and detail page will automatically render.

### To update your resume:

1. Place your PDF at `public/resume.pdf`.
2. Or update `resumeUrl` in `src/data/profile.ts`.

### To add social links:

Edit the `socials` array in `src/data/profile.ts`.

## Features

- ✅ Fully responsive (375px → 1440px+)
- ✅ Dark/light theme toggle
- ✅ Sticky navbar with active section tracking
- ✅ Mobile slide-in navigation (shadcn Sheet)
- ✅ Code-editor-styled experience widget
- ✅ Project detail pages with live demo & source links
- ✅ Competitive programming profile showcase
- ✅ Contact form with server action
- ✅ SEO metadata, sitemap, robots.txt
- ✅ GSAP scroll animations (configurable via data attributes)
- ✅ `prefers-reduced-motion` respected

## Deployment

Deploy to Vercel:

```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## TODO

- [ ] Replace placeholder project images in `/public/images/projects/`
- [ ] Add real profile photo at `/public/images/profile.jpg`
- [ ] Add resume PDF at `/public/resume.pdf`
- [ ] Connect email provider for contact form (Resend, SendGrid, etc.)
- [ ] Update social links in `src/data/profile.ts`
- [ ] Add real work experience entries in `src/data/experience.ts`
- [ ] Update education entries in `src/data/education.ts`
- [ ] Update competitive programming profiles in `src/data/problem-solving.ts`
- [ ] Replace domain in `sitemap.ts` and `robots.ts`