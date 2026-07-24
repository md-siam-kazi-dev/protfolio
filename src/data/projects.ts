export interface Project {
  slug: string;
  name: string;
  image: string;
  shortDescription: string;
  description: string;
  stack: string[];
  challenges: string;
  improvements: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

// TODO: Replace placeholder entries with real projects.
// Update `image` paths to real screenshots in /public/images/projects/
export const projects: Project[] = [
  {
    slug: "portfolio-v1",
    name: "Developer Portfolio",
    image: "/images/projects/portfolio.jpg",
    shortDescription: "A personal portfolio site built with Next.js and shadcn/ui.",
    description:
      "A modern, responsive developer portfolio showcasing skills, experience, and projects. Built with Next.js 15 App Router, TypeScript, Tailwind CSS, and shadcn/ui components. Features include a code-editor-styled experience section, dark/light theme toggle, contact form, and GSAP-powered scroll animations.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "GSAP"],
    challenges:
      "Structuring the data layer so that all personal content lives in typed data files rather than hardcoded JSX was the first challenge. Ensuring the code-editor experience tab component renders correctly with smooth cross-fade transitions between job entries required careful GSAP ScrollTrigger setup. Making the site fully responsive across 375px to 1440px while keeping the experience tab readable on small screens also required multiple layout passes.",
    improvements:
      "Adding a CMS or static site generator integration so the owner can update content without touching code. Adding a blog section with markdown support. Implementing server-side rendering for the project detail pages to improve SEO. Adding more interactive problem-solving visualizations and integrating real-time competitive programming stats APIs.",
    liveUrl: "https://mdsiamkazi.vercel.app/",
    githubUrl: "https://github.com/md-siam-kazi-dev/protfolio",
    featured: true,
  },
  {
    slug: "project-2",
    name: "Ticket Booking Platform",
    image: "/images/projects/ecommerce.jpg",
    shortDescription: "A full-stack Ticket Booking application with payment integration.",
    description:
      "A full-stack ticket booking platform where users can browse events, select seats, and complete purchases securely. Built with React, Node.js, and MongoDB, it features user authentication, a persistent booking cart, Stripe payment integration, and an admin dashboard for managing events and orders.",
    stack: ["React", "Node.js", "NextJS", "Express", "MongoDB", "Stripe"],
    challenges:
      "Implementing real-time seat selection without conflicts when multiple users book simultaneously required careful state management and optimistic UI updates. Integrating Stripe payment flow with proper webhook handling for order confirmation was complex, especially ensuring idempotency and handling partial failures. Designing the admin dashboard to be both powerful and simple enough for non-technical event organizers was a UX challenge.",
    improvements:
      "Adding email notifications for booking confirmations and cancellations. Implementing a waitlist feature for sold-out events. Adding analytics dashboard for event organizers with sales trends and attendee demographics. Supporting coupon codes and promotional discounts. Adding multi-currency support for international events.",
    liveUrl: "https://ticketbookplatform.vercel.app/",
    githubUrl: "https://github.com/md-siam-kazi-dev/ticketbookplatform",
  },
  {
    slug: "project-3",
    name: "Pet Adoption Platform",
    image: "/images/projects/pet.jpg",
    shortDescription: "A platform to browse, adopt, and rehome pets.",
    description:
      "A pet adoption platform that connects shelters with potential adopters. Users can browse available pets, view detailed profiles, and submit adoption applications. Built with Next.js and MongoDB, it includes pet search and filtering, an application workflow, and an admin panel for managing listings.",
    stack: ["Next.js", "MongoDB"],
    challenges:
      "Building an efficient search and filtering system that handles multiple criteria (species, breed, age, location) with fast query performance on MongoDB was challenging. Designing the application workflow to be intuitive while collecting enough information from adopters required multiple iterations. Ensuring the admin panel could handle concurrent shelter users uploading photos and updating listings without conflicts was another difficulty.",
    improvements:
      "Adding a chat system for direct communication between adopters and shelters. Implementing AI-powered pet matching based on adopter preferences and lifestyle. Adding a foster program module. Supporting multi-language content for broader reach. Integrating with veterinary records for health history tracking.",
    liveUrl: "https://assignment-9-bvgd.vercel.app/",
    githubUrl: "https://github.com/md-siam-kazi-dev/PawNest",
  },
//   {
//     slug: "project-4",
//     name: "Weather Dashboard",
//     image: "/images/projects/weather.jpg",
//     shortDescription: "Real-time weather dashboard with location-based forecasts.",
//     description:
//       "A weather dashboard that displays current conditions, hourly and weekly forecasts using OpenWeatherMap API. Features include location search, saved locations, and beautiful data visualizations.",
//     stack: ["React", "TypeScript", "Chart.js", "Tailwind CSS"],
//     liveUrl: "https://weather.example.com",
//     githubUrl: "https://github.com/md-siam-kazi-dev/weather-dashboard",
//   },
];