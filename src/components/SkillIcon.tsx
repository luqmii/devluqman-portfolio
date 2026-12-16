import React from "react";
import {
  Database,
  GitBranch,
  LayoutDashboard,
  Lock,
  Webhook,
} from "lucide-react";
import type { SkillIconKey } from "@/types";

export function SkillIcon({
  iconKey,
  className = "h-7 w-7",
}: {
  iconKey: SkillIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "html5":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M5 3l2 22.5L16 28l9-2.5L27 3H5z" />
          <path fill="#EF652A" d="M16 5v20.9l7.3-2L25 5H16z" />
          <path
            fill="#FFF"
            d="M16 12.2h-4.6l-.3-3.2H16V6H8.3l.9 9.2H16v-3zm0 7.6l-3.9-1-.2-2.6H9l.4 5 6.6 1.8v-3.2z"
          />
          <path
            fill="#EBEBEB"
            d="M16 12.2v3h3.8l-.4 3.6-3.4 1v3.2l6.2-1.7.8-9.1H16zm0-6.2v3h7.3l.3-3H16z"
          />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M5 3l2 22.5L16 28l9-2.5L27 3H5z" />
          <path fill="#33A9DC" d="M16 5v20.9l7.3-2L25 5H16z" />
          <path
            fill="#FFF"
            d="M16 12.3h-4.5l-.3-3H16V6.3H8.4l.8 9H16v-3zm0 7.5l-3.9-1-.2-2.5H9l.4 4.8 6.6 1.8v-3.1z"
          />
          <path
            fill="#EBEBEB"
            d="M16 12.3v3h3.7l-.4 3.5-3.3 1v3.1l6.1-1.7.9-8.9H16zm0-6v3h7.3l.3-3H16z"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#F7DF1E" />
          <path
            fill="#11151B"
            d="M18.2 22.4c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 1.9l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.5l2-1.3zm-8.5.2c.4.7.8 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6V14h2.5v8.4c0 2.5-1.5 3.7-3.7 3.7-2 0-3.1-1-3.7-2.2l2-1.3z"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="26" height="26" x="3" y="3" rx="4" fill="#3178C6" />
          <path
            fill="#FFF"
            d="M18.4 23.6v-2.4c.7.4 1.6.7 2.5.7.9 0 1.4-.4 1.4-1 0-.6-.5-.9-1.6-1.3-1.7-.7-2.5-1.5-2.5-3 0-1.7 1.3-2.9 3.4-2.9 1 0 1.9.2 2.5.5v2.2c-.6-.3-1.4-.6-2.2-.6-.9 0-1.3.4-1.3.9 0 .6.4.9 1.6 1.3 1.7.7 2.5 1.5 2.5 3 0 1.8-1.3 3-3.6 3-1.1 0-2-.2-2.7-.4zM13 16.1H9.8v-2.1h9v2.1h-3.3v7.9H13v-7.9z"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.7">
            <ellipse cx="16" cy="16" rx="11.5" ry="4.5" />
            <ellipse
              cx="16"
              cy="16"
              rx="11.5"
              ry="4.5"
              transform="rotate(60 16 16)"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="11.5"
              ry="4.5"
              transform="rotate(120 16 16)"
            />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="13"
            fill="#0F1319"
            stroke="#F8FAFC"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <path
            fill="#F8FAFC"
            d="M12.2 21.5V10.5h2l6.9 9.5v-9.5h1.8v11h-1.9l-7-9.6v9.6h-1.8z"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M16 8.5c-3.5 0-5.7 1.8-6.6 5.3 1.3-1.8 2.9-2.4 4.6-2 1 .3 1.7 1 2.5 1.8 1.3 1.3 2.7 2.8 5.9 2.8 3.5 0 5.7-1.8 6.6-5.3-1.3 1.8-2.9 2.4-4.6 2-1-.3-1.7-1-2.5-1.8-1.3-1.3-2.7-2.8-5.9-2.8zm-6.4 7.8c-3.5 0-5.7 1.8-6.6 5.3 1.3-1.8 2.9-2.4 4.6-2 1 .3 1.7 1 2.5 1.8 1.3 1.3 2.7 2.8 5.9 2.8 3.5 0 5.7-1.8 6.6-5.3-1.3 1.8-2.9 2.4-4.6 2-1-.3-1.7-1-2.5-1.8-1.3-1.3-2.7-2.8-5.9-2.8z"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fill="#539E43"
            d="M16 3L5 9.3v13.4L16 29l11-6.3V9.3L16 3z"
          />
          <path
            fill="#F8FAFC"
            d="M16 9.5l5.5 3.2v6.6L16 22.5l-5.5-3.2v-6.6L16 9.5z"
            fillOpacity="0.18"
          />
          <text
            x="16"
            y="19"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#F8FAFC"
          >
            JS
          </text>
        </svg>
      );
    case "apis":
      return <Webhook className={`${className} text-[#F5B91B]`} aria-hidden="true" />;
    case "sqlite":
      return <Database className={`${className} text-[#38BDF8]`} aria-hidden="true" />;
    case "auth":
      return <Lock className={`${className} text-[#F5B91B]`} aria-hidden="true" />;
    case "dashboard":
      return (
        <LayoutDashboard className={`${className} text-[#F5B91B]`} aria-hidden="true" />
      );
    case "git":
      return <GitBranch className={`${className} text-[#F05032]`} aria-hidden="true" />;
    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#F8FAFC" d="M16 5L28 26H4L16 5z" />
        </svg>
      );
  }
}
