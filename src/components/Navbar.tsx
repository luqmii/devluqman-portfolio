"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SITE_CONFIG } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      if (pathname !== "/") return;
      const sections = ["home", "projects", "services", "about", "skills", "contact"];
      const scrollPos = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sections[i]}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const isLinkActive = (href: string) => {
    if (pathname.startsWith("/projects") && href === "/#projects") {
      return true;
    }
    if (pathname === "/" && href === `/${activeHash}`) {
      return true;
    }
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/[0.08] bg-[#080A0D]/90 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)]"
          : "border-b border-white/[0.04] bg-[#080A0D]/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Logo />

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {SITE_CONFIG.navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B] ${
                  active
                    ? "text-[#F5B91B]"
                    : "text-[#A1A1AA] hover:text-[#F8FAFC]"
                }`}
              >
                {link.label}
                {active ? (
                  <span
                    className="absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-[#F5B91B]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-[#F5B91B]/45 bg-[#11151B]/90 px-4 py-2 text-sm font-semibold text-[#F8FAFC] shadow-[0_0_24px_-10px_rgba(245,185,27,0.45)] transition-all duration-200 hover:border-[#F5B91B] hover:bg-[#F5B91B] hover:text-[#080A0D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11151B] text-[#F8FAFC] transition-colors hover:border-[#F5B91B]/50 hover:text-[#F5B91B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B91B] lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B0E13]/95 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-5 sm:px-6"
            >
              {SITE_CONFIG.navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-[#F5B91B]/12 text-[#F5B91B] border border-[#F5B91B]/25"
                        : "text-[#F8FAFC] hover:bg-white/[0.04] border border-transparent"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active ? (
                      <span className="h-2 w-2 rounded-full bg-[#F5B91B]" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-white/[0.08]">
                <Link
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5B91B] px-5 py-3 text-sm font-bold text-[#080A0D] transition-colors hover:bg-[#FBBF24]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
