import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    slug: "airfix",
    title: "AIRFIX",
    subtitle: "Service Management & Job Tracking Platform",
    category: "Full-Stack Web Application",
    badgeLabel: "Personal Demo",
    secondaryBadge: "Live Preview",
    isLiveDemo: true,
    liveUrl: "https://airfix-service.vercel.app/",
    summary:
      "Self-developed personal demo project publicly accessible as a live preview. Showcases service requests, simulated job tracking workflows, and an admin dashboard using sample demo data only — not real customer data or a client production system.",
    description:
      "Service management and job tracking platform featuring a simulated demo workflow with sample data.",
    cardNote:
      "Self-developed personal demo with public live preview. All data shown is sample/demo data, not a real client production system.",
    demoNotice:
      "AIRFIX is a self-developed personal demo project publicly accessible as a live preview. All displayed requests, job tickets, and dashboard records use simulated sample data only — not real customer or business data, and not a deployed production system for a real client.",
    features: ["Service requests", "Job tracking", "Admin dashboard"],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "SQLite",
      "Authentication",
    ],
    highlights: [
      { label: "Project Type", value: "Self-Developed Personal Demo" },
      { label: "Availability", value: "Public Live Preview" },
      { label: "Data Scope", value: "Sample / Demo Data Only" },
    ],
    problemStatement:
      "Repair and field-service businesses often lose track of incoming service requests when managing jobs across scattered chat messages and spreadsheets. AIRFIX was built as a self-developed personal demo project to demonstrate a centralized service intake and simulated job-tracking workflow using sample data.",
    solutionArchitecture: [
      "Simulated service request submission form demonstrating structured category, urgency, and issue intake with sample records.",
      "End-to-end demo job tracking lifecycle moving sample tickets from pending intake through inspection, repair, and completion.",
      "Admin dashboard demo view populated with sample data to filter requests, update ticket states, and inspect queue workload.",
      "Responsive layout engineered so workflows can be previewed cleanly across desktop and mobile viewports.",
    ],
    userFlow: [
      {
        step: "01",
        title: "Submit Sample Request",
        detail:
          "Visitors can preview logging a simulated service request and receiving a demo tracking reference.",
      },
      {
        step: "02",
        title: "Track Demo Job Progress",
        detail:
          "Simulated status milestones illustrate inspection, active repair, and completion stages using sample data.",
      },
      {
        step: "03",
        title: "Preview Admin Dashboard",
        detail:
          "Explore how administrators filter sample tickets, update demo job states, and review queue priorities.",
      },
    ],
    accentHex: "#38BDF8",
  },
  {
    slug: "serva",
    title: "SERVA",
    subtitle: "Restaurant Website & Ordering Workflow Demo",
    category: "Food & Ordering Experience",
    badgeLabel: "Demo Project",
    isLiveDemo: false,
    summary:
      "Restaurant website and ordering workflow demo showcasing a categorized digital menu, interactive cart management, and streamlined order processing.",
    description: "Restaurant website and ordering workflow demo.",
    features: ["Restaurant menu", "Cart", "Order management"],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "APIs"],
    highlights: [
      { label: "Project Type", value: "Demo Project" },
      { label: "Workflow", value: "Menu -> Cart -> Order" },
      { label: "Focus", value: "Hospitality UX" },
    ],
    problemStatement:
      "Restaurants need more than static PDF menus to convert hungry visitors into orders. SERVA demonstrates how an appetizing visual storefront can connect seamlessly with a fast interactive cart and structured kitchen order queue.",
    solutionArchitecture: [
      "Category-filtered digital menu highlighting signature dishes, pricing, and clear dietary/portion details.",
      "Persistent interactive cart drawer supporting quantity adjustments, item notes, and real-time order totals.",
      "Order management workflow demonstrating status progression from newly placed ticket to kitchen preparation and ready status.",
      "Mobile-first thumb-friendly interface tailored for diners browsing and ordering directly from their phones.",
    ],
    userFlow: [
      {
        step: "01",
        title: "Explore Visual Menu",
        detail:
          "Browse dishes organized by course and category with clean pricing and instant item selection.",
      },
      {
        step: "02",
        title: "Customize Cart",
        detail:
          "Add items, update quantities, review transparent subtotal calculations, and prepare checkout details.",
      },
      {
        step: "03",
        title: "Order Management Queue",
        detail:
          "Incoming orders populate a clean management view for kitchen coordination and fulfillment tracking.",
      },
    ],
    image: "/projects/serva-cuisine.jpg",
    accentHex: "#F5B91B",
  },
  {
    slug: "sidr-chalets",
    title: "SIDR CHALETS",
    subtitle: "Arabic RTL & English Booking Website Demo",
    category: "Bilingual Hospitality Booking",
    badgeLabel: "Demo Project",
    isLiveDemo: false,
    summary:
      "Arabic booking website demo designed to present luxury chalet stays with a smooth reservation workflow and full Arabic RTL plus English language support.",
    description: "Arabic booking website demo.",
    features: [
      "Chalet presentation",
      "Booking workflow",
      "Arabic RTL & English support",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Arabic RTL / English",
      "Booking UI",
    ],
    highlights: [
      { label: "Project Type", value: "Demo Project" },
      { label: "Languages", value: "Arabic (RTL) & English" },
      { label: "Focus", value: "Chalet Reservations" },
    ],
    problemStatement:
      "Hospitality brands across MENA and international markets often suffer from broken right-to-left layouts when translating English sites into Arabic. SIDR CHALETS was built as a bilingual demo where both Arabic RTL and English feel native, luxurious, and effortless to book.",
    solutionArchitecture: [
      "Direction-aware RTL/LTR layout architecture ensuring typography, icons, grids, and booking forms mirror naturally.",
      "Visual chalet showcase presenting amenities, guest capacity, gallery highlights, and seasonal stay details.",
      "Guided reservation workflow collecting check-in dates, guest count, and contact details without friction.",
      "Clean bilingual toggle allowing international and Arabic-speaking visitors to switch languages seamlessly.",
    ],
    userFlow: [
      {
        step: "01",
        title: "Choose Language (AR / EN)",
        detail:
          "Switch naturally between full Right-to-Left Arabic typography and Left-to-Right English layouts.",
      },
      {
        step: "02",
        title: "Inspect Chalet Amenities",
        detail:
          "Explore curated chalet features, capacity specs, and evening ambiance highlights.",
      },
      {
        step: "03",
        title: "Submit Stay Booking",
        detail:
          "Select desired dates and guest count through a clear, distraction-free reservation step.",
      },
    ],
    image: "/projects/sidr-chalet.jpg",
    accentHex: "#D97706",
    supportsRtl: true,
  },
  {
    slug: "clearnest",
    title: "CLEARNEST",
    subtitle: "Cleaning Services Website Demo",
    category: "Local Service Lead Generation",
    badgeLabel: "Demo Project",
    isLiveDemo: false,
    summary:
      "Cleaning services website demo crafted to communicate trust, present residential and commercial packages clearly, and capture structured customer inquiries.",
    description: "Cleaning services website demo.",
    features: ["Service presentation", "Customer inquiries", "Package clarity"],
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Forms"],
    highlights: [
      { label: "Project Type", value: "Demo Project" },
      { label: "Goal", value: "Trust & Inquiry Conversion" },
      { label: "Focus", value: "Service Businesses" },
    ],
    problemStatement:
      "Home and commercial service companies rely heavily on immediate trust and clear pricing expectations. ClearNest demonstrates how structured service breakdowns and a frictionless inquiry form turn website visitors into qualified leads.",
    solutionArchitecture: [
      "Crisp service catalog distinguishing deep cleaning, regular home upkeep, and office maintenance scopes.",
      "Transparent scope checklists showing what each cleaning visit covers so customers know what to expect.",
      "Focused customer inquiry workflow capturing property type, preferred schedule, and service notes.",
      "High-contrast accessible interface built for fast mobile browsing and immediate call-to-action clarity.",
    ],
    userFlow: [
      {
        step: "01",
        title: "Compare Service Tiers",
        detail:
          "Review clearly structured residential and commercial cleaning checklists.",
      },
      {
        step: "02",
        title: "Select Property & Frequency",
        detail:
          "Specify one-time deep clean or recurring upkeep requirements in seconds.",
      },
      {
        step: "03",
        title: "Send Service Inquiry",
        detail:
          "Submit structured contact and scheduling preferences directly to the business team.",
      },
    ],
    image: "/projects/clearnest-interior.jpg",
    accentHex: "#10B981",
  },
  {
    slug: "shahzeb-gold-gym",
    title: "SHAHZEB GOLD GYM",
    subtitle: "Gym Management Website Demo",
    category: "Fitness & Member Operations",
    badgeLabel: "Demo Project",
    isLiveDemo: false,
    summary:
      "Gym management website demo combining high-impact membership plans with an operational dashboard and structured member management workflow.",
    description: "Gym management website demo.",
    features: ["Gym plans", "Dashboard", "Management workflow"],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Admin Dashboards",
      "SQLite",
    ],
    highlights: [
      { label: "Project Type", value: "Demo Project" },
      { label: "Modules", value: "Plans & Operations UI" },
      { label: "Focus", value: "Membership Management" },
    ],
    problemStatement:
      "Fitness centers often split their public marketing site from clunky internal spreadsheets for tracking memberships and renewals. Shahzeb Gold Gym brings public membership plans and member management workflows together under one cohesive dark-and-gold experience.",
    solutionArchitecture: [
      "Conversion-oriented membership plan showcase presenting monthly, quarterly, and personal training tiers.",
      "Operational gym dashboard tracking active member records, plan renewals, and attendance/status indicators.",
      "Structured management workflow designed to add members, assign tiers, and monitor upcoming expirations.",
      "Bold black-and-gold aesthetic paired with responsive dashboard tables and cards for desktop and tablet desk use.",
    ],
    userFlow: [
      {
        step: "01",
        title: "Review Gym Plans",
        detail:
          "Visitors compare membership packages, training options, and facility perks clearly.",
      },
      {
        step: "02",
        title: "Member Registration Flow",
        detail:
          "Prospective members select a tier and submit onboarding details cleanly.",
      },
      {
        step: "03",
        title: "Gym Management Dashboard",
        detail:
          "Staff review active plans, renewal dates, and member statuses inside a structured admin panel.",
      },
    ],
    image: "/projects/shahzeb-gym.jpg",
    accentHex: "#F5B91B",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
