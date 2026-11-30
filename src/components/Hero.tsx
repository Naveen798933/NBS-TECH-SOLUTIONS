// src/components/Hero.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight, Sparkles, Clock } from "lucide-react";
import InteractiveTeamImage from "./InteractiveTeamImage";
import { TeamMember, teamMembers } from "@/data/team";
import { projects } from "@/data/projects";
import { easing, duration } from "@/motion/tokens";

type HeroProps = {
  onSelectMember: (member: TeamMember) => void;
  onOpenScopeStudio?: () => void;
};

function useCountUp(target: number, durationSec: number, start: boolean) {
  const [count, setCount] = useState(target);
  useEffect(() => {
    if (!start) return;
    let rafId = 0;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (durationSec * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.max(1, Math.floor(eased * target)));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationSec, start]);
  return count;
}

const specializations = [
  "Real-Time CRDT & WebSocket Platforms",
  "Applied AI Assistants & RAG Pipelines",
  "Full-Stack SaaS & EdTech Portals",
  "Workflow Automation & ML Systems",
];

export default function Hero({ onSelectMember, onOpenScopeStudio }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [specIdx, setSpecIdx] = useState(0);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpecIdx((prev) => (prev + 1) % specializations.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStatsVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const engineerCount = useCountUp(teamMembers.length, 0.9, statsVisible);
  const projectCount = useCountUp(projects.length, 1.2, statsVisible);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 lg:min-h-[calc(100vh-2rem)] flex items-center overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Subtle architectural grid & soft radial glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute -top-20 left-1/4 w-[620px] h-[420px] bg-gradient-to-tr from-[#2E6BFF]/18 via-[#00D2FF]/10 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[480px] h-[360px] bg-[#00D2FF]/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Positioning, Headline, CTAs & Proof Strip */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            {/* Status + IST Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: easing.standard }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-500">
                <span className="w-2 h-2 rounded-full bg-emerald-400 live-dot-pulse" />
                Available for New Builds
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-mono text-[var(--text-muted)]">
                <Clock className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>Vijayawada, IN</span>
                {istTime && (
                  <>
                    <span aria-hidden="true">&bull;</span>
                    <span className="font-semibold text-[var(--text-primary)]">{istTime} IST</span>
                  </>
                )}
              </span>
            </motion.div>

            {/* Primary Display Headline (instant render, zero blocking delay) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.scene, ease: easing.standard, delay: 0.05 }}
              className="space-y-4"
            >
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.08]">
                Engineering{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] via-[#4A80FF] to-[#00D2FF]">
                  Web, Software &amp; AI
                </span>{" "}
                That Scales.
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                We are a three-engineer studio turning ambitious ideas into production-grade web
                platforms, real-time systems, and applied AI solutions.
              </p>

              {/* Rotating Specialty Ticker */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm pt-1">
                <span className="font-mono uppercase tracking-wider text-[11px] text-[var(--text-muted)]">
                  Focus:
                </span>
                <div className="relative h-5 overflow-hidden min-w-[250px] sm:min-w-[290px] text-left">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={specIdx}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.25, ease: easing.standard }}
                      className="absolute inset-x-0 font-semibold text-[var(--accent-cyan)] truncate"
                    >
                      {specializations[specIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Focused CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: easing.standard, delay: 0.12 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1"
            >
              {onOpenScopeStudio ? (
                <button
                  type="button"
                  onClick={onOpenScopeStudio}
                  className="btn-electric btn-shimmer w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Estimate Project Scope</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              ) : (
                <a
                  href="#contact"
                  className="btn-electric btn-shimmer w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}

              <a
                href="#projects"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full font-semibold text-sm text-[var(--text-primary)] bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-hairline)] hover:border-[var(--border-glow)] transition-all flex items-center justify-center gap-1.5"
              >
                <span>Explore {projects.length} Projects</span>
                <ChevronRight className="w-4 h-4 text-[var(--accent-cyan)]" />
              </a>
            </motion.div>

            {/* Compact 3-Metric Proof Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.base, ease: easing.standard, delay: 0.18 }}
              className="grid grid-cols-3 gap-3 pt-2 max-w-lg mx-auto lg:mx-0"
            >
              {[
                {
                  value: `${engineerCount}`,
                  label: "Founding Engineers",
                  color: "text-[var(--text-primary)]",
                },
                {
                  value: `${projectCount}`,
                  label: "Documented Builds",
                  color: "text-[var(--accent-cyan)]",
                },
                {
                  value: "< 24h",
                  label: "Direct Response",
                  color: "text-emerald-500",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="stat-number p-3 rounded-2xl surface-card text-center lg:text-left"
                >
                  <div className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] font-medium mt-0.5 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Interactive Founding Team Visual Above the Fold */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: duration.scene, ease: easing.standard, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <InteractiveTeamImage onSelectMember={onSelectMember} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
