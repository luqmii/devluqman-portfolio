export type ProjectBadge = "Personal Demo" | "Demo Project";

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface ProjectFlowStep {
  step: string;
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  badgeLabel: ProjectBadge;
  secondaryBadge?: string;
  isLiveDemo: boolean;
  liveUrl?: string;
  summary: string;
  description: string;
  cardNote?: string;
  demoNotice?: string;
  features: string[];
  technologies: string[];
  highlights: ProjectHighlight[];
  problemStatement: string;
  solutionArchitecture: string[];
  userFlow: ProjectFlowStep[];
  image?: string;
  accentHex: string;
  supportsRtl?: boolean;
}

export type SkillIconKey =
  | "html5"
  | "css3"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "nodejs"
  | "apis"
  | "sqlite"
  | "auth"
  | "dashboard"
  | "git"
  | "vercel";

export interface SkillItem {
  name: string;
  category: "Frontend" | "Backend and Tools";
  icon: SkillIconKey;
  note: string;
}

export interface ExperienceCapability {
  title: string;
  description: string;
  icon:
    | "layout"
    | "code"
    | "smartphone"
    | "braces"
    | "plug"
    | "dashboard"
    | "calendar"
    | "database";
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon:
    | "globe"
    | "layers"
    | "calendar"
    | "layout-dashboard"
    | "utensils"
    | "refresh"
    | "languages"
    | "server"
    | "app-window";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface ApproachPillar {
  title: string;
  description: string;
  icon: "message" | "wrench" | "monitor" | "code" | "sparkles";
}

export interface ContactPayload {
  name: string;
  email: string;
  projectType: string;
  message: string;
  website?: string; // honeypot
}

export interface ContactApiResponse {
  ok: boolean;
  code:
    | "SENT"
    | "VALIDATION_ERROR"
    | "EMAIL_NOT_CONFIGURED"
    | "DELIVERY_FAILED"
    | "RATE_LIMITED";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "projectType" | "message", string>>;
  provider?: "resend" | "smtp";
}
