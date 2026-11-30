// src/components/TechStackMarquee.tsx
"use client";

import React, { useState } from "react";
import { Layers, Info } from "lucide-react";

type TechItem = {
  name: string;
  code: string;
  color: string;
  category: "Frontend" | "Backend" | "AI/ML" | "DevOps" | "Tools";
  proficiency: "Expert" | "Proficient" | "Familiar";
  usage: string;
};

const techStack: TechItem[] = [
  // Frontend
  { name: "React 18", code: "Re", color: "#61DAFB", category: "Frontend", proficiency: "Expert", usage: "Primary SPA architecture for web platforms" },
  { name: "Next.js", code: "Nx", color: "#38BDF8", category: "Frontend", proficiency: "Expert", usage: "Full-stack React framework with App Router" },
  { name: "TypeScript", code: "TS", color: "#3178C6", category: "Frontend", proficiency: "Proficient", usage: "End-to-end type safety across web & APIs" },
  { name: "Tailwind CSS", code: "TW", color: "#06B6D4", category: "Frontend", proficiency: "Expert", usage: "Utility-first design systems and responsive UI" },
  { name: "Three.js", code: "3D", color: "#A78BFA", category: "Frontend", proficiency: "Familiar", usage: "Interactive 3D elements built for SkillTrix LMS" },
  { name: "Framer Motion", code: "FM", color: "#EC4899", category: "Frontend", proficiency: "Proficient", usage: "Purposeful micro-interactions & transitions" },
  // Backend
  { name: "Node.js", code: "Nd", color: "#22C55E", category: "Backend", proficiency: "Expert", usage: "Event-driven JavaScript runtime for backend APIs" },
  { name: "Express.js", code: "Ex", color: "#94A3B8", category: "Backend", proficiency: "Expert", usage: "RESTful API routing and middleware pipelines" },
  { name: "Flask", code: "Fl", color: "#38BDF8", category: "Backend", proficiency: "Expert", usage: "Python API backend for MailForge & ResumeAI Pro" },
  { name: "Socket.io", code: "WS", color: "#F59E0B", category: "Backend", proficiency: "Proficient", usage: "Bidirectional real-time collaboration sync" },
  { name: "MongoDB", code: "Mg", color: "#10B981", category: "Backend", proficiency: "Proficient", usage: "Document storage for LogicVeda collaboration data" },
  { name: "Redis", code: "Rd", color: "#EF4444", category: "Backend", proficiency: "Proficient", usage: "In-memory pub/sub cache and Celery broker" },
  { name: "MySQL", code: "My", color: "#0EA5E9", category: "Backend", proficiency: "Proficient", usage: "Relational persistence for MailForge SaaS" },
  { name: "Supabase", code: "Sb", color: "#34D399", category: "Backend", proficiency: "Familiar", usage: "Postgres + Auth layer powering SkillTrix LMS" },
  // AI/ML
  { name: "Python", code: "Py", color: "#3B82F6", category: "AI/ML", proficiency: "Expert", usage: "Core backend language for AI, ML, and automation" },
  { name: "Google Gemini", code: "Gm", color: "#60A5FA", category: "AI/ML", proficiency: "Expert", usage: "LLM integration for conversational AI assistants" },
  { name: "OpenAI GPT-4o", code: "AI", color: "#10B981", category: "AI/ML", proficiency: "Proficient", usage: "Automated email copy generation in MailForge Pro" },
  { name: "Streamlit", code: "St", color: "#F43F5E", category: "AI/ML", proficiency: "Proficient", usage: "Rapid Python interfaces for AI & ML prototypes" },
  { name: "Scikit-learn", code: "SK", color: "#FB923C", category: "AI/ML", proficiency: "Proficient", usage: "Supervised predictive modeling & evaluation" },
  { name: "NLTK / spaCy", code: "NL", color: "#00D2FF", category: "AI/ML", proficiency: "Familiar", usage: "NLP parsing and keyword scoring in ResumeAI Pro" },
  // DevOps
  { name: "Docker", code: "Dk", color: "#0EA5E9", category: "DevOps", proficiency: "Expert", usage: "Containerized production deployment & parity" },
  { name: "CI/CD Pipelines", code: "CI", color: "#8B5CF6", category: "DevOps", proficiency: "Proficient", usage: "Automated testing and deployment workflows" },
  { name: "AWS", code: "AW", color: "#F59E0B", category: "DevOps", proficiency: "Familiar", usage: "Cloud infrastructure (AWS Certified Developer)" },
  { name: "Vercel", code: "Vc", color: "#94A3B8", category: "DevOps", proficiency: "Proficient", usage: "Zero-config edge hosting for Next.js apps" },
  // Tools
  { name: "n8n", code: "n8", color: "#F43F5E", category: "Tools", proficiency: "Expert", usage: "Automated multi-step workflows and webhooks" },
  { name: "Git / GitHub", code: "Gt", color: "#F97316", category: "Tools", proficiency: "Expert", usage: "Version control and team code review" },
  { name: "Yjs CRDT", code: "Yj", color: "#2E6BFF", category: "Tools", proficiency: "Proficient", usage: "Conflict-free collaborative editing in LogicVeda" },
  { name: "Playwright", code: "PW", color: "#22C55E", category: "Tools", proficiency: "Familiar", usage: "End-to-end automated browser test suites" },
  { name: "Celery", code: "Ce", color: "#84CC16", category: "Tools", proficiency: "Proficient", usage: "Distributed asynchronous task workers" },
  { name: "Razorpay", code: "Rz", color: "#3B82F6", category: "Tools", proficiency: "Familiar", usage: "Integrated checkout processing for SkillTrix" },
];

const filterCategories = ["All", "Frontend", "Backend", "AI/ML", "DevOps", "Tools"] as const;
type FilterCategory = (typeof filterCategories)[number];

const proficiencyColors: Record<TechItem["proficiency"], string> = {
  Expert: "#10B981",
  Proficient: "#2E6BFF",
  Familiar: "#F59E0B",
};

function TechChip({
  item,
  isSelected,
  onInspect,
}: {
  item: TechItem;
  isSelected: boolean;
  onInspect: (item: TechItem) => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={() => onInspect(item)}
      onFocus={() => onInspect(item)}
      onClick={() => onInspect(item)}
      className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border transition-all duration-200 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF] ${
        isSelected
          ? "bg-[#2E6BFF]/12 border-[#2E6BFF]/50 shadow-sm"
          : "bg-[var(--bg-surface)] border-[var(--border-hairline)] hover:border-[#2E6BFF]/40"
      }`}
    >
      <span
        className="w-7 h-7 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold shrink-0 border"
        style={{
          color: item.color,
          backgroundColor: `${item.color}16`,
          borderColor: `${item.color}35`,
        }}
        aria-hidden="true"
      >
        {item.code}
      </span>
      <div>
        <div className="text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap">
          {item.name}
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: proficiencyColors[item.proficiency] }}
          />
          <span
            className="text-[9.5px] font-mono uppercase tracking-wider"
            style={{ color: proficiencyColors[item.proficiency] }}
          >
            {item.proficiency}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function TechStackMarquee() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [inspected, setInspected] = useState<TechItem>(techStack[0]);

  const filtered =
    activeFilter === "All"
      ? techStack
      : techStack.filter((t) => t.category === activeFilter);

  const row1 = techStack.filter((_, i) => i % 2 === 0);
  const row2 = techStack.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="tech-stack"
      className="relative py-20 sm:py-28 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold">
            06 / Technology Ecosystem
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            Tools &amp; Frameworks We{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
              Ship With
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto">
            {techStack.length} production technologies across frontend, backend, applied AI, and
            DevOps. Hover or select any chip below to inspect usage.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            className="flex items-center gap-2 mx-auto justify-center min-w-max sm:min-w-0 sm:flex-wrap"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(cat)}
                  className={`flex items-center gap-1.5 shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                    isActive
                      ? "btn-electric"
                      : "bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-hairline)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat === "All" && <Layers className="w-3 h-3" />}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Show 2 smooth marquee rows for "All", and a clean static grid for filtered views */}
      {activeFilter === "All" ? (
        <div className="relative mt-10 space-y-3.5">
          {[
            { items: row1, reverse: false },
            { items: row2, reverse: true },
          ].map((row, rowIdx) => (
            <div key={rowIdx} className="marquee-row overflow-hidden">
              <div
                className={`flex gap-3 w-max ${
                  row.reverse ? "animate-marquee-reverse" : "animate-marquee"
                }`}
              >
                {[...row.items, ...row.items].map((item, idx) => (
                  <TechChip
                    key={`${item.name}-${idx}`}
                    item={item}
                    isSelected={inspected.name === item.name}
                    onInspect={setInspected}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Edge fades matching active theme */}
          <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent pointer-events-none z-10" />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filtered.map((item) => (
              <div
                key={item.name}
                onMouseEnter={() => setInspected(item)}
                className="p-4 rounded-2xl surface-card flex items-start gap-3"
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold shrink-0 border"
                  style={{
                    color: item.color,
                    backgroundColor: `${item.color}16`,
                    borderColor: `${item.color}35`,
                  }}
                >
                  {item.code}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[var(--text-primary)]">
                      {item.name}
                    </span>
                    <span
                      className="text-[10px] font-mono uppercase"
                      style={{ color: proficiencyColors[item.proficiency] }}
                    >
                      {item.proficiency}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                    {item.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Non-Clipped Live Inspector Bar */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="p-3.5 sm:px-5 rounded-2xl surface-card flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Info className="w-4 h-4 text-[var(--accent-cyan)] shrink-0" />
            <div className="text-xs leading-snug">
              <span className="font-bold text-[var(--text-primary)]">{inspected.name}:</span>{" "}
              <span className="text-[var(--text-secondary)]">{inspected.usage}</span>
            </div>
          </div>

          <span
            className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold border shrink-0"
            style={{
              color: proficiencyColors[inspected.proficiency],
              borderColor: `${proficiencyColors[inspected.proficiency]}40`,
              backgroundColor: `${proficiencyColors[inspected.proficiency]}12`,
            }}
          >
            {inspected.proficiency} &bull; {inspected.category}
          </span>
        </div>
      </div>
    </section>
  );
}
