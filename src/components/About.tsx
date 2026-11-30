// src/components/About.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Cpu,
  Bot,
  Zap,
  Globe2,
  Shield,
  Layers,
  BadgeCheck,
  FileCheck,
  Lock,
} from "lucide-react";
import { easing, duration } from "@/motion/tokens";

const pillars = [
  {
    icon: Globe2,
    title: "Web Development",
    desc: "Modern responsive web applications engineered with Next.js, React 18, and resilient frontend design systems.",
  },
  {
    icon: Cpu,
    title: "Software Development",
    desc: "Object-oriented and algorithmic solutions built with Java, Python, and TypeScript backed by relational databases.",
  },
  {
    icon: Bot,
    title: "AI Solutions & ML",
    desc: "Applied Generative AI (Google Gemini, OpenAI GPT-4o), RAG workflows, and predictive machine learning models.",
  },
  {
    icon: Zap,
    title: "Workflow Automation",
    desc: "Automated business logic, asynchronous worker queues (Celery/Redis), and n8n pipeline integrations.",
  },
  {
    icon: Layers,
    title: "Scalable Applications",
    desc: "Real-time multi-user systems using WebSockets, Yjs CRDT collaboration, and containerized Docker deployments.",
  },
  {
    icon: Code2,
    title: "Business Websites",
    desc: "High-impact digital portals with validation, interactive booking flows, and search-optimized structure.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Scoping",
    desc: "We analyze requirements, define technical specifications, and align on deliverables before writing a single line of code.",
    color: "#2E6BFF",
  },
  {
    step: "02",
    title: "Architecture Design",
    desc: "We establish system boundaries, database schemas, and API contracts designed for maintainability and scale.",
    color: "#5B8CFF",
  },
  {
    step: "03",
    title: "Agile Development",
    desc: "Modular sprint execution with clean version control, automated testing, and regular progress checkpoints.",
    color: "#00D2FF",
  },
  {
    step: "04",
    title: "Deploy & Handover",
    desc: "Production cloud deployment, environment configuration, clear documentation, and a live handover walkthrough.",
    color: "#10B981",
  },
];

const trustBadges = [
  {
    icon: BadgeCheck,
    label: "Authentic Credentials",
    sub: "Every credential and certification is backed by verifiable records.",
    color: "#2E6BFF",
  },
  {
    icon: FileCheck,
    label: "100% Original Engineering",
    sub: "Custom software architected and built cleanly for your use case.",
    color: "#00D2FF",
  },
  {
    icon: Lock,
    label: "Direct Founder Ownership",
    sub: "You collaborate straight with the three engineers building your product.",
    color: "#10B981",
  },
];

export default function About() {
  const [badgeIdx, setBadgeIdx] = useState(0);
  const [isBadgePaused, setIsBadgePaused] = useState(false);

  useEffect(() => {
    if (isBadgePaused) return;
    const timer = setInterval(() => {
      setBadgeIdx((prev) => (prev + 1) % trustBadges.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isBadgePaused]);

  const handleSpotlight = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const activeBadge = trustBadges[badgeIdx];
  const ActiveBadgeIcon = activeBadge.icon;

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — left-accent editorial framing */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold">
              01 / Philosophy &amp; Capabilities
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Technology Built Around{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
                Real Execution.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl leading-relaxed">
            Combining complementary strengths in full-stack web architectures, software
            engineering, and applied artificial intelligence, our team builds digital systems
            engineered for reliability and measurable impact.
          </p>
        </div>

        {/* Engineering Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: duration.base,
                  delay: idx * 0.06,
                  ease: easing.standard,
                }}
                onMouseMove={handleSpotlight}
                className="spotlight-card surface-card surface-card-hover group p-6 sm:p-7 rounded-2xl hover:-translate-y-0.5"
              >
                <div className="relative z-10">
                  <div className="w-11 h-11 rounded-xl bg-[#2E6BFF]/10 border border-[#2E6BFF]/25 flex items-center justify-center text-[var(--accent-cyan)] mb-4 group-hover:scale-105 transition-transform duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2 tracking-tight group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Delivery Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: duration.base, ease: easing.standard }}
          className="mt-20"
        >
          <div className="text-center space-y-2 mb-10">
            <div className="text-xs uppercase tracking-[0.18em] font-mono text-[var(--accent-cyan)] font-semibold">
              Delivery Workflow
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
              How We Build &amp; Ship
            </h3>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="absolute top-8 left-[12.5%] right-[12.5%] h-[1px] glow-divider hidden lg:block pointer-events-none" />

            {processSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: duration.base, ease: easing.standard }}
                className="relative h-full flex flex-col p-5 rounded-2xl surface-card surface-card-hover group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold font-mono mb-4 border shrink-0"
                  style={{
                    backgroundColor: `${item.color}15`,
                    borderColor: `${item.color}40`,
                    color: item.color,
                  }}
                >
                  {item.step}
                </div>
                <h4 className="font-display text-sm font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed flex-1">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quality & Transparency Banner (Fixed relative container & auto-rotation) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: duration.base, ease: easing.standard }}
          onMouseEnter={() => setIsBadgePaused(true)}
          onMouseLeave={() => setIsBadgePaused(false)}
          className="mt-14 p-6 sm:p-8 rounded-3xl surface-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-[#2E6BFF]/15 border border-[#2E6BFF]/35 flex items-center justify-center text-[var(--accent)] shrink-0">
              <Shield className="w-6 h-6" />
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                Authentic Engineering &amp; Verified Foundations
              </h4>

              {/* Properly positioned relative wrapper so badges never leak outside */}
              <div className="relative mt-2 min-h-[2.75rem] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeBadge.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex items-start sm:items-center gap-2.5"
                  >
                    <ActiveBadgeIcon
                      className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0"
                      style={{ color: activeBadge.color }}
                    />
                    <div className="text-xs leading-relaxed">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {activeBadge.label}:
                      </span>{" "}
                      <span className="text-[var(--text-muted)]">{activeBadge.sub}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-2 mt-2">
                {trustBadges.map((b, i) => (
                  <button
                    type="button"
                    key={b.label}
                    onClick={() => setBadgeIdx(i)}
                    aria-label={`View guarantee: ${b.label}`}
                    aria-pressed={i === badgeIdx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === badgeIdx
                        ? "w-6 bg-[var(--accent)]"
                        : "w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <a
            href="#team"
            className="shrink-0 px-5 py-2.5 rounded-full text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 transition-colors"
          >
            Meet the Engineers &rarr;
          </a>
        </motion.div>
      </div>
    </section>
  );
}
