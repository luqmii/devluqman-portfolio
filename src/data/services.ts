import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "business-websites",
    title: "Business Website Development",
    description:
      "Modern, credible business websites structured to communicate your value clearly and turn visitors into inquiries.",
    deliverables: ["Custom responsive UI", "Fast loading", "SEO structure"],
    icon: "globe",
  },
  {
    id: "custom-web-apps",
    title: "Custom Web Applications",
    description:
      "Tailored Next.js and TypeScript applications built around your exact business workflow instead of rigid templates.",
    deliverables: ["Full-stack Next.js", "API routes", "Clean architecture"],
    icon: "layers",
  },
  {
    id: "booking-systems",
    title: "Booking Systems",
    description:
      "Clear reservation and appointment workflows that let customers select dates, services, or stays without friction.",
    deliverables: ["Guided booking flow", "Inquiry capture", "Mobile-ready UX"],
    icon: "calendar",
  },
  {
    id: "admin-dashboards",
    title: "Admin Dashboards",
    description:
      "Practical back-office interfaces to manage service jobs, memberships, requests, and daily operational data in one view.",
    deliverables: ["Status tracking", "Clean data tables", "Protected access"],
    icon: "layout-dashboard",
  },
  {
    id: "restaurant-ordering",
    title: "Restaurant Websites and Ordering Systems",
    description:
      "Appetizing digital menus paired with interactive carts and streamlined order management for hospitality brands.",
    deliverables: ["Interactive menu", "Cart management", "Order workflow"],
    icon: "utensils",
  },
  {
    id: "responsive-redesign",
    title: "Responsive Website Redesign",
    description:
      "Upgrading outdated or non-mobile websites into fast, accessible, modern experiences across phones, tablets, and desktops.",
    deliverables: ["Mobile-first polish", "Modern UI refresh", "Speed cleanup"],
    icon: "refresh",
  },
  {
    id: "arabic-rtl-english",
    title: "Arabic RTL and English Websites",
    description:
      "Bilingual websites built with proper Right-to-Left Arabic typography and Left-to-Right English layouts side by side.",
    deliverables: ["True RTL layout", "Language switcher", "Clean typography"],
    icon: "languages",
  },
];
