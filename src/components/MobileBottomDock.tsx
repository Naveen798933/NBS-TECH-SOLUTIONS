// src/components/MobileBottomDock.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Briefcase,
  FolderGit2,
  Phone,
  Sparkles,
  X,
  PhoneCall,
  MessageCircle,
  Mail,
  ChevronRight,
  ArrowUp,
} from "lucide-react";
import { useToast } from "@/components/Toast";
import { teamMembers } from "@/data/team";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

type MobileBottomDockProps = {
  activeSection?: string;
  onOpenScopeStudio: () => void;
};

const initialsMap: Record<string, string> = {
  satish: "SR",
  bhovan: "BC",
  naveen: "KN",
};

const shortLeadLabel: Record<string, string> = {
  naveen: "Web & Real-Time Lead",
  satish: "AI & Machine Learning Lead",
  bhovan: "Software & AI/ML Lead",
};

const accentMap: Record<string, string> = {
  naveen: "#2E6BFF",
  satish: "#A78BFA",
  bhovan: "#00D2FF",
};

export default function MobileBottomDock({
  activeSection = "hero",
  onOpenScopeStudio,
}: MobileBottomDockProps) {
  const { showToast } = useToast();
  const [isVisible, setIsVisible] = useState(true);
  const [isConnectDrawerOpen, setIsConnectDrawerOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const lastScrollYRef = useRef(0);
  const sheetRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(isConnectDrawerOpen, () => setIsConnectDrawerOpen(false), sheetRef);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const lastScrollY = lastScrollYRef.current;
      setShowBackToTop(currentScrollY > 400);

      if (currentScrollY > lastScrollY + 30 && currentScrollY > 200) {
        setIsVisible(false);
      } else if (lastScrollY - currentScrollY > 15 || currentScrollY < 150) {
        setIsVisible(true);
      }
      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const triggerHaptic = () => {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate?.(10);
    }
  };

  const handleTabClick = (tabId: string, href?: string) => {
    triggerHaptic();
    if (tabId === "connect") {
      setIsConnectDrawerOpen(true);
      return;
    }
    if (href) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const scrollToTop = () => {
    triggerHaptic();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence>
        {showBackToTop && isVisible && !isConnectDrawerOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            onClick={scrollToTop}
            className="md:hidden fixed bottom-20 right-4 z-40 p-2.5 rounded-full glass-dock text-[var(--accent-cyan)] touch-press"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.nav
        aria-label="Mobile Quick Navigation"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: isVisible ? 0 : 96, opacity: isVisible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="md:hidden fixed bottom-3 left-3 right-3 sm:left-8 sm:right-8 z-40 select-none"
        style={{ willChange: "transform" }}
      >
        <div className="glass-dock rounded-3xl px-3 py-2 flex items-center justify-around">
          <button
            type="button"
            onClick={() => handleTabClick("hero", "#hero")}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all touch-press ${
              activeSection === "hero"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <div className="relative">
              <Home className="w-4 h-4" />
              {activeSection === "hero" && (
                <motion.span
                  layoutId="mobileActiveDot"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent-cyan)]"
                />
              )}
            </div>
            <span className="text-[10px] font-semibold mt-0.5 tracking-tight">Home</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabClick("services", "#services")}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all touch-press ${
              activeSection === "services"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <div className="relative">
              <Briefcase className="w-4 h-4" />
              {activeSection === "services" && (
                <motion.span
                  layoutId="mobileActiveDot"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent-cyan)]"
                />
              )}
            </div>
            <span className="text-[10px] font-semibold mt-0.5 tracking-tight">Services</span>
          </button>

          <button
            type="button"
            onClick={() => {
              triggerHaptic();
              onOpenScopeStudio();
            }}
            className="group relative -top-3 flex flex-col items-center justify-center focus:outline-none touch-press"
            aria-label="Open Project Scope Studio"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2E6BFF] via-[#5B8CFF] to-[#00D2FF] p-0.5 shadow-[0_0_20px_rgba(46,107,255,0.5)] group-active:scale-95 transition-transform">
              <div className="w-full h-full rounded-[14px] bg-[#05070D] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent-cyan)] mt-1">
              Scope
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTabClick("projects", "#projects")}
            className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl transition-all touch-press ${
              activeSection === "projects"
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <div className="relative">
              <FolderGit2 className="w-4 h-4" />
              {activeSection === "projects" && (
                <motion.span
                  layoutId="mobileActiveDot"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--accent-cyan)]"
                />
              )}
            </div>
            <span className="text-[10px] font-semibold mt-0.5 tracking-tight">Projects</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabClick("connect")}
            className="flex flex-col items-center justify-center py-1 px-2.5 rounded-2xl text-[var(--text-muted)] hover:text-emerald-500 transition-all touch-press"
          >
            <div className="relative">
              <Phone className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 live-dot-pulse" />
            </div>
            <span className="text-[10px] font-semibold mt-0.5 tracking-tight">Connect</span>
          </button>
        </div>
      </motion.nav>

      {/* Direct Founder Connect Bottom Sheet */}
      <AnimatePresence>
        {isConnectDrawerOpen && (
          <div
            className="md:hidden fixed inset-0 z-50 flex items-end justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Direct Founder Line"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsConnectDrawerOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />

            <motion.div
              ref={sheetRef}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              className="relative w-full max-w-lg rounded-t-3xl bg-[var(--bg-modal)] border-t border-[var(--border-hairline)] p-5 pb-8 shadow-[var(--shadow-modal)] z-10 safe-bottom"
            >
              <div className="sheet-drag-handle" />

              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 live-dot-pulse" />
                  <span className="text-sm font-bold text-[var(--text-primary)] tracking-wide">
                    Direct Founder Line
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsConnectDrawerOpen(false)}
                  className="p-1.5 rounded-xl bg-[var(--bg-pill)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  aria-label="Close phone menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[var(--text-muted)] mt-2.5 mb-4 leading-relaxed">
                Connect directly with our founding engineers for scoping or project inquiries.
              </p>

              <div className="space-y-2 mb-4">
                {teamMembers.map((member) => {
                  const phone = member.contact?.phone;
                  const email = member.contact?.email;
                  const href = phone
                    ? `tel:${phone.replace(/\s+/g, "")}`
                    : `mailto:${email || "nbstechsolutions3@gmail.com"}`;
                  const color = accentMap[member.id] ?? "#2E6BFF";

                  return (
                    <a
                      key={member.id}
                      href={href}
                      onClick={() => {
                        triggerHaptic();
                        showToast(
                          phone ? `Opening dial pad for ${member.name}...` : `Opening email for ${member.name}...`,
                          "info"
                        );
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl bg-[var(--bg-pill)] active:bg-[#2E6BFF]/15 border border-[var(--border-subtle)] transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0"
                          style={{ backgroundColor: `${color}20`, color }}
                        >
                          {initialsMap[member.id] ?? "NB"}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                            {member.name}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {shortLeadLabel[member.id] ?? member.role}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-500 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20 shrink-0 ml-2">
                        {phone ? <PhoneCall className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                        <span>{phone ? "Call" : "Email"}</span>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[var(--border-subtle)]">
                <a
                  href="https://wa.me/917989335763?text=Hi%20NBS%20Tech%20Solutions,%20I'd%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    triggerHaptic();
                    showToast("Opening WhatsApp chat...", "info");
                  }}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => {
                    triggerHaptic();
                    setIsConnectDrawerOpen(false);
                  }}
                  className="btn-electric flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs font-bold"
                >
                  <span>Project Inquiry</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
