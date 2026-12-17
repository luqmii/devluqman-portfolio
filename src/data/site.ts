function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return `https://${vercelProd.replace(/\/$/, "")}`;

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return `https://${vercelUrl.replace(/\/$/, "")}`;

  return "https://devluqman-portfolio.vercel.app";
}

export const SITE_CONFIG = {
  brand: "DevLuqman",
  developerName: "Muhammad Luqman",
  role: "Full-Stack Web Developer",
  location: "Pakistan",
  siteUrl: resolveSiteUrl(),
  title: "DevLuqman | Muhammad Luqman — Full-Stack Web Developer",
  description:
    "Full-Stack Web Developer from Pakistan with 1+ year of hands-on experience building modern responsive websites, custom web applications, booking workflows, and admin dashboards.",
  availabilityStatus: "Available for Freelance Work",
  experienceBadge: "1+ Year Experience",
  experienceHighlight: "1+ Year of Web Development Experience",
  contact: {
    email: "dolphinkhan698@gmail.com",
    mailto: "mailto:dolphinkhan698@gmail.com",
    whatsappDisplay: "+92 327 0854650",
    whatsappUrl: "https://wa.me/923270854650",
    tiktokHandle: "@devluqman6",
    tiktokUrl: "https://www.tiktok.com/@devluqman6",
  },
  navLinks: [
    { label: "Home", href: "/#home" },
    { label: "Projects", href: "/#projects" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
  about: {
    heading: "A Developer Focused on Building Useful Digital Products.",
    paragraphs: [
      "I'm Muhammad Luqman, a web developer from Pakistan with 1+ year of hands-on development experience. I enjoy building modern websites and practical web applications that solve real business problems.",
    ],
    highlights: [
      "1+ Year Hands-on Experience",
      "Personal Projects and Practical Development",
      "Open to International Freelance Projects",
    ],
  },
  projectTypes: [
    "Business Website Development",
    "Custom Web Application",
    "Web Platform & Backend System",
    "SaaS & Web-Based Application",
    "Booking System",
    "Admin Dashboard",
    "Restaurant Website & Ordering System",
    "Responsive Website Redesign",
    "Arabic RTL & English Website",
    "Other Web Project",
  ],
} as const;
