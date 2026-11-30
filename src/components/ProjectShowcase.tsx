// src/components/ProjectShowcase.tsx
"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  User,
  Search,
  X,
  Sparkles,
  ChevronDown,
  Zap,
  Clock,
  Archive,
  Star,
} from "lucide-react";
import { projects, Project, ProjectStatus } from "@/data/projects";
import { teamMembers, TeamMember } from "@/data/team";
import { easing, duration } from "@/motion/tokens";

type ProjectShowcaseProps = {
  onSelectMember: (member: TeamMember) => void;
  onSelectProject: (project: Project) => void;
};

const categories = [
  "All",
  "AI & Machine Learning",
  "Full-Stack Web",
  "Real-Time Systems",
  "Software Engineering",
] as const;

const sortOptions = ["Featured First", "AI Projects", "Software Projects"] as const;

const statusMeta: Record<ProjectStatus, { color: string; icon: typeof Zap }> = {
  Live: { color: "#10B981", icon: Zap },
  "In Development": { color: "#F59E0B", icon: Clock },
  Completed: { color: "#8B93A7", icon: Archive },
};

export default function ProjectShowcase({
  onSelectMember,
  onSelectProject,
}: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("Featured First");
  const [showSort, setShowSort] = useState(false);

  const filteredProjects = useMemo(() => {
    const list = projects.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      if (!matchesCategory) return false;
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.authorName.toLowerCase().includes(q)
      );
    });

    if (sortBy === "AI Projects") {
      return [...list].sort((a, b) => {
        const aScore = a.category === "AI & Machine Learning" ? 1 : 0;
        const bScore = b.category === "AI & Machine Learning" ? 1 : 0;
        return bScore - aScore;
      });
    }
    if (sortBy === "Software Projects") {
      return [...list].sort((a, b) => {
        const aScore = a.category === "Software Engineering" ? 1 : 0;
        const bScore = b.category === "Software Engineering" ? 1 : 0;
        return bScore - aScore;
      });
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [activeCategory, searchQuery, sortBy]);

  const handleAuthorClick = (e: React.MouseEvent, authorId: string) => {
    e.stopPropagation();
    const member = teamMembers.find((m) => m.id === authorId);
    if (member) onSelectMember(member);
  };

  const spotlightProject =
    sortBy === "Featured First" && activeCategory === "All" && !searchQuery.trim()
      ? filteredProjects[0]
      : null;

  const gridProjects = spotlightProject ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold">
              04 / Verified Portfolio Work
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
              Featured Projects &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
                Architecture
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl leading-relaxed">
            Real software systems built across the team. Select any project to inspect its
            architecture, deliverables, and technical stack.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by tech, keyword, or engineer..."
                aria-label="Search projects by technology or keyword"
                className="input-field w-full pl-10 pr-10 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear project search"
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="text-xs text-[var(--text-muted)] font-mono hidden sm:block">
                Showing <span className="text-[var(--text-primary)] font-bold">{filteredProjects.length}</span> of{" "}
                {projects.length}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowSort((prev) => !prev)}
                  aria-expanded={showSort}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                >
                  <span>Sort: {sortBy}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${showSort ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {showSort && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-[var(--bg-modal)] border border-[var(--border-hairline)] shadow-[var(--shadow-modal)] z-20 overflow-hidden"
                    >
                      {sortOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setSortBy(opt);
                            setShowSort(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left text-xs transition-colors ${
                            sortBy === opt
                              ? "text-[var(--accent-cyan)] bg-[#2E6BFF]/10 font-semibold"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill)]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex items-center gap-2 min-w-max" role="tablist" aria-label="Filter projects by category">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                      isActive
                        ? "btn-electric"
                        : "text-[var(--text-muted)] bg-[var(--bg-surface)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl surface-card max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#2E6BFF]/15 border border-[#2E6BFF]/30 flex items-center justify-center text-[var(--accent-cyan)] mx-auto">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="font-display text-lg font-bold text-[var(--text-primary)]">
              No matching projects
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              No projects matched &ldquo;{searchQuery}&quot; in {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="btn-electric px-5 py-2 rounded-full text-xs font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Flagship Spotlight Project */}
            {spotlightProject && (
              <motion.article
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="spotlight-card surface-card surface-card-hover group relative rounded-3xl p-6 sm:p-9 border-[#2E6BFF]/30 cursor-pointer"
                onClick={() => onSelectProject(spotlightProject)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#2E6BFF]/15 text-[var(--accent)] border border-[#2E6BFF]/30 uppercase tracking-wider">
                      <Star className="w-3 h-3 fill-current" />
                      Flagship Build
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-[var(--bg-inset)] text-[var(--accent-cyan)] border border-[var(--border-subtle)]">
                      {spotlightProject.category}
                    </span>
                  </div>

                  {(() => {
                    const st = statusMeta[spotlightProject.status];
                    const StIcon = st.icon;
                    return (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider"
                        style={{
                          color: st.color,
                          borderColor: `${st.color}40`,
                          backgroundColor: `${st.color}15`,
                        }}
                      >
                        <StIcon className="w-3 h-3" />
                        {spotlightProject.status}
                      </span>
                    );
                  })()}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent)] transition-colors">
                        {spotlightProject.title}
                      </h3>
                      <div className="text-xs sm:text-sm text-[var(--text-muted)] font-mono mt-1">
                        {spotlightProject.subtitle}
                      </div>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {spotlightProject.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {spotlightProject.tech.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSearchQuery(t);
                          }}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors"
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {spotlightProject.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 mt-1.5" />
                        <span className="text-xs text-[var(--text-secondary)]">{item}</span>
                      </div>
                    ))}

                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject(spotlightProject);
                        }}
                        className="btn-electric flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <span>Inspect Architecture &amp; Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleAuthorClick(e, spotlightProject.authorId)}
                        className="py-2.5 px-3.5 rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
                      >
                        <User className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                        <span>{spotlightProject.authorName.split(" ")[0]}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Regular Cards Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {gridProjects.map((project, idx) => {
                  const st = statusMeta[project.status];
                  const StIcon = st.icon;
                  return (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{
                        duration: duration.base,
                        ease: easing.standard,
                        delay: Math.min(idx * 0.03, 0.2),
                      }}
                      onClick={() => onSelectProject(project)}
                      onMouseMove={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
                        e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
                      }}
                      className="spotlight-card surface-card surface-card-hover group relative rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1 cursor-pointer"
                    >
                      <div className="space-y-4">
                        {/* Clean Non-Crowded Meta Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-[var(--bg-inset)] text-[var(--accent-cyan)] border border-[var(--border-subtle)]">
                            {project.category}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {project.featured && (
                              <span
                                title="Featured Project"
                                className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#2E6BFF]/12 text-[var(--accent)] border border-[#2E6BFF]/25"
                              >
                                Featured
                              </span>
                            )}
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold border"
                              style={{
                                color: st.color,
                                borderColor: `${st.color}40`,
                                backgroundColor: `${st.color}12`,
                              }}
                            >
                              <StIcon className="w-2.5 h-2.5" />
                              {project.status}
                            </span>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-display text-lg font-bold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--accent)] transition-colors">
                            {project.title}
                          </h3>
                          <div className="text-xs text-[var(--text-muted)] font-mono mt-0.5">
                            {project.subtitle}
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="space-y-1.5">
                          {project.highlights.slice(0, 2).map((item) => (
                            <div
                              key={item}
                              className="text-xs text-[var(--text-muted)] flex items-start gap-2"
                            >
                              <span className="w-1 h-1 rounded-full bg-[var(--accent)] shrink-0 mt-1.5" />
                              <span className="line-clamp-2">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-[var(--border-subtle)] space-y-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 4).map((t) => (
                            <button
                              key={t}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSearchQuery(t);
                              }}
                              className="px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] transition-colors"
                            >
                              {t}
                            </button>
                          ))}
                          {project.tech.length > 4 && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono text-[var(--text-muted)]">
                              +{project.tech.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProject(project);
                            }}
                            className="flex-1 py-2 px-3 rounded-xl bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 text-xs font-semibold text-[var(--text-primary)] flex items-center justify-center gap-1.5 transition-all"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleAuthorClick(e, project.authorId)}
                            className="py-2 px-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-subtle)] hover:border-[var(--border-hairline)] text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                            title={`Built by ${project.authorName}`}
                          >
                            <User className="w-3 h-3 text-[var(--accent)]" />
                            <span>{project.authorName.split(" ")[0]}</span>
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
