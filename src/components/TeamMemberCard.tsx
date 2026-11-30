// src/components/TeamMemberCard.tsx
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal, Award } from "lucide-react";
import { TeamMember } from "@/data/team";
import { easing, duration } from "@/motion/tokens";

type TeamMemberCardProps = {
  member: TeamMember;
  index: number;
  onSelect: () => void;
};

const memberColors: Record<string, string> = {
  satish: "#A78BFA",
  bhovan: "#00D2FF",
  naveen: "#2E6BFF",
};

const primaryDomains: Record<string, string> = {
  satish: "AI Assistants, Gemini API & ML Pipelines",
  bhovan: "Full-Stack TypeScript, WebSockets & RAG",
  naveen: "Real-Time CRDT Collaboration, SaaS & DevOps",
};

export default function TeamMemberCard({ member, index, onSelect }: TeamMemberCardProps) {
  const color = memberColors[member.id] ?? "#2E6BFF";
  const flagshipProject = member.projects[0]?.name ?? "Full-Stack Systems";
  const topSkillGroups = member.skills.slice(0, 2);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: duration.base, delay: index * 0.08, ease: easing.standard }}
      className="group relative rounded-3xl surface-card surface-card-hover overflow-hidden flex flex-col justify-between"
    >
      {/* Accent Top Bar */}
      <div
        className="h-1 w-full"
        style={{ background: `linear-gradient(to right, ${color}, transparent)` }}
      />

      <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Avatar + Name */}
          <div className="flex items-center gap-4">
            <div
              className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 border-2"
              style={{ borderColor: `${color}60` }}
            >
              <Image
                src={member.avatar}
                alt={member.name}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-base font-bold text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
                {member.name}
              </h3>
              <p className="text-[11px] text-[var(--text-muted)] leading-snug mt-0.5 line-clamp-2">
                {member.role}
              </p>
            </div>
          </div>

          {/* Primary Specialty Focus */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
            <Terminal className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color }} />
            <div className="min-w-0">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-0.5">
                Core Specialty &bull; Lead on {flagshipProject}
              </div>
              <p className="text-xs font-medium text-[var(--text-secondary)] leading-snug">
                {primaryDomains[member.id] ?? member.headline}
              </p>
            </div>
          </div>

          {/* Verified Domain Stack */}
          <div className="space-y-2.5">
            {topSkillGroups.map((group) => (
              <div key={group.category} className="space-y-1">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-[var(--bg-pill)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Metrics + Action */}
        <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
          <div className="flex items-center gap-3.5">
            <div>
              <div className="text-sm font-bold text-[var(--text-primary)] stat-number">
                {member.allSkills.length}+
              </div>
              <div className="text-[10px] text-[var(--text-muted)]">Skills</div>
            </div>
            <div>
              <div className="text-sm font-bold stat-number" style={{ color }}>
                {member.projects.length}
              </div>
              <div className="text-[10px] text-[var(--text-muted)]">Projects</div>
            </div>
            <div className="flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
              <Award className="w-3.5 h-3.5" style={{ color }} />
              <span className="font-mono font-semibold text-[var(--text-primary)]">
                {member.certifications.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelect}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 transition-all"
          >
            <span>View Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" style={{ color }} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
