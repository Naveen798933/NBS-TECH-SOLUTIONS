// src/components/PortfolioShell.tsx
"use client";

import React, { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import TeamSection from "@/components/TeamSection";
import ProjectShowcase from "@/components/ProjectShowcase";
import EngineeringProof from "@/components/EngineeringProof";
import TechStackMarquee from "@/components/TechStackMarquee";
import Contact, { ContactPrefill } from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";
import MobileBottomDock from "@/components/MobileBottomDock";
import { ToastProvider } from "@/components/Toast";
import { TeamMember } from "@/data/team";
import { Project } from "@/data/projects";
import { Service } from "@/data/services";
import type { ContactPrefillPayload } from "@/components/ProDeveloperPromptStudio";

const ProfileModal = dynamic(() => import("@/components/ProfileModal"), { ssr: false });
const ProjectDetailModal = dynamic(() => import("@/components/ProjectDetailModal"), { ssr: false });
const ProDeveloperPromptStudio = dynamic(
  () => import("@/components/ProDeveloperPromptStudio"),
  { ssr: false }
);

const sectionIds = [
  "hero",
  "about",
  "services",
  "team",
  "projects",
  "proof",
  "tech-stack",
  "contact",
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("nbs-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("nbs-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot() {
  return !document.documentElement.classList.contains("light");
}

function getThemeServerSnapshot() {
  return true;
}

export default function PortfolioShell() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isScopeStudioOpen, setIsScopeStudioOpen] = useState(false);
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [activeSection, setActiveSection] = useState("hero");
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);

  // Single IntersectionObserver scroll-spy across all sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = useCallback(() => {
    const root = document.documentElement;
    const currentlyDark = !root.classList.contains("light");
    if (currentlyDark) {
      root.classList.add("light");
      root.classList.remove("dark");
      localStorage.setItem("nbs_theme", "light");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
      localStorage.setItem("nbs_theme", "dark");
    }
    window.dispatchEvent(new Event("nbs-theme-change"));
  }, []);

  const scrollToContactWithPrefill = useCallback((prefill: Omit<ContactPrefill, "key">) => {
    setContactPrefill({ ...prefill, key: Date.now() });
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  }, []);

  const handleServiceInquiry = useCallback(
    (serviceId: Service["contactServiceId"]) => {
      scrollToContactWithPrefill({ serviceId });
    },
    [scrollToContactWithPrefill]
  );

  const handleDiscussProject = useCallback(
    (project: Project) => {
      setSelectedProject(null);
      scrollToContactWithPrefill({
        serviceId: project.serviceId,
        brief: `Interested in building a system similar to ${project.title} (${project.subtitle}).`,
      });
    },
    [scrollToContactWithPrefill]
  );

  const handleApplyStudioScope = useCallback(
    (payload: ContactPrefillPayload) => {
      setIsScopeStudioOpen(false);
      scrollToContactWithPrefill(payload);
    },
    [scrollToContactWithPrefill]
  );

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative pb-16 md:pb-0">
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onOpenScopeStudio={() => setIsScopeStudioOpen(true)}
        />

        <main>
          <Hero
            onSelectMember={setSelectedMember}
            onOpenScopeStudio={() => setIsScopeStudioOpen(true)}
          />

          <About />

          <Services onSelectService={handleServiceInquiry} />

          <TeamSection onSelectMember={setSelectedMember} />

          <ProjectShowcase
            onSelectMember={setSelectedMember}
            onSelectProject={setSelectedProject}
          />

          <EngineeringProof />

          <TechStackMarquee />

          <Contact prefill={contactPrefill} />
        </main>

        <Footer />

        <FloatingDock />

        <MobileBottomDock
          activeSection={activeSection}
          onOpenScopeStudio={() => setIsScopeStudioOpen(true)}
        />

        <ProfileModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />

        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectMember={setSelectedMember}
          onDiscussSimilar={handleDiscussProject}
        />

        <ProDeveloperPromptStudio
          isOpen={isScopeStudioOpen}
          onClose={() => setIsScopeStudioOpen(false)}
          onApplyScope={handleApplyStudioScope}
        />
      </div>
    </ToastProvider>
  );
}
