import React from "react";
import Image from "next/image";
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Dumbbell,
  Globe2,
  ShoppingBag,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Project } from "@/types";

interface ProjectVisualProps {
  project: Project;
  priority?: boolean;
  compact?: boolean;
}

export function ProjectVisual({
  project,
  priority = false,
  compact = false,
}: ProjectVisualProps) {
  // Custom high-resolution UI mockup for AIRFIX (Service Management & Job Tracking)
  if (project.slug === "airfix") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0B172A] via-[#0F1B2E] to-[#090D14] p-3.5 sm:p-4 select-none">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-400/20 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-[#F5B91B]/15 blur-2xl"
          aria-hidden="true"
        />

        {/* Mock Browser Chrome */}
        <div className="relative flex h-full flex-col rounded-xl border border-white/15 bg-[#0A111E]/90 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0F182A] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-mono text-sky-200">
              <Wrench className="h-2.5 w-2.5 text-[#F5B91B]" aria-hidden="true" />
              <span>airfix-service.vercel.app</span>
            </div>
            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[9px] font-semibold text-sky-300">
              ADMIN
            </span>
          </div>

          <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
            {/* Mini Sidebar */}
            <div className="col-span-4 hidden flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] p-2 sm:flex">
              <div className="space-y-1.5">
                <div className="text-[10px] font-bold tracking-wide text-[#F8FAFC]">
                  AIRFIX <span className="text-sky-400">OPS</span>
                </div>
                <div className="rounded bg-sky-500/20 px-2 py-1 text-[9px] font-medium text-sky-200">
                  Job Queue
                </div>
                <div className="rounded px-2 py-1 text-[9px] text-[#A1A1AA]">
                  Service Requests
                </div>
                <div className="rounded px-2 py-1 text-[9px] text-[#A1A1AA]">
                  Technicians
                </div>
              </div>
              <div className="rounded-md border border-[#F5B91B]/25 bg-[#F5B91B]/10 px-2 py-1 text-[9px] font-medium text-[#F5B91B]">
                Live Status Board
              </div>
            </div>

            {/* Job Tracking Rows */}
            <div className="col-span-12 sm:col-span-8 flex flex-col justify-between gap-2">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="rounded-md border border-white/10 bg-white/[0.04] p-1.5">
                  <div className="text-[8px] text-[#A1A1AA]">Intake</div>
                  <div className="text-[11px] font-bold text-[#F8FAFC]">Requests</div>
                </div>
                <div className="rounded-md border border-sky-400/25 bg-sky-500/10 p-1.5">
                  <div className="text-[8px] text-sky-200">Workflow</div>
                  <div className="text-[11px] font-bold text-sky-300">Tracking</div>
                </div>
                <div className="rounded-md border border-[#F5B91B]/25 bg-[#F5B91B]/10 p-1.5">
                  <div className="text-[8px] text-[#F5B91B]/80">Control</div>
                  <div className="text-[11px] font-bold text-[#F5B91B]">Dashboard</div>
                </div>
              </div>

              <div className="space-y-1.5">
                {[
                  { id: "#AF-204", label: "HVAC Diagnostic", status: "In Progress", tone: "text-sky-300 bg-sky-500/15" },
                  { id: "#AF-205", label: "Electrical Check", status: "Dispatched", tone: "text-[#F5B91B] bg-[#F5B91B]/15" },
                  ...(compact
                    ? []
                    : [{ id: "#AF-206", label: "Appliance Repair", status: "Completed", tone: "text-emerald-300 bg-emerald-500/15" }]),
                ].map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[10px]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[9px] text-[#A1A1AA]">{job.id}</span>
                      <span className="truncate font-medium text-[#F8FAFC]">{job.label}</span>
                    </div>
                    <span className={`shrink-0 rounded px-1.5 py-0.5 text-[8.5px] font-semibold ${job.tone}`}>
                      {job.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0E1218] select-none">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}

      {/* Atmospheric Dark Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#080A0D] via-[#080A0D]/55 to-[#080A0D]/20"
        aria-hidden="true"
      />

      {/* Crisp UI Overlay Mockup tailored to each project */}
      {project.slug === "serva" && (
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div className="rounded-lg border border-white/15 bg-[#0B0E13]/85 px-3 py-2 backdrop-blur-md">
            <div className="text-[9px] font-semibold uppercase tracking-wider text-[#F5B91B]">
              Digital Menu
            </div>
            <div className="text-xs font-semibold text-[#F8FAFC]">
              Order &amp; Kitchen Queue
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#F5B91B]/40 bg-[#F5B91B] px-2.5 py-1.5 text-[10px] font-bold text-[#080A0D] shadow-lg">
            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
            <span>Cart Workflow</span>
          </div>
        </div>
      )}

      {project.slug === "sidr-chalets" && (
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div className="rounded-lg border border-white/15 bg-[#0B0E13]/85 px-3 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#F5B91B]">
              <Globe2 className="h-3 w-3" aria-hidden="true" />
              <span>EN / العربية RTL</span>
            </div>
            <div className="mt-0.5 text-xs font-semibold text-[#F8FAFC]" dir="rtl">
              شاليهات سدر — حجز فوري
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#11151B]/90 px-2.5 py-1.5 text-[10px] font-semibold text-[#F8FAFC] backdrop-blur-md">
            <CalendarCheck className="h-3 w-3 text-[#F5B91B]" aria-hidden="true" />
            <span>Booking UI</span>
          </div>
        </div>
      )}

      {project.slug === "clearnest" && (
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div className="rounded-lg border border-white/15 bg-[#0B0E13]/85 px-3 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Service Showcase</span>
            </div>
            <div className="text-xs font-semibold text-[#F8FAFC]">
              Home &amp; Office Cleaning
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/20 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-200 backdrop-blur-md">
            <ClipboardCheck className="h-3 w-3" aria-hidden="true" />
            <span>Inquiry Form</span>
          </div>
        </div>
      )}

      {project.slug === "shahzeb-gold-gym" && (
        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
          <div className="rounded-lg border border-[#F5B91B]/25 bg-[#0B0E13]/88 px-3 py-2 backdrop-blur-md">
            <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#F5B91B]">
              <Dumbbell className="h-3 w-3" aria-hidden="true" />
              <span>Plans &amp; Members</span>
            </div>
            <div className="text-xs font-semibold text-[#F8FAFC]">
              Gym Management Dashboard
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg border border-[#F5B91B]/40 bg-[#F5B91B]/15 px-2.5 py-1.5 text-[10px] font-semibold text-[#F5B91B] backdrop-blur-md">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            <span>Active Tiers</span>
          </div>
        </div>
      )}
    </div>
  );
}
