// src/components/ProfileModal.tsx
"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Download,
  Eye,
  ExternalLink,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Award,
  ShieldCheck,
  Sparkles,
  Layers,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { LinkedInIcon, GitHubIcon } from "@/components/icons/SocialIcons";
import { TeamMember } from "@/data/team";
import { easing, duration, springConfig } from "@/motion/tokens";
import { useToast } from "@/components/Toast";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

type ProfileModalProps = {
  member: TeamMember | null;
  onClose: () => void;
};

type ModalTab = "overview" | "skills" | "projects" | "experience";

export default function ProfileModal({ member, onClose }: ProfileModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>("overview");
  const [prevMemberId, setPrevMemberId] = useState<string | null>(null);
  const { showToast } = useToast();

  if (member && member.id !== prevMemberId) {
    setPrevMemberId(member.id);
    setActiveTab("overview");
  }

  useModalAccessibility(Boolean(member), onClose, modalRef);

  return (
    <AnimatePresence>
      {member && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: duration.micro, ease: easing.standard }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xl"
          />

          {/* Modal Window */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.95, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ ...springConfig }}
            className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-[var(--bg-modal)] border border-[var(--border-hairline)] rounded-t-3xl sm:rounded-3xl shadow-[var(--shadow-modal)] overflow-hidden z-10 safe-bottom"
          >
            {/* Mobile Sheet Drag Handle */}
            <div className="sm:hidden w-full pt-2 flex justify-center">
              <div className="sheet-drag-handle" />
            </div>

            {/* Header Bar */}
            <div className="sticky top-0 z-20 px-5 sm:px-6 py-3.5 sm:py-4 bg-[var(--bg-modal)]/95 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BrandLogo size="sm" showWordmark={false} showTagline={false} />
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#2E6BFF]/12 text-[var(--accent-cyan)] border border-[#2E6BFF]/30">
                  Team Founder
                </span>
                <span className="text-xs text-[var(--text-muted)] hidden sm:inline border-l border-[var(--border-hairline)] pl-2.5">
                  Verified Credentials
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6BFF]"
                aria-label="Close profile modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-8">
              {/* Top Identity */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-[var(--border-subtle)]">
                <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden shrink-0 border-2 border-[#2E6BFF]/40 shadow-[0_0_24px_rgba(46,107,255,0.2)] bg-[var(--bg-inset)]">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 128px, 144px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left space-y-2">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h2
                      id="profile-modal-title"
                      className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
                    >
                      {member.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 text-[11px] font-medium">
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  </div>

                  <div className="text-sm sm:text-base font-semibold text-[var(--accent-cyan)]">
                    {member.role}
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] italic leading-relaxed">
                    &ldquo;{member.headline}&rdquo;
                  </p>

                  {/* Contact & Socials */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
                    {member.links.linkedin && (
                      <a
                        href={member.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                      >
                        <LinkedInIcon className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                        <span>LinkedIn</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    )}

                    {member.links.github && (
                      <a
                        href={member.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </a>
                    )}

                    {member.contact?.email && (
                      <button
                        type="button"
                        onClick={() => {
                          if (member.contact?.email) {
                            navigator.clipboard.writeText(member.contact.email);
                            showToast(`Copied ${member.contact.email} to clipboard!`, "success");
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                        title="Click to copy email address"
                      >
                        <Mail className="w-3.5 h-3.5 text-amber-500" />
                        <span>{member.contact.email}</span>
                      </button>
                    )}

                    {member.contact?.phone && (
                      <a
                        href={`tel:${member.contact.phone.replace(/\s+/g, "")}`}
                        onClick={() => showToast(`Opening dial pad for ${member.name}...`, "info")}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-emerald-500/15 border border-[var(--border-hairline)] hover:border-emerald-500/40 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-500" />
                        <span>{member.contact.phone}</span>
                      </a>
                    )}
                  </div>

                  {/* Resume CTAs */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-3">
                    <a
                      href={member.resumeFile}
                      download={member.resumeFileName}
                      className="btn-electric btn-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resume ({member.resumeFileName.endsWith(".pdf") ? "PDF" : "DOCX"})</span>
                    </a>

                    <a
                      href={member.resumeViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-primary)] text-xs font-semibold transition-all"
                    >
                      <Eye className="w-4 h-4 text-[var(--accent-cyan)]" />
                      <span>View Resume in Browser</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Tab Navigation */}
              <div
                role="tablist"
                aria-label="Profile sections"
                className="flex items-center gap-1.5 p-1 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] overflow-x-auto scrollbar-hide"
              >
                {[
                  { id: "overview", label: "Overview & Bio" },
                  { id: "skills", label: `Skills Matrix (${member.allSkills.length})` },
                  { id: "projects", label: `Key Projects (${member.projects.length})` },
                  { id: "experience", label: "Experience & Education" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id as ModalTab)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      activeTab === tab.id
                        ? "bg-[#2E6BFF] text-white shadow-sm"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Panels */}
              {activeTab === "overview" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="space-y-2.5">
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-cyan)] flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Executive Summary
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-inset)] p-4 rounded-2xl border border-[var(--border-subtle)]">
                      {member.summary}
                    </p>
                  </div>

                  {member.strengths && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-cyan)] flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5" />
                        Core Engineering Strengths
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {member.strengths.map((str) => (
                          <span
                            key={str}
                            className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#2E6BFF]/10 text-[var(--text-primary)] border border-[#2E6BFF]/25"
                          >
                            {str}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-center">
                      <div className="text-lg font-bold text-[var(--text-primary)]">{member.allSkills.length}+</div>
                      <div className="text-[11px] text-[var(--text-muted)]">Documented Skills</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-center">
                      <div className="text-lg font-bold text-[var(--accent-cyan)]">{member.projects.length}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">Verified Projects</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-center">
                      <div className="text-lg font-bold text-emerald-500">{member.certifications.length}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">Certifications</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "skills" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-3"
                >
                  {member.skills.map((grp) => (
                    <div
                      key={grp.category}
                      className="p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] space-y-2.5"
                    >
                      <div className="text-xs font-bold text-[var(--text-primary)] flex items-center justify-between">
                        <span>{grp.category}</span>
                        <span className="text-[10px] font-mono text-[var(--accent-cyan)]">
                          {grp.items.length} skills
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#2E6BFF]/10 text-[var(--text-secondary)] border border-[#2E6BFF]/25"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "projects" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {member.projects.map((proj) => (
                    <div
                      key={proj.name}
                      className="p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-bold text-[var(--text-primary)] text-sm">
                          {proj.name}
                        </div>
                        {proj.subtitle && (
                          <div className="text-[11px] text-[var(--accent-cyan)] font-mono">
                            {proj.subtitle}
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--bg-pill)] text-[var(--text-muted)] border border-[var(--border-subtle)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "experience" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {member.experience.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-cyan)] flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5" />
                        Internship &amp; Experience
                      </h4>
                      <div className="space-y-3">
                        {member.experience.map((exp, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="font-bold text-[var(--text-primary)] text-sm">
                                {exp.title}
                              </div>
                              {exp.period && (
                                <span className="text-[11px] text-[var(--text-muted)] font-mono">
                                  {exp.period}
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-semibold text-[var(--accent)]">
                              {exp.org}
                            </div>
                            {exp.description && (
                              <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc list-inside">
                                {exp.description.map((point, pIdx) => (
                                  <li key={pIdx}>{point}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-cyan)] flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5" />
                      Education History
                    </h4>
                    <div className="space-y-2.5">
                      {member.education.map((edu, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <div className="text-sm font-semibold text-[var(--text-primary)]">
                              {edu.degree}
                            </div>
                            <div className="text-xs text-[var(--text-muted)]">
                              {edu.institution}
                            </div>
                          </div>
                          <div className="text-left sm:text-right">
                            {edu.period && (
                              <div className="text-xs font-mono text-[var(--text-secondary)]">
                                {edu.period}
                              </div>
                            )}
                            {edu.score && (
                              <div className="text-xs font-semibold text-[var(--accent-cyan)]">
                                {edu.score}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {member.certifications.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-cyan)] flex items-center gap-2">
                        <Award className="w-3.5 h-3.5" />
                        Verified Certifications
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {member.certifications.map((cert) => (
                          <div
                            key={cert}
                            className="px-3 py-1.5 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] flex items-center gap-1.5"
                          >
                            <Award className="w-3 h-3 text-[var(--accent)]" />
                            <span>{cert}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Footer Bar */}
            <div className="px-6 py-4 bg-[var(--bg-modal)] border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>NBS Tech Solutions &bull; Engineering Profile</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] text-[var(--text-primary)] font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
