// src/app/projects/[id]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Cpu, Layers, User } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { getProjectById, projects } from "@/data/projects";
import { teamMembers } from "@/data/team";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) {
    return { title: "Project Not Found | NBS Tech Solutions" };
  }
  return {
    title: `${project.title} — ${project.subtitle} | NBS Tech Solutions`,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) {
    notFound();
  }

  const author = teamMembers.find((m) => m.id === project.authorId);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Top Bar */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-glass-nav)] backdrop-blur-xl sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="focus:outline-none">
            <BrandLogo size="sm" showWordmark showTagline={false} />
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-xs font-semibold text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#2E6BFF]/12 text-[var(--accent-cyan)] border border-[#2E6BFF]/30">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]">
              Status: {project.status}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg font-mono text-[var(--accent-cyan)]">
            {project.subtitle}
          </p>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Architecture */}
        <section className="p-6 sm:p-8 rounded-3xl surface-card space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-bold text-[var(--accent-cyan)]">
            <Cpu className="w-4 h-4" />
            <span>System Architecture</span>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {project.architectureNote}
          </p>
        </section>

        {/* Deliverables */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold flex items-center gap-2">
            <Layers className="w-5 h-5 text-[var(--accent)]" />
            <span>Key Engineering Deliverables</span>
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {project.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-2xl surface-card"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-sm text-[var(--text-secondary)]">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Stack */}
        <section className="space-y-3">
          <h2 className="font-display text-sm font-mono uppercase tracking-wider text-[var(--text-muted)]">
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#2E6BFF]/10 border border-[#2E6BFF]/25 text-[var(--text-primary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Lead & Inquiry CTA */}
        <section className="p-6 sm:p-8 rounded-3xl surface-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[var(--accent-cyan)]" />
              <span>Lead Engineer</span>
            </div>
            <div className="font-display text-lg font-bold">
              {author?.name ?? project.authorName}
            </div>
            <div className="text-xs text-[var(--text-muted)]">{author?.role}</div>
          </div>

          <Link
            href={`/?service=${project.serviceId}#contact`}
            className="btn-electric btn-shimmer inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold"
          >
            <span>Discuss a Similar Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
    </div>
  );
}
