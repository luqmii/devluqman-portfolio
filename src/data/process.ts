import type { ApproachPillar, ProcessStep } from "@/types";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description: "Understand the business and requirements.",
    detail:
      "We clarify your goals, target audience, required features, and key user journeys before writing code.",
  },
  {
    number: "02",
    title: "Planning",
    description: "Plan features, layout and user experience.",
    detail:
      "I map out page structure, responsive breakpoints, data models, and core workflows for a smooth build.",
  },
  {
    number: "03",
    title: "Development",
    description: "Build the responsive website or application.",
    detail:
      "Clean, modular React, Next.js, TypeScript, and backend logic brought together with thoughtful UI craft.",
  },
  {
    number: "04",
    title: "Testing",
    description: "Test functionality, responsiveness and performance.",
    detail:
      "Every form, route, mobile layout, and edge case is checked across screen sizes and build checks.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Deploy and deliver the finished project.",
    detail:
      "Production deployment with SEO metadata, performance verification, and clear handoff documentation.",
  },
];

export const APPROACH_PILLARS: ApproachPillar[] = [
  {
    title: "Clear communication",
    description:
      "Straightforward updates, transparent timelines, and honest expectations at every stage of the project.",
    icon: "message",
  },
  {
    title: "Practical solutions",
    description:
      "Focusing on features that solve real business needs without unnecessary complexity or bloat.",
    icon: "wrench",
  },
  {
    title: "Responsive design",
    description:
      "Layouts designed to feel intentional and effortless on mobile phones, tablets, laptops, and desktops.",
    icon: "monitor",
  },
  {
    title: "Clean code",
    description:
      "Readable, typed TypeScript and modular React components that are easy to maintain and expand later.",
    icon: "code",
  },
  {
    title: "Attention to detail",
    description:
      "Careful spacing, accessible contrast, working states, and smooth interactions that elevate brand trust.",
    icon: "sparkles",
  },
];
