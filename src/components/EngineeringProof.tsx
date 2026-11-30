// src/components/EngineeringProof.tsx
"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Award, Briefcase, Globe, ShieldCheck, FlaskConical } from "lucide-react";

const verifiedMilestones = [
  {
    type: "Commercial Deployments",
    title: "Production Business & Portal Suite",
    org: "Sky Tuition Point, Seelam Groups & Client Portals",
    lead: "Kota Naveen",
    accent: "#2E6BFF",
    icon: Globe,
    summary:
      "Designed and deployed responsive commercial platforms with custom validation, authentication flows, and booking interfaces.",
    tags: ["HTML5 / CSS3", "JavaScript", "Responsive UI"],
  },
  {
    type: "Applied AI Internship",
    title: "Smart Campus AI Assistant & Automation",
    org: "HR Shark — Machine Learning Internship",
    lead: "Satish Reddy",
    accent: "#A78BFA",
    icon: Briefcase,
    summary:
      "Built an interactive campus support assistant using Python, Streamlit, Google Gemini AI, and n8n workflow automation.",
    tags: ["Google Gemini AI", "n8n", "Streamlit"],
  },
  {
    type: "Full-Stack & ML Training",
    title: "Structured Industry Internships",
    org: "InternCourse & Slash Mark IT Solutions",
    lead: "Kokkiligadda Bhovan Chandra",
    accent: "#00D2FF",
    icon: Briefcase,
    summary:
      "Completed 8-week full-stack engineering training alongside virtual ML pipeline engineering and RAG architecture studies.",
    tags: ["Full-Stack", "Machine Learning", "RAG"],
  },
  {
    type: "Frontend & Web Internships",
    title: "120-Hour Intensive & Live Web Builds",
    org: "BIST Technologies, Cognifyz, APP TECH INFO & Sysslan",
    lead: "Kota Naveen",
    accent: "#10B981",
    icon: Briefcase,
    summary:
      "Built and tested responsive web components and full-stack modules across four structured industry development internships.",
    tags: ["React", "Frontend Systems", "Testing"],
  },
  {
    type: "ML Research & Cloud Certs",
    title: "Verified Technical Certifications",
    org: "AWS, IBM, Cisco, Infosys & Skillfied Mentor",
    lead: "All Founders",
    accent: "#F59E0B",
    icon: Award,
    summary:
      "Backed by AWS Certified Developer – Associate, IBM AI & RAG certificates, Cisco Python Foundations, and Skillfied Mentor ML research.",
    tags: ["AWS Developer", "IBM RAG", "Cisco AI"],
  },
  {
    type: "Production Quality",
    title: "End-to-End & Load Verification",
    org: "LogicVeda — Monorepo Engineering",
    lead: "Kota Naveen",
    accent: "#38BDF8",
    icon: FlaskConical,
    summary:
      "Engineered CI/CD pipelines with Docker containerization, Playwright browser testing, and k6 load verification.",
    tags: ["Playwright", "k6 Load Test", "Docker CI/CD"],
  },
];

export default function EngineeringProof() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section
      id="proof"
      className="relative py-20 sm:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Accessible Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>05 / Verified Track Record</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Documented{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
                Milestones &amp; Proof
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Every milestone below is backed directly by verified resumes, completed internships,
              cloud certifications, and deployed systems.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll milestones left"
              className="p-2.5 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll milestones right"
              className="p-2.5 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Snap-Scroll Carousel (works seamlessly with wheel, touch, keyboard, and arrow buttons) */}
        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="Verified Engineering Milestones"
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF] rounded-2xl"
        >
          {verifiedMilestones.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="w-[300px] sm:w-[350px] shrink-0 snap-start p-6 rounded-3xl surface-card flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold border"
                      style={{
                        color: item.accent,
                        borderColor: `${item.accent}40`,
                        backgroundColor: `${item.accent}12`,
                      }}
                    >
                      {item.type}
                    </span>
                    <Icon className="w-4 h-4 shrink-0" style={{ color: item.accent }} />
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)] leading-snug">
                      {item.title}
                    </h3>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-1">
                      {item.org}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--bg-pill)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] font-mono">
                    Verified Lead: <span className="text-[var(--text-primary)] font-semibold">{item.lead}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
