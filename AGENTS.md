# PRD — Developer Portfolio Website

**Doc type:** Product Requirements Document for agentic coding (e.g. Claude Code)
**Author:** Product owner (you)
**Status:** Draft v1.0
**Target agent behavior:** Read this file top to bottom before writing any code. Build in the phase order given in Section 10. Ask no clarifying questions for anything already decided below — only for genuinely missing personal content (photo, resume PDF, real project links). Use placeholder/lorem-adjacent content clearly marked `TODO:` where personal info is unknown, so the site still builds and runs.

---

## 1. Summary

A single-developer portfolio site that showcases identity, skills, education, experience, and project work (including problem-solving / competitive-programming profiles). It must be fast, accessible, SEO-friendly, fully responsive, and visually polished with restrained, purposeful motion — not a flashy animation demo.

**Design reference:** [ryanjacobson.dev](https://www.ryanjacobson.dev/). Borrow its *structural* ideas, not its literal content:
- Sticky minimal navbar with section anchors (Home / About / Experience / Projects / Resume / Contact), smooth-scrolled.
- Hero section: short greeting line → large name → one-line role/tagline → two CTAs (`Contact Me`, `GitHub`).
- Experience presented as a **code-editor-styled card**: a tab strip (`job-1.js`, `job-2.js`...) on the left/top, and a syntax-highlighted-looking snippet on the right showing `{ title, company, from, to }` for the selected job. This is a signature, memorable motif — recreate it as a component, not literally copy it.
- Projects as a clean card grid with image, name, short blurb, and a details link.
- A dedicated Resume section with a visible "download/view" CTA, not just a link buried in the hero.
- Minimalist footer: name, "Designed & built by [You]", GitHub icon link.
- Do not copy any text, images, or code verbatim from the reference site — it's a layout/interaction reference only.

---

## 2. Goals & Non-Goals

**Goals**
- Recruiter/visitor can understand who you are, what you do, and see proof of skill in under 30 seconds on the hero.
- All 12 client-provided task requirements (Section 4) are satisfied.
- Good Lighthouse scores (Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90 on desktop).
- Codebase is clean enough that a beginner (the site owner) can later edit content without touching component logic — **all personal content lives in typed data files, not hardcoded in JSX.**

**Non-Goals**
- No CMS/admin panel/database in v1 (content is local JSON/TS data files). A "swap to CMS later" note is included but not built now.
- No blog in v1 (structure should not block adding one later).
- No auth, no backend API beyond a simple contact form handler and resume file serving.

---

## 3. Tech Stack (decided — do not substitute)

| Concern | Choice |
|---|---|
| Framework | **Next.js 14+ (App Router)**, TypeScript |
| UI components | **shadcn/ui** (Radix + Tailwind under the hood) |
| Styling | Tailwind CSS |
| Animation | **GSAP** (+ `ScrollTrigger` plugin) for scroll reveals, hero entrance, nav underline, project card hovers, experience tab switch |
| Theme | **next-themes** for light/dark mode, class-based Tailwind dark mode, toggle in navbar |
| Icons | `lucide-react` (already a shadcn dependency) |
| Forms | `react-hook-form` + `zod` for the contact form |
| Fonts | `next/font` — one clean sans (e.g. Inter or Geist) for body, optional monospace (e.g. JetBrains Mono / Geist Mono) for the code-styled experience widget and small tag/label text |
| Deployment target | Vercel (mention in README, not required to configure now) |
| Package manager | pnpm (fallback: npm if pnpm unavailable) |

**Do not introduce:** Redux/Zustand (unneeded for this scope), CSS-in-JS libraries, a second animation library (Framer Motion) alongside GSAP — pick one, use GSAP everywhere for consistency as specified by the client.

---

## 4. Functional Requirements (source of truth — from client brief)

Each item below is a hard requirement. Mark each complete in the agent's own task tracking before considering the build done.

1. **Navbar** — fully responsive; links to every section; mobile = slide-in/sheet menu (shadcn `Sheet`); active-section highlight on scroll; includes theme toggle.
2. **Designation & Introduction** — hero shows name, rotating/static role title (e.g. "Full Stack Developer"), and a professional photo (use `/public/images/profile.jpg` placeholder if not supplied).
3. **Resume button** — prominent button in hero **and** in a dedicated Resume section; opens `/resume.pdf` in a new tab and triggers download; if file doesn't exist yet, button still renders and links to a placeholder path with a code comment marking where to drop the real PDF.
4. **Social links** — icon buttons (GitHub, LinkedIn, Twitter/X, Facebook — configurable list) in navbar or hero, and repeated in footer.
5. **About Me** — a real, personality-driven section: programming journey, what kind of work you enjoy, hobbies/interests outside code. Written in first person. Longer-form text, paired with a supporting visual (photo, illustration, or stat row).
6. **Skills** — visually graphical (icon grid, progress bars, or animated badge cloud — pick icon grid + category tabs for cleanliness), grouped by category: Frontend / Backend / Database / Tools & DevOps / Other.
7. **Education** — structured list/timeline: institution, degree, field, duration, notable achievement (only above-HSC entries).
8. **Experience** — the code-editor-tab component described in Section 1, data-driven from an array; empty-state message if no professional experience yet ("Open to my first opportunity — see Projects for hands-on work").
9. **Projects** — minimum 3 project cards; each has name, image, "View More" button routing to `/projects/[slug]`. Detail page includes: tech stack, description, live link, GitHub (client repo only), challenges faced, future improvements. Also needs a **Problem Solving / Competitive Programming showcase** (client platforms like LeetCode/Codeforces/HackerRank) — stat cards (solved count, rank, rating) + profile links, placed either as its own section or a tab within Projects.
10. **Contact** — email, phone, optional WhatsApp, plus a working contact form (client-side validated; server action or API route that emails you or logs to console with a `TODO: connect email provider` comment).
11. **Footer** — name, short tagline, social icons, copyright year (dynamic via `new Date().getFullYear()`), "back to top" control.
12. **Responsiveness & polish** — mobile-first Tailwind breakpoints, tested layout at 375 / 768 / 1024 / 1440px; consistent spacing scale; one deliberate accent color plus neutral grays in both themes.

---

## 5. Information Architecture / Sections (single-page scroll, App Router)

```
/                        → Home (all sections below, in order)
  #home        Hero
  #about       About Me
  #skills      Skills
  #education   Education
  #experience  Experience
  #projects    Projects grid (+ Problem Solving showcase)
  #resume      Resume
  #contact     Contact
/projects/[slug]         → Project detail page
/resume.pdf              → Static asset (public/)
```

Keep it a true one-pager with anchor nav (matches the reference site and is best for a portfolio's SEO + shareability), with `/projects/[slug]` as the only additional route.

---

## 6. Data Model (content lives here, not in components)

Create `/data/*.ts` files, each exporting a typed const. Example shapes the agent should implement:

```ts
// data/profile.ts
export const profile = {
  name: "TODO: Your Name",
  role: "Full Stack Developer",
  tagline: "I build fast, accessible web experiences.",
  photo: "/images/profile.jpg",
  location: "Dhaka, Bangladesh",
  email: "TODO@example.com",
  phone: "TODO",
  whatsapp: "TODO", // optional
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", url: "https://github.com/TODO", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/TODO", icon: "linkedin" },
    { label: "Twitter", url: "https://x.com/TODO", icon: "twitter" },
  ],
  about: {
    journey: "TODO: 2-4 paragraphs on how you got into programming.",
    enjoys: "TODO: what kind of work/problems you like solving.",
    hobbies: ["TODO hobby 1", "TODO hobby 2"],
  },
};

// data/skills.ts
export type SkillCategory = "Frontend" | "Backend" | "Database" | "Tools" | "Other";
export const skills: { category: SkillCategory; items: { name: string; icon: string; level?: number }[] }[] = [ ... ];

// data/education.ts
export const education = [
  { institution: "TODO", degree: "TODO", field: "TODO", duration: "TODO", note: "TODO" },
];

// data/experience.ts
export const experience = [
  { id: "job-1", title: "TODO", company: "TODO", from: "TODO", to: null as string | null, summary: "TODO", stack: ["TODO"] },
];

// data/projects.ts
export type Project = {
  slug: string;
  name: string;
  image: string;
  shortDescription: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string; // client repo only, per requirement
  challenges: string;
  improvements: string;
  featured?: boolean;
};
export const projects: Project[] = [ /* at least 3 real or placeholder entries */ ];

// data/problem-solving.ts
export const problemSolvingProfiles = [
  { platform: "LeetCode", url: "TODO", solved: 0, rank: "TODO" },
  { platform: "Codeforces", url: "TODO", rating: 0, rank: "TODO" },
];
```

This lets the non-technical-yet owner edit their info later by editing plain objects, never JSX.

---

## 7. Component Inventory (shadcn-based)

- `Navbar` — uses shadcn `NavigationMenu` or custom nav + `Sheet` (mobile) + `Button` (theme toggle, icon-only)
- `ThemeToggle` — `next-themes` `useTheme`, animated icon swap (sun/moon) with GSAP
- `Hero`
- `AboutSection`
- `SkillsGrid` — `Tabs` for category filter + `Card` per skill or `Badge` cloud
- `EducationTimeline`
- `ExperienceEditor` — the signature tabbed "code snippet" component; `Tabs` (vertical) driving a `Card` that renders a mock code block
- `ProjectCard`, `ProjectsGrid`, `ProjectDetail` (dynamic route page)
- `ProblemSolvingStats` — `Card` grid with numbers/badges
- `ResumeSection` — `Card` + `Button` (download icon)
- `ContactForm` — shadcn `Form` + `Input` + `Textarea` + `Button`, `react-hook-form` + `zod`
- `Footer`
- `SectionHeading` — shared small/large title + eyebrow text pattern reused by every section for visual consistency
- `ScrollToTop`

All components accept data via props from the `/data` files — no fetches needed for v1.

---

## 8. Design System Direction

- **Palette:** one accent (pick a confident color — e.g. an electric indigo, emerald, or amber — not default Tailwind blue) + neutral zinc/slate scale for both themes. Define in `globals.css` as CSS variables consumed by shadcn's theme tokens (`--primary`, `--background`, etc.) so `next-themes` swapping is automatic.
- **Typography:** clear hierarchy — hero name largest (`text-5xl`–`7xl` responsive), section titles `text-3xl`–`4xl`, body `text-base`–`lg`, generous line-height for About text.
- **Spacing:** consistent vertical rhythm between sections (`py-24`/`py-32` desktop, `py-16` mobile).
- **Motion principles (GSAP):**
  - Hero: staggered fade/slide-up entrance on load (name, tagline, CTAs, photo).
  - Section reveals: fade + slight translateY on scroll via `ScrollTrigger`, once per section, not on every re-scroll.
  - Navbar: active-link underline animates position (GSAP or CSS, agent's choice, but smooth).
  - Experience tabs: content cross-fades / slides when switching jobs.
  - Project cards: subtle scale/shadow lift on hover; image parallax optional, keep tasteful.
  - Respect `prefers-reduced-motion` — GSAP entrances should be skipped or shortened for users who set that.
- **Imagery:** use `next/image` everywhere for optimization; placeholder images from `/public/images/projects/*` with clear TODO comments if the owner hasn't supplied real screenshots yet.

---

## 9. SEO & Performance Requirements

- Use Next.js App Router `metadata` export (title, description, OpenGraph, Twitter card) at root layout and per-project-page.
- `sitemap.ts` and `robots.ts` in App Router.
- Semantic HTML: one `<h1>` (hero name), proper heading order per section, `<nav>`, `<main>`, `<footer>` landmarks.
- All images have descriptive `alt` text (pull from data, e.g. `${project.name} preview screenshot`).
- Lazy-load below-the-fold images automatically via `next/image`.
- `next/font` to avoid layout shift and self-host fonts.
- Structured data: add `Person` and (optionally) `CreativeWork`/`SoftwareSourceCode` JSON-LD for projects.

---

## 10. Build Phases (do in this order)

1. **Scaffold** — `create-next-app` (TS, App Router, Tailwind, ESLint), init shadcn, install GSAP, `next-themes`, `lucide-react`, `react-hook-form`, `zod`.
2. **Theme & layout shell** — root layout, fonts, CSS variables for light/dark, `ThemeProvider`, `Navbar` + `Footer` skeletons, `ThemeToggle`.
3. **Data layer** — create all `/data/*.ts` files with the shapes from Section 6, filled with realistic placeholder content so the UI never looks empty.
4. **Static sections** — Hero, About, Skills, Education (no animation yet, just correct markup/responsiveness).
5. **Experience component** — build the code-editor-tab widget.
6. **Projects** — grid + `[slug]` detail page + Problem Solving stats block.
7. **Resume + Contact + Footer** — wire the download button, build validated contact form (server action logging submission + `TODO` for real email integration).
8. **GSAP pass** — add all motion from Section 8 once static layout is correct and responsive.
9. **SEO pass** — metadata, sitemap, robots, alt text, JSON-LD.
10. **QA pass** — responsive check at the 4 breakpoints, dark/light check every section, Lighthouse run, fix issues.
11. **README** — document how to edit `/data` files, how to add a project, how to swap the resume PDF, how to deploy to Vercel.

---

## 11. Open Questions for the Owner (fill in before/while building)

- Confirm accent color preference (or let agent propose 2–3 options).
- Provide real name, role title, and short bio, or approve placeholder copy to replace later.
- Provide professional photo, or proceed with a placeholder avatar.
- Provide at least 3 real projects (name, images, links, tech) or approve placeholder projects to be swapped later.
- Which problem-solving platforms to feature (LeetCode / Codeforces / HackerRank / other) and handles.
- Resume PDF file, when ready.
- Preferred contact form destination (email address / service — e.g. Resend, Formspree, or simple `mailto` fallback).

---

## 12. Acceptance Criteria

- `pnpm build` succeeds with no type errors.
- All 12 client requirements in Section 4 are visibly implemented and demoable.
- Site is navigable and legible with JavaScript-driven animation disabled (progressive enhancement — GSAP is decoration, not a requirement for content visibility).
- Light and dark themes both look intentionally designed, not just inverted.
- No console errors/warnings in dev or build.
- Passes a manual pass at 375px, 768px, 1024px, 1440px widths with no overflow or overlap.