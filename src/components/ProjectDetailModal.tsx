// src/components/ProjectDetailModal.tsx
"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  Cpu,
  CheckCircle2,
  User,
  Zap,
  Clock,
  Archive,
  Send,
  Layers,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { Project, ProjectStatus } from "@/data/projects";
import { TeamMember, teamMembers } from "@/data/team";
import { easing, duration, springConfig } from "@/motion/tokens";
import { useModalAccessibility } from "@/hooks/useModalAccessibility";

type ProjectDetailModalProps = {
  project: Project | null;
  onClose: () => void;
  onSelectMember: (member: TeamMember) => void;
  onDiscussSimilar: (project: Project) => void;
};

const statusConfig: Record<ProjectStatus, { color: string; icon: typeof Zap }> = {
  Live: { color: "#10B981", icon: Zap },
  "In Development": { color: "#F59E0B", icon: Clock },
  Completed: { color: "#8B93A7", icon: Archive },
};

export default function ProjectDetailModal({
  project,
  onClose,
  onSelectMember,
  onDiscussSimilar,
}: ProjectDetailModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useModalAccessibility(Boolean(project), onClose, modalRef);

  const author = project ? teamMembers.find((m) => m.id === project.authorId) : undefined;
  const statusMeta = project ? statusConfig[project.status] : statusConfig.Live;
  const StatusIcon = statusMeta.icon;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
            initial={{ opacity: 0, scale: 0.95, y: 36 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 24 }}
            transition={{ ...springConfig }}
            className="relative w-full max-w-3xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-[var(--bg-modal)] border border-[var(--border-hairline)] rounded-t-3xl sm:rounded-3xl shadow-[var(--shadow-modal)] overflow-hidden z-10 safe-bottom"
          >
            {/* Mobile Sheet Handle */}
            <div className="sm:hidden w-full pt-2 flex justify-center">
              <div className="sheet-drag-handle" />
            </div>

            {/* Header */}
            <div className="sticky top-0 z-20 px-5 sm:px-6 py-3.5 sm:py-4 bg-[var(--bg-modal)]/95 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandLogo size="sm" showWordmark={false} showTagline={false} />
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#2E6BFF]/12 text-[var(--accent-cyan)] border border-[#2E6BFF]/30 truncate">
                  {project.category}
                </span>
                <span
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                  style={{
                    color: statusMeta.color,
                    borderColor: `${statusMeta.color}40`,
                    backgroundColor: `${statusMeta.color}15`,
                  }}
                >
                  <StatusIcon className="w-3 h-3" />
                  {project.status}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                aria-label="Close project case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-6 flex-1">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 sm:hidden">
                  <span
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border"
                    style={{
                      color: statusMeta.color,
                      borderColor: `${statusMeta.color}40`,
                      backgroundColor: `${statusMeta.color}15`,
                    }}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {project.status}
                  </span>
                </div>

                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight"
                >
                  {project.title}
                </h2>
                <div className="text-sm font-mono text-[var(--accent-cyan)]">
                  {project.subtitle}
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
                  {project.description}
                </p>
              </div>

              {/* System Architecture Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-[var(--accent-cyan)]">
                  <Cpu className="w-4 h-4" />
                  <span>Architecture &amp; System Design</span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.architectureNote}
                </p>
              </div>

              {/* Key Deliverables */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-[var(--text-primary)]">
                  <Layers className="w-4 h-4 text-[var(--accent)]" />
                  <span>Verified Engineering Highlights</span>
                </div>
                <div className="space-y-2">
                  {project.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[var(--bg-pill)] border border-[var(--border-subtle)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[var(--text-secondary)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack Tags */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider font-bold text-[var(--text-muted)]">
                  Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-[#2E6BFF]/10 text-[var(--text-primary)] border border-[#2E6BFF]/25"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-8 py-4 bg-[var(--bg-modal)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                {author && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectMember(author);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                    <span>Lead: {author.name.split(" ")[0]}</span>
                  </button>
                )}

                <Link
                  href={`/projects/${project.id}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>Full Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <button
                type="button"
                onClick={() => onDiscussSimilar(project)}
                className="btn-electric btn-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Build Something Similar</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
