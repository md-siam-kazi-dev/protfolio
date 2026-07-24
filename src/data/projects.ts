export interface Project {
  slug: string;
  name: string;
  image: string;
  shortDescription: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  challenges: string;
  improvements: string;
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
    liveUrl: "https://portfolio.example.com",
    githubUrl: "https://github.com/md-siam-kazi-dev/protfolio",
    challenges:
      "Designing a unique code-editor-styled experience component that's both visually appealing and functional across screen sizes. Implementing smooth GSAP animations while respecting prefers-reduced-motion.",
    improvements:
      "Add a blog section, integrate a headless CMS for easier content management, and add internationalization support.",
    featured: true,
  },
  {
    slug: "project-2",
    name: "Ticket Booking Platform",
    image: "/images/projects/ecommerce.jpg",
    shortDescription: "A full-stack Ticket Booking application with payment integration.",
    description:
      "A complete e-commerce solution featuring product management, shopping cart, user authentication, order processing, and payment gateway integration. Built with React, Node.js, and PostgreSQL.",
    stack: ["React", "Node.js","NextJS", "Express", "MongoDB", "Stripe"],
    liveUrl: "https://ticketbookplatform.vercel.app/",
    githubUrl: "https://github.com/md-siam-kazi-dev/ticketbookplatform",
    challenges:
      "Implementing a robust cart system that persists across sessions and handling concurrent inventory updates without race conditions.",
    improvements:
      "Add real-time inventory tracking with Zustand and implement a recommendation engine based on user behavior.",
  },
  {
    slug: "project-3",
    name: "Task Management App",
    image: "/images/projects/taskapp.jpg",
    shortDescription: "Collaborative task management with real-time updates.",
    description:
      "A Kanban-style task management application with drag-and-drop, real-time collaboration, team workspaces, and deadline tracking. Features include role-based access control and activity logging.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"],
    liveUrl: "https://tasks.example.com",
    githubUrl: "https://github.com/md-siam-kazi-dev/task-manager",
    challenges:
      "Implementing real-time synchronization across multiple users without conflicts, and designing an intuitive drag-and-drop interface.",
    improvements:
      "Add a mobile app using React Native, implement AI-powered task suggestions, and integrate with popular calendars.",
  },
  {
    slug: "project-4",
    name: "Weather Dashboard",
    image: "/images/projects/weather.jpg",
    shortDescription: "Real-time weather dashboard with location-based forecasts.",
    description:
      "A weather dashboard that displays current conditions, hourly and weekly forecasts using OpenWeatherMap API. Features include location search, saved locations, and beautiful data visualizations.",
    stack: ["React", "TypeScript", "Chart.js", "Tailwind CSS"],
    liveUrl: "https://weather.example.com",
    githubUrl: "https://github.com/md-siam-kazi-dev/weather-dashboard",
    challenges:
      "Handling API rate limits gracefully and providing a seamless experience when switching between saved locations.",
    improvements:
      "Add weather alerts/notifications, air quality index, and historical weather data comparison.",
  },
];