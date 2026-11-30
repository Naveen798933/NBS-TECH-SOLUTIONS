// src/components/ProDeveloperPromptStudio.tsx
"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  Copy,
  Check,
  Download,
  MessageCircle,
  ArrowRight,
  Code2,
  Terminal,
  Cpu,
  Layers,
  Zap,
  ShieldCheck,
  UserCheck,
  FileText,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useToast } from "@/components/Toast";
import { easing, duration, springConfig } from "@/motion/tokens";
import { teamMembers } from "@/data/team";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

export type ContactPrefillPayload = {
  serviceId: "web-dev" | "software-dev" | "ai-ml" | "full-stack" | "automation" | "business-site";
  budgetIndex: number;
  brief: string;
};

type Archetype = {
  id: string;
  name: string;
  badge: string;
  icon: typeof Code2;
  contactServiceId: ContactPrefillPayload["serviceId"];
  defaultBudgetIdx: number;
  description: string;
  defaultStack: string[];
  defaultFeatures: string[];
  estimatedWeeks: string;
  lead: "naveen" | "satish" | "bhovan";
};

const ARCHETYPES: Archetype[] = [
  {
    id: "ai-rag-agent",
    name: "AI Agent & RAG Intelligence System",
    badge: "Most Requested",
    icon: Cpu,
    contactServiceId: "ai-ml",
    defaultBudgetIdx: 2,
    description:
      "Autonomous AI assistants, document retrieval (RAG), and structured LLM pipelines integrated into your product.",
    defaultStack: ["Next.js", "Python / FastAPI", "Gemini / OpenAI API", "PostgreSQL / pgvector", "Tailwind CSS"],
    defaultFeatures: [
      "Vector Embeddings & Semantic Search",
      "Streaming LLM Responses",
      "Role-Based Access Control (RBAC)",
      "Audit Logging & Analytics Telemetry",
    ],
    estimatedWeeks: "2–4 Weeks",
    lead: "satish",
  },
  {
    id: "fullstack-saas",
    name: "Multi-Tenant SaaS Platform",
    badge: "Full-Stack",
    icon: Layers,
    contactServiceId: "full-stack",
    defaultBudgetIdx: 2,
    description:
      "Scalable cloud application with authentication, subscription billing, analytics dashboards, and automated workflows.",
    defaultStack: ["Next.js", "TypeScript", "PostgreSQL", "Node.js / Express", "Razorpay", "Tailwind CSS"],
    defaultFeatures: [
      "Role-Based Access Control (RBAC)",
      "Subscription Billing Engine",
      "Audit Logging & Analytics Telemetry",
      "Responsive Dark/Light UI",
    ],
    estimatedWeeks: "3–5 Weeks",
    lead: "bhovan",
  },
  {
    id: "realtime-collab",
    name: "Real-Time Collaboration & Dispatch Hub",
    badge: "High Performance",
    icon: Zap,
    contactServiceId: "full-stack",
    defaultBudgetIdx: 2,
    description:
      "Low-latency bidirectional WebSocket engine, live document sync, presence indicators, and real-time operational updates.",
    defaultStack: ["Next.js", "Socket.io / WebSockets", "Yjs CRDT", "Redis", "Docker", "TypeScript"],
    defaultFeatures: [
      "Low-Latency State Synchronization",
      "Live User Presence & Collaboration",
      "Optimistic UI Updates",
      "Automated CI/CD & Containerization",
    ],
    estimatedWeeks: "3–4 Weeks",
    lead: "naveen",
  },
  {
    id: "enterprise-portal",
    name: "Business Portal, LMS or Operations Suite",
    badge: "Operations",
    icon: ShieldCheck,
    contactServiceId: "business-site",
    defaultBudgetIdx: 1,
    description:
      "Internal operations portal, LMS platform, booking system, or commercial dashboard built for operational clarity.",
    defaultStack: ["Next.js", "TypeScript", "Supabase", "Razorpay", "Tailwind CSS"],
    defaultFeatures: [
      "Granular Permission Matrix",
      "Automated Reports & Exports",
      "Responsive Dark/Light UI",
      "SEO & Social Metadata Setup",
    ],
    estimatedWeeks: "2–3 Weeks",
    lead: "bhovan",
  },
  {
    id: "custom-mvp",
    name: "Custom Startup MVP & Launch Site",
    badge: "Rapid Launch",
    icon: Sparkles,
    contactServiceId: "web-dev",
    defaultBudgetIdx: 1,
    description:
      "Conversion-focused web application or interactive MVP crafted to validate your market rapidly with clean engineering.",
    defaultStack: ["Next.js", "TypeScript", "Supabase", "Framer Motion", "Tailwind CSS"],
    defaultFeatures: [
      "Responsive Dark/Light UI",
      "Integrated Lead & Inquiry Funnel",
      "SEO & Social Metadata Setup",
      "Automated CI/CD & Containerization",
    ],
    estimatedWeeks: "1–3 Weeks",
    lead: "naveen",
  },
];

const AVAILABLE_TECH = [
  "Next.js",
  "React 18",
  "TypeScript",
  "Tailwind CSS",
  "Python / FastAPI",
  "Node.js / Express",
  "PostgreSQL / pgvector",
  "Supabase",
  "MongoDB",
  "Redis",
  "Docker",
  "Gemini / OpenAI API",
  "Socket.io / WebSockets",
  "Yjs CRDT",
  "n8n Workflows",
  "Razorpay",
  "Framer Motion",
];

const AVAILABLE_MODULES = [
  "Role-Based Access Control (RBAC)",
  "Streaming LLM Responses",
  "Vector Embeddings & Semantic Search",
  "Low-Latency State Synchronization",
  "Subscription Billing Engine",
  "Live User Presence & Collaboration",
  "Granular Permission Matrix",
  "Automated CI/CD & Containerization",
  "Responsive Dark/Light UI",
  "Optimistic UI Updates",
  "Audit Logging & Analytics Telemetry",
  "Automated Reports & Exports",
  "Integrated Lead & Inquiry Funnel",
  "SEO & Social Metadata Setup",
];

const PROMPT_PRESETS = [
  {
    title: "AI Healthcare Query & Triage",
    prompt:
      "Build an AI-powered healthcare query and triage portal with patient intake automation and Gemini/RAG lookup.",
  },
  {
    title: "Multiplayer Workspace & Kanban",
    prompt:
      "Architect a real-time collaborative workspace with live presence, WebSocket state sync, and structured exports.",
  },
  {
    title: "Automated Workflow & Email Hub",
    prompt:
      "Create an automation hub integrating n8n / Celery queues, AI content generation, and delivery analytics.",
  },
];

const BUDGET_BRACKETS = [
  { index: 0, label: "Starter (₹20,000)" },
  { index: 1, label: "MVP Sprint (₹50,000)" },
  { index: 2, label: "Growth Build (₹1,00,000)" },
  { index: 3, label: "Scale Platform (₹2,50,000)" },
  { index: 4, label: "Enterprise (₹5,00,000+)" },
];

const leadColors: Record<string, string> = {
  naveen: "#2E6BFF",
  satish: "#A78BFA",
  bhovan: "#00D2FF",
};

type ProDeveloperPromptStudioProps = {
  isOpen: boolean;
  onClose: () => void;
  onApplyScope?: (payload: ContactPrefillPayload) => void;
};

export default function ProDeveloperPromptStudio({
  isOpen,
  onClose,
  onApplyScope,
}: ProDeveloperPromptStudioProps) {
  const { showToast } = useToast();
  const modalRef = useRef<HTMLDivElement>(null);

  const [selectedArchetypeId, setSelectedArchetypeId] = useState<string>("ai-rag-agent");
  const [selectedTech, setSelectedTech] = useState<string[]>(ARCHETYPES[0].defaultStack);
  const [selectedModules, setSelectedModules] = useState<string[]>(ARCHETYPES[0].defaultFeatures);
  const [customVision, setCustomVision] = useState<string>("");
  const [budgetIndex, setBudgetIndex] = useState<number>(ARCHETYPES[0].defaultBudgetIdx);
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"configure" | "preview">("configure");
  const [previewFormat, setPreviewFormat] = useState<"brief" | "spec">("brief");

  useModalAccessibility(isOpen, onClose, modalRef);

  const archetype = useMemo(
    () => ARCHETYPES.find((a) => a.id === selectedArchetypeId) ?? ARCHETYPES[0],
    [selectedArchetypeId]
  );

  const matchedLead = useMemo(() => {
    const member = teamMembers.find((m) => m.id === archetype.lead) ?? teamMembers[0];
    return {
      member,
      color: leadColors[member.id] ?? "#2E6BFF",
    };
  }, [archetype.lead]);

  const budgetLabel =
    BUDGET_BRACKETS.find((b) => b.index === budgetIndex)?.label ?? BUDGET_BRACKETS[1].label;

  const handleSelectArchetype = (arc: Archetype) => {
    setSelectedArchetypeId(arc.id);
    setSelectedTech(arc.defaultStack);
    setSelectedModules(arc.defaultFeatures);
    setBudgetIndex(arc.defaultBudgetIdx);
  };

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const generatedSpec = useMemo(() => {
    const visionText = customVision.trim() || archetype.description;
    const techList = selectedTech.join(", ") || "Recommended by NBS Engineering";
    const modulesList = selectedModules.map((m) => `  - ${m}`).join("\n");

    return `# NBS TECH SOLUTIONS — PROJECT SCOPE & ARCHITECTURE BRIEF

## Overview
- **Project Archetype:** ${archetype.name}
- **Goal / Vision:** ${visionText}
- **Estimated Sprint:** ${archetype.estimatedWeeks}
- **Target Investment:** ${budgetLabel}
- **Recommended Lead:** ${matchedLead.member.name} (${matchedLead.member.role})

## Proposed Technology Stack
${techList}

## Core Deliverables & Capabilities
${modulesList || "  - Custom requirement discovery"}

## Delivery Milestones
1. Discovery, Scope Lock & Schema Design
2. Core Backend / AI Pipeline & Frontend Modules
3. QA, Accessibility, Performance & Cloud Deployment
4. Documentation & Founder Handover
`;
  }, [archetype, selectedTech, selectedModules, customVision, budgetLabel, matchedLead]);

  const compactBrief = useMemo(() => {
    const visionText = customVision.trim() || archetype.description;
    return `Project Type: ${archetype.name}\nEstimated Timeline: ${archetype.estimatedWeeks}\nVision: ${visionText}\nPreferred Stack: ${selectedTech.slice(0, 6).join(", ")}\nKey Deliverables: ${selectedModules.slice(0, 5).join(", ")}`;
  }, [archetype, customVision, selectedTech, selectedModules]);

  const handleCopySpec = () => {
    navigator.clipboard.writeText(generatedSpec);
    setIsCopied(true);
    showToast("Scope specification copied to clipboard!", "success");

    try {
      confetti({
        particleCount: 32,
        spread: 55,
        origin: { y: 0.8 },
        colors: ["#2E6BFF", "#00D2FF", "#10B981", "#A78BFA"],
      });
    } catch {
      // Safe fallback
    }

    setTimeout(() => setIsCopied(false), 2400);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hi NBS Tech Solutions, I scoped a project in your Studio:\n\n` +
        `*Type:* ${archetype.name}\n` +
        `*Timeline:* ${archetype.estimatedWeeks}\n` +
        `*Budget:* ${budgetLabel}\n` +
        `*Stack:* ${selectedTech.slice(0, 5).join(", ")}\n` +
        `*Vision:* ${customVision.trim() || archetype.description}\n\n` +
        `Matched Lead: ${matchedLead.member.name}`
    );
    window.open(`https://wa.me/917989335763?text=${text}`, "_blank");
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([generatedSpec], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${archetype.id}-scope.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Downloaded project scope (.md)", "success");
  };

  const handleApplyToContact = () => {
    if (onApplyScope) {
      onApplyScope({
        serviceId: archetype.contactServiceId,
        budgetIndex,
        brief: compactBrief,
      });
    } else {
      onClose();
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="scope-studio-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.micro, ease: easing.standard }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xl"
          />

          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ ...springConfig }}
            className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-[var(--bg-modal)] border border-[var(--border-hairline)] rounded-t-3xl sm:rounded-3xl shadow-[var(--shadow-modal)] overflow-hidden z-10"
          >
            {/* Mobile Sheet Handle */}
            <div className="sm:hidden w-full pt-2 flex justify-center">
              <div className="sheet-drag-handle" />
            </div>

            {/* Header Bar */}
            <div className="px-5 sm:px-7 py-3.5 sm:py-4 bg-[var(--bg-modal)]/95 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#2E6BFF] to-[#00D2FF] flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="scope-studio-title"
                    className="font-display text-sm sm:text-base font-bold tracking-tight text-[var(--text-primary)] truncate"
                  >
                    Interactive Scope &amp; Spec Studio
                  </h2>
                  <p className="text-[11px] text-[var(--text-muted)] hidden sm:block">
                    Configure stack &amp; deliverables, preview timeline, and pre-fill your inquiry.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center p-1 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => setActiveTab("configure")}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      activeTab === "configure"
                        ? "bg-[#2E6BFF] text-white"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Configure
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("preview")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      activeTab === "preview"
                        ? "bg-[#2E6BFF] text-white"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <FileText className="w-3 h-3" />
                    <span>Summary ({selectedTech.length + selectedModules.length})</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Close Scope Studio"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-5 sm:px-8 py-5 sm:py-6 space-y-6 flex-1">
              {activeTab === "configure" ? (
                <>
                  {/* 1. Project Archetype */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#2E6BFF]" />
                        1. Select Project Type
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        Est. {archetype.estimatedWeeks}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {ARCHETYPES.map((arc) => {
                        const isSelected = arc.id === selectedArchetypeId;
                        const Icon = arc.icon;
                        return (
                          <button
                            key={arc.id}
                            type="button"
                            onClick={() => handleSelectArchetype(arc)}
                            className={`text-left p-3.5 rounded-2xl border transition-all ${
                              isSelected
                                ? "bg-[#2E6BFF]/12 border-[#2E6BFF] ring-1 ring-[#2E6BFF]/40"
                                : "bg-[var(--bg-inset)] hover:bg-[var(--bg-pill)] border-[var(--border-subtle)]"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div
                                className={`p-2 rounded-xl border ${
                                  isSelected
                                    ? "bg-[#2E6BFF] text-white border-transparent"
                                    : "bg-[var(--bg-modal)] text-[var(--text-muted)] border-[var(--border-subtle)]"
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </div>
                              <span className="px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider bg-[var(--bg-pill)] text-[var(--accent-cyan)] border border-[var(--border-subtle)]">
                                {arc.badge}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-[var(--text-primary)]">{arc.name}</div>
                            <p className="text-[11px] text-[var(--text-muted)] mt-1 line-clamp-2 leading-relaxed">
                              {arc.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Vision */}
                  <div className="space-y-2.5">
                    <label
                      htmlFor="studio-vision"
                      className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--text-primary)] flex items-center gap-1.5"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
                      2. Describe Your Goal (Optional)
                    </label>

                    <textarea
                      id="studio-vision"
                      value={customVision}
                      onChange={(e) => setCustomVision(e.target.value)}
                      placeholder="Describe what you want to build, target users, or key integrations..."
                      rows={3}
                      className="input-field w-full px-4 py-3 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-all resize-none"
                    />

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-mono text-[var(--text-muted)] mr-1">
                        Try preset:
                      </span>
                      {PROMPT_PRESETS.map((preset) => (
                        <button
                          key={preset.title}
                          type="button"
                          onClick={() => setCustomVision(preset.prompt)}
                          className="px-2.5 py-1 rounded-lg text-[10.5px] font-medium bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors"
                        >
                          {preset.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 3. Tech Stack */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        3. Preferred Technology Stack
                      </span>
                      <span className="text-[11px] font-mono text-[var(--accent-cyan)]">
                        {selectedTech.length} selected
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {AVAILABLE_TECH.map((tech) => {
                        const active = selectedTech.includes(tech);
                        return (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => toggleTech(tech)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                              active
                                ? "btn-electric"
                                : "bg-[var(--bg-inset)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]"
                            }`}
                          >
                            {active && <Check className="w-3 h-3" />}
                            <span>{tech}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Capabilities */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase font-mono tracking-wider font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400" />
                        4. Required Capabilities
                      </span>
                      <span className="text-[11px] font-mono text-amber-500">
                        {selectedModules.length} active
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {AVAILABLE_MODULES.map((mod) => {
                        const checked = selectedModules.includes(mod);
                        return (
                          <button
                            key={mod}
                            type="button"
                            onClick={() => toggleModule(mod)}
                            className={`flex items-center gap-2.5 p-2.5 rounded-xl text-left text-xs border transition-all ${
                              checked
                                ? "bg-[var(--bg-pill-hover)] border-[var(--border-strong)] text-[var(--text-primary)]"
                                : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border ${
                                checked
                                  ? "bg-emerald-500 border-emerald-400 text-white"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-modal)]"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span className="leading-snug">{mod}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 5. Budget & Matched Lead */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] space-y-1.5">
                      <label
                        htmlFor="studio-budget"
                        className="block text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]"
                      >
                        Estimated Investment Tier
                      </label>
                      <select
                        id="studio-budget"
                        value={budgetIndex}
                        onChange={(e) => setBudgetIndex(Number(e.target.value))}
                        className="w-full bg-[var(--bg-modal)] border border-[var(--border-hairline)] rounded-xl px-3 py-2 text-xs font-semibold text-[var(--text-primary)] outline-none focus:border-[#2E6BFF]"
                      >
                        {BUDGET_BRACKETS.map((b) => (
                          <option key={b.index} value={b.index}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                          Recommended NBS Lead
                        </span>
                        <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5 flex items-center gap-1.5 truncate">
                          <UserCheck className="w-3.5 h-3.5 shrink-0" style={{ color: matchedLead.color }} />
                          <span className="truncate">{matchedLead.member.name}</span>
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] truncate">
                          {matchedLead.member.contact?.phone || matchedLead.member.contact?.email}
                        </div>
                      </div>
                      <span
                        className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg border shrink-0"
                        style={{
                          color: matchedLead.color,
                          borderColor: `${matchedLead.color}40`,
                          backgroundColor: `${matchedLead.color}15`,
                        }}
                      >
                        {archetype.estimatedWeeks}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewFormat("brief")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                          previewFormat === "brief"
                            ? "bg-[#2E6BFF]/15 border-[#2E6BFF]/40 text-[var(--accent)]"
                            : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        Client Brief View
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewFormat("spec")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                          previewFormat === "spec"
                            ? "bg-[#2E6BFF]/15 border-[#2E6BFF]/40 text-[var(--accent)]"
                            : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Markdown Spec</span>
                      </button>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/25">
                      Ready to Send
                    </span>
                  </div>

                  {previewFormat === "brief" ? (
                    <div className="p-5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-3 rounded-xl bg-[var(--bg-modal)] border border-[var(--border-subtle)]">
                          <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Project Type</div>
                          <div className="text-xs font-bold text-[var(--text-primary)] mt-1">{archetype.name}</div>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--bg-modal)] border border-[var(--border-subtle)]">
                          <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Est. Timeline</div>
                          <div className="text-xs font-bold text-[var(--accent-cyan)] mt-1">{archetype.estimatedWeeks}</div>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--bg-modal)] border border-[var(--border-subtle)]">
                          <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Budget Bracket</div>
                          <div className="text-xs font-bold text-emerald-500 mt-1">{budgetLabel}</div>
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1">Vision</div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                          {customVision.trim() || archetype.description}
                        </p>
                      </div>

                      <div>
                        <div className="text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">Stack</div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedTech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[#2E6BFF]/10 text-[var(--text-primary)] border border-[#2E6BFF]/25"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-[11px] font-mono uppercase text-[var(--text-muted)] mb-1.5">
                          Capabilities ({selectedModules.length})
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[var(--text-secondary)]">
                          {selectedModules.map((m) => (
                            <li key={m} className="flex items-center gap-1.5">
                              <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] p-4 sm:p-5 overflow-x-auto">
                      <pre className="text-xs font-mono text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">
                        {generatedSpec}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-5 sm:px-8 py-3.5 sm:py-4 bg-[var(--bg-modal)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5 safe-bottom">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-primary)] text-xs font-semibold transition-colors"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{isCopied ? "Copied" : "Copy Spec"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  className="hidden sm:flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export .md</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-500 text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Brief</span>
                </button>

                <button
                  type="button"
                  onClick={handleApplyToContact}
                  className="btn-electric btn-shimmer flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold"
                >
                  <span>Pre-fill Project Inquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
