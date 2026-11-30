// src/components/TeamSection.tsx
"use client";

import React from "react";
import { Download, FileText } from "lucide-react";
import TeamMemberCard from "./TeamMemberCard";
import { teamMembers, TeamMember } from "@/data/team";

type TeamSectionProps = {
  onSelectMember: (member: TeamMember) => void;
};

export default function TeamSection({ onSelectMember }: TeamSectionProps) {
  return (
    <section
      id="team"
      className="relative py-20 sm:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold">
              03 / Leadership &amp; Engineers
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Specialized Engineering.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
                Unified Execution.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl leading-relaxed">
            Three dedicated engineers with complementary masteries spanning applied AI &amp; ML,
            distributed software systems, and modern full-stack web architecture.
          </p>
        </div>

        {/* 3-Member Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              index={index}
              onSelect={() => onSelectMember(member)}
            />
          ))}
        </div>

        {/* Unified Resumes Download Bar */}
        <div className="mt-12 p-6 sm:p-7 rounded-3xl surface-card flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-display text-base font-bold text-[var(--text-primary)] flex items-center justify-center md:justify-start gap-2">
              <FileText className="w-4 h-4 text-[var(--accent)]" />
              Official Team Resumes &amp; Credentials
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              Download original academic and engineering CVs for direct verification.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {teamMembers.map((member) => (
              <a
                key={member.id}
                href={member.resumeFile}
                download={member.resumeFileName}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 text-xs font-medium text-[var(--text-primary)] transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                <span>{member.name.split(" ")[0]} Resume (PDF)</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
