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
  // Clean Light Blue/White UI Mockup for AIRFIX
  if (project.slug === "airfix") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE] p-3 select-none">
        <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-sm">
          {/* Mock Browser Header */}
          <div className="flex items-center justify-between gap-1.5 border-b border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1.5">
            <div className="flex shrink-0 items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="flex min-w-0 items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-1.5 py-0.5 font-mono text-[8.5px] font-medium text-[#2563EB]">
              <Wrench className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
              <span className="truncate">airfix-service.vercel.app</span>
            </div>
            <span className="shrink-0 rounded bg-[#EFF6FF] px-1.5 py-0.5 text-[8px] font-bold text-[#2563EB]">
              OPS
            </span>
          </div>

          <div className="grid flex-1 grid-cols-12 gap-2 p-2.5">
            {!compact ? (
              <div className="col-span-4 hidden flex-col justify-between rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-2 sm:flex">
                <div className="space-y-1">
                  <div className="text-[9.5px] font-bold text-[#171717]">
                    AIRFIX <span className="text-[#2563EB]">ADMIN</span>
                  </div>
                  <div className="rounded bg-[#2563EB] px-2 py-0.5 text-[8.5px] font-semibold text-white">
                    Job Queue
                  </div>
                  <div className="rounded px-2 py-0.5 text-[8.5px] text-[#52525B]">
                    Requests
                  </div>
                </div>
                <div className="rounded border border-[#BFDBFE] bg-[#EFF6FF] px-1.5 py-0.5 text-[8px] font-semibold text-[#2563EB]">
                  Status Board
                </div>
              </div>
            ) : null}

            <div
              className={`flex flex-col justify-between gap-1.5 ${
                compact ? "col-span-12" : "col-span-12 sm:col-span-8"
              }`}
            >
              <div className="grid grid-cols-3 gap-1.5">
                <div className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] p-1.5">
                  <div className="text-[7.5px] text-[#52525B]">Intake</div>
                  <div className="text-[10px] font-bold text-[#171717]">Requests</div>
                </div>
                <div className="rounded-md border border-[#BFDBFE] bg-[#EFF6FF] p-1.5">
                  <div className="text-[7.5px] text-[#2563EB]">Workflow</div>
                  <div className="text-[10px] font-bold text-[#1D4ED8]">Tracking</div>
                </div>
                <div className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] p-1.5">
                  <div className="text-[7.5px] text-[#52525B]">Control</div>
                  <div className="text-[10px] font-bold text-[#171717]">Dashboard</div>
                </div>
              </div>

              <div className="space-y-1">
                {[
                  {
                    id: "#AF-204",
                    label: "HVAC Diagnostic",
                    status: "Active",
                    tone: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
                  },
                  {
                    id: "#AF-205",
                    label: "Appliance Repair",
                    status: "Done",
                    tone: "bg-emerald-50 text-emerald-700 border-emerald-200",
                  },
                ].map((job) => (
                  <div
                    key={job.id}
                    className="flex items-center justify-between rounded-md border border-[#E5E7EB] bg-white px-2 py-1 text-[9px]"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="font-mono text-[8px] text-[#71717A]">{job.id}</span>
                      <span className="truncate font-semibold text-[#171717]">
                        {job.label}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 rounded border px-1.5 py-0.5 text-[8px] font-semibold ${job.tone}`}
                    >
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
    <div className="relative h-full w-full overflow-hidden bg-[#F5F6F8] select-none">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} — ${project.subtitle}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}

      {/* Clean Subtle Bottom Scrim for Legible UI Chip */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent"
        aria-hidden="true"
      />

      {project.slug === "serva" && (
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
          <div className="rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm">
            <div className="text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
              Digital Menu
            </div>
            <div className="text-[11px] font-semibold text-[#171717]">
              Order Queue
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-2.5 py-1.5 text-[10px] font-semibold text-white shadow-sm">
            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
            <span>Cart UI</span>
          </div>
        </div>
      )}

      {project.slug === "sidr-chalets" && (
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
          <div className="rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm">
            <div className="flex items-center gap-1 text-[9px] font-bold text-[#2563EB]">
              <Globe2 className="h-2.5 w-2.5" aria-hidden="true" />
              <span>EN / العربية RTL</span>
            </div>
            <div className="text-[11px] font-semibold text-[#171717]" dir="rtl">
              شاليهات سدر
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1.5 text-[10px] font-semibold text-[#171717] shadow-sm">
            <CalendarCheck className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
            <span>Booking</span>
          </div>
        </div>
      )}

      {project.slug === "clearnest" && (
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
          <div className="rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm">
            <div className="flex items-center gap-1 text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Services</span>
            </div>
            <div className="text-[11px] font-semibold text-[#171717]">
              Home &amp; Office
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1.5 text-[10px] font-semibold text-[#171717] shadow-sm">
            <ClipboardCheck className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
            <span>Inquiries</span>
          </div>
        </div>
      )}

      {project.slug === "shahzeb-gold-gym" && (
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
          <div className="rounded-lg bg-white/95 px-2.5 py-1.5 shadow-sm">
            <div className="flex items-center gap-1 text-[8.5px] font-bold uppercase tracking-wider text-[#2563EB]">
              <Dumbbell className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Plans &amp; Ops</span>
            </div>
            <div className="text-[11px] font-semibold text-[#171717]">
              Gym Dashboard
            </div>
          </div>
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-2 py-1.5 text-[10px] font-semibold text-white shadow-sm">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            <span>Members</span>
          </div>
        </div>
      )}
    </div>
  );
}
