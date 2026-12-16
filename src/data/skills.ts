import type { ExperienceCapability, SkillItem } from "@/types";

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    name: "HTML5",
    category: "Frontend",
    icon: "html5",
    note: "Semantic & accessible markup",
  },
  {
    name: "CSS3",
    category: "Frontend",
    icon: "css3",
    note: "Modern responsive layouts",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: "javascript",
    note: "Interactive client logic",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "typescript",
    note: "Type-safe full-stack code",
  },
  {
    name: "React.js",
    category: "Frontend",
    icon: "react",
    note: "Reusable UI components",
  },
  {
    name: "Next.js",
    category: "Frontend",
    icon: "nextjs",
    note: "App Router & SEO performance",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: "tailwind",
    note: "Custom design systems",
  },
  // Backend and Tools
  {
    name: "Node.js",
    category: "Backend and Tools",
    icon: "nodejs",
    note: "Server-side JS runtime",
  },
  {
    name: "APIs",
    category: "Backend and Tools",
    icon: "apis",
    note: "REST endpoints & integration",
  },
  {
    name: "SQLite",
    category: "Backend and Tools",
    icon: "sqlite",
    note: "Lightweight relational storage",
  },
  {
    name: "Authentication",
    category: "Backend and Tools",
    icon: "auth",
    note: "Protected sessions & routes",
  },
  {
    name: "Admin Dashboards",
    category: "Backend and Tools",
    icon: "dashboard",
    note: "Data tables & job workflows",
  },
  {
    name: "Git and GitHub",
    category: "Backend and Tools",
    icon: "git",
    note: "Version control & collaboration",
  },
  {
    name: "Vercel",
    category: "Backend and Tools",
    icon: "vercel",
    note: "Production web deployment",
  },
];

export const EXPERIENCE_CAPABILITIES: ExperienceCapability[] = [
  {
    title: "Frontend Web Development",
    description:
      "Building clean, structured user interfaces with modern semantic HTML, CSS, and interactive component architecture.",
    icon: "layout",
  },
  {
    title: "React.js and Next.js Development",
    description:
      "Developing fast, SEO-ready web applications using Next.js App Router, server components, and modular React code.",
    icon: "code",
  },
  {
    title: "Responsive Website Design",
    description:
      "Ensuring every layout adapts cleanly across mobile phones, tablets, laptops, and large desktop monitors.",
    icon: "smartphone",
  },
  {
    title: "TypeScript and JavaScript",
    description:
      "Writing predictable, maintainable application logic with strong TypeScript types across UI and backend routes.",
    icon: "braces",
  },
  {
    title: "API Integration",
    description:
      "Connecting frontends with custom REST API routes, form handlers, validation, and external services.",
    icon: "plug",
  },
  {
    title: "Admin Dashboards",
    description:
      "Designing practical operational dashboards to track requests, memberships, orders, and business workflows.",
    icon: "dashboard",
  },
  {
    title: "Booking and Ordering Workflows",
    description:
      "Creating step-by-step reservation flows, restaurant cart experiences, and service inquiry pipelines.",
    icon: "calendar",
  },
  {
    title: "Database Integration",
    description:
      "Structuring relational data with SQLite and backend handlers to persist records reliably.",
    icon: "database",
  },
];
