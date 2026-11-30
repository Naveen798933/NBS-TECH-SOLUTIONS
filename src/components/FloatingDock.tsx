// src/components/FloatingDock.tsx
"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  Phone,
  MessageSquare,
  GripVertical,
  X,
  MessageCircle,
  Mail,
  ChevronRight,
} from "lucide-react";
import { useToast } from "@/components/Toast";
import { teamMembers } from "@/data/team";

const initialsMap: Record<string, string> = {
  satish: "SR",
  bhovan: "BC",
  naveen: "KN",
};

const shortLeadLabel: Record<string, string> = {
  naveen: "Web & Real-Time Lead",
  satish: "AI & Python Lead",
  bhovan: "Software & AI/ML Lead",
};

const accentMap: Record<string, string> = {
  naveen: "#2E6BFF",
  satish: "#A78BFA",
  bhovan: "#00D2FF",
};

export default function FloatingDock() {
  const [visible, setVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isSpeedDialOpen, setIsSpeedDialOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [constraints, setConstraints] = useState({ left: -300, right: 20, top: -600, bottom: 20 });
  const dockRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setVisible(scrollY > 320);

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollY / totalScroll) * 100)));
      }
    };

    const updateConstraints = () => {
      setConstraints({
        left: -window.innerWidth + 240,
        right: 20,
        top: -window.innerHeight + 160,
        bottom: 20,
      });
    };

    handleScroll();
    updateConstraints();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateConstraints);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateConstraints);
    };
  }, []);

  const scrollToTop = () => {
    if (isDragging) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (!isSpeedDialOpen) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setIsSpeedDialOpen(false);
      }
    };

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSpeedDialOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isSpeedDialOpen]);

  const size = 38;
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={dockRef}
          drag
          dragConstraints={constraints}
          dragElastic={0.1}
          dragMomentum={false}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => {
            setTimeout(() => setIsDragging(false), 150);
          }}
          whileDrag={{ scale: 1.03, cursor: "grabbing" }}
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.92 }}
          transition={{ type: "spring", stiffness: 340, damping: 26 }}
          className="hidden md:flex fixed bottom-6 right-8 z-40 flex-col items-end select-none touch-none"
          style={{ willChange: "transform" }}
        >
          {/* Speed-Dial Pop-Up */}
          <AnimatePresence>
            {isSpeedDialOpen && (
              <motion.div
                role="dialog"
                aria-label="Direct Founder Connect"
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="mb-3 w-[320px] rounded-3xl glass-dock p-4 sm:p-5 overflow-hidden text-left"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 live-dot-pulse" />
                    <span className="text-xs font-bold text-[var(--text-primary)] tracking-wide">
                      Direct Founder Connect
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSpeedDialOpen(false)}
                    className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)] transition-colors"
                    aria-label="Close speed dial"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[11px] text-[var(--text-muted)] mt-2.5 mb-3 leading-relaxed">
                  Reach our founding engineers directly for scoping, architecture reviews, or quick consultations.
                </p>

                <div className="space-y-2 mb-3">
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
                        onClick={() =>
                          showToast(
                            phone
                              ? `Opening dial pad for ${member.name} (${phone})`
                              : `Opening email client for ${member.name}`,
                            "info"
                          )
                        }
                        className="flex items-center justify-between p-2.5 rounded-2xl bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/12 border border-[var(--border-subtle)] hover:border-[#2E6BFF]/35 transition-all group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0"
                            style={{ backgroundColor: `${color}20`, color }}
                          >
                            {initialsMap[member.id] ?? "NB"}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
                              {member.name}
                            </div>
                            <div className="text-[10px] text-[var(--text-muted)] truncate">
                              {shortLeadLabel[member.id] ?? member.role}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs font-mono font-semibold text-emerald-500 shrink-0 ml-2">
                          {phone ? <Phone className="w-3.5 h-3.5" /> : <Mail className="w-3.5 h-3.5" />}
                          <span>{phone ? "Call" : "Email"}</span>
                        </div>
                      </a>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  <a
                    href="https://wa.me/917989335763?text=Hi%20NBS%20Tech%20Solutions,%20I'd%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => showToast("Opening WhatsApp chat...", "info")}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-500 text-[11px] font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href="#contact"
                    onClick={() => setIsSpeedDialOpen(false)}
                    className="btn-electric flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-[11px] font-semibold"
                  >
                    <span>Full Inquiry</span>
                    <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Moveable Floating Capsule */}
          <div
            className={`flex items-center gap-1.5 p-1.5 rounded-full glass-dock transition-shadow ${
              isDragging ? "ring-2 ring-[#2E6BFF]/50" : ""
            }`}
          >
            <div
              className="px-1 py-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-grab active:cursor-grabbing transition-colors flex items-center justify-center"
              title="Drag to reposition"
              aria-hidden="true"
            >
              <GripVertical className="w-4 h-4" />
            </div>

            <button
              type="button"
              onClick={() => {
                if (!isDragging) setIsSpeedDialOpen((prev) => !prev);
              }}
              aria-expanded={isSpeedDialOpen}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                isSpeedDialOpen
                  ? "bg-emerald-500 text-white"
                  : "btn-electric"
              }`}
              aria-label="Open Direct Founder Connect"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Connect</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF]"
              aria-label="Scroll to top of page"
              title="Back to Top"
            >
              <svg width={size} height={size} className="absolute inset-0 -rotate-90 pointer-events-none">
                <circle
                  stroke="var(--border-hairline)"
                  fill="transparent"
                  strokeWidth={strokeWidth}
                  r={radius}
                  cx={size / 2}
                  cy={size / 2}
                />
                <circle
                  stroke="var(--accent-cyan)"
                  fill="transparent"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  r={radius}
                  cx={size / 2}
                  cy={size / 2}
                  className="transition-[stroke-dashoffset] duration-150 ease-out"
                />
              </svg>
              <ArrowUp className="w-4 h-4 relative z-10" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
