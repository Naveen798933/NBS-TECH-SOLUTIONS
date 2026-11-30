// src/components/Navbar.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Sun, Moon, Sparkles, Phone, MessageCircle } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { teamMembers } from "@/data/team";
import { easing } from "@/motion/tokens";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Team", href: "#team" },
  { name: "Projects", href: "#projects" },
  { name: "Proof", href: "#proof" },
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Contact", href: "#contact" },
];

type NavbarProps = {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenScopeStudio?: () => void;
};

export default function Navbar({
  activeSection,
  isDark,
  onToggleTheme,
  onOpenScopeStudio,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const drawerRef = useRef<HTMLDivElement>(null);

  const naveen = teamMembers.find((m) => m.id === "naveen");
  const satish = teamMembers.find((m) => m.id === "satish");

  useModalAccessibility(mobileMenuOpen, () => setMobileMenuOpen(false), drawerRef);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / totalScroll) * 100)));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--bg-glass-nav)] backdrop-blur-xl border-b border-[var(--border-subtle)] py-3 shadow-[var(--shadow-card)]"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--border-subtle)] overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#2E6BFF] via-[#5B8CFF] to-[#00D2FF] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo (Transparent SVG) */}
        <a
          href="#hero"
          className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF] rounded-xl p-1 -ml-1 transition-transform duration-200 hover:scale-[1.02]"
          aria-label="NBS Tech Solutions Home"
        >
          <BrandLogo size="md" showWordmark showTagline />
        </a>

        {/* Desktop Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-[var(--bg-surface)] backdrop-blur-md border border-[var(--border-hairline)]"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    className="absolute inset-0 rounded-full bg-[#2E6BFF]/15 border border-[#2E6BFF]/35"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-2">
          {onOpenScopeStudio && (
            <button
              type="button"
              onClick={onOpenScopeStudio}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2E6BFF]/10 hover:bg-[#2E6BFF]/20 border border-[#2E6BFF]/35 text-xs font-semibold text-[var(--accent-cyan)] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF]"
              title="Open Interactive Scope & Cost Studio"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Scope Studio</span>
            </button>
          )}

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF]"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <AnimatePresence mode="wait">
              {isDark ? (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="w-4 h-4" />
                </motion.div>
              ) : (
                <motion.div
                  key="moon"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="w-4 h-4" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <a
            href="#contact"
            className="btn-electric group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile / Tablet Header Actions */}
        <div className="flex lg:hidden items-center gap-2">
          {onOpenScopeStudio && (
            <button
              type="button"
              onClick={onOpenScopeStudio}
              className="md:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#2E6BFF]/15 border border-[#2E6BFF]/35 text-[var(--accent-cyan)] text-[11px] font-semibold touch-press"
              aria-label="Open Scope Studio"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Scope</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className="md:hidden p-2 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all touch-press"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[#2E6BFF]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF] transition-all touch-press"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full-screen Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 z-50 bg-[var(--bg-primary)]/98 backdrop-blur-2xl flex flex-col overflow-y-auto safe-bottom"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[var(--border-subtle)]">
              <BrandLogo size="sm" showWordmark showTagline={false} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-hairline)] text-[var(--text-primary)]"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scope Studio Banner */}
            {onOpenScopeStudio && (
              <div className="px-6 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenScopeStudio();
                  }}
                  className="w-full p-3.5 rounded-2xl bg-[#2E6BFF]/10 border border-[#2E6BFF]/35 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[#2E6BFF] flex items-center justify-center text-white">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        Interactive Scope &amp; Cost Studio
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Estimate timeline, stack &amp; brief in 60s
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent-cyan)]" />
                </button>
              </div>
            )}

            {/* Links */}
            <nav className="flex-1 flex flex-col justify-center px-6 py-4 space-y-1.5" aria-label="Mobile Navigation">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.24, ease: easing.standard }}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-all ${
                      isActive
                        ? "bg-[#2E6BFF]/15 text-[var(--accent-cyan)] border border-[#2E6BFF]/30"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)]"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />}
                  </motion.a>
                );
              })}
            </nav>

            {/* Bottom Quick Contact Strip */}
            <div className="px-6 pb-6 space-y-3 border-t border-[var(--border-subtle)] pt-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Direct Founder Connect
              </div>
              <div className="grid grid-cols-2 gap-2">
                {naveen?.contact?.phone && (
                  <a
                    href={`tel:${naveen.contact.phone.replace(/\s+/g, "")}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-hairline)] text-xs font-semibold text-emerald-500"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Naveen</span>
                  </a>
                )}
                {satish?.contact?.phone && (
                  <a
                    href={`tel:${satish.contact.phone.replace(/\s+/g, "")}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-hairline)] text-xs font-semibold text-[#A78BFA]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Satish</span>
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://wa.me/917989335763?text=Hi%20NBS%20Tech%20Solutions,%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-500"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-electric flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl font-bold text-xs"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
