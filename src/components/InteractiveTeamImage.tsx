// src/components/InteractiveTeamImage.tsx
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { User, ArrowRight } from "lucide-react";
import { TeamMember, teamMembers } from "@/data/team";
import { easing, duration } from "@/motion/tokens";

type InteractiveTeamImageProps = {
  onSelectMember: (member: TeamMember) => void;
};

const hotspots: {
  id: "satish" | "bhovan" | "naveen";
  name: string;
  shortRole: string;
  role: string;
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
  pinTop: string;
}[] = [
  {
    id: "satish",
    name: "Satish Reddy",
    shortRole: "AI Analyst",
    role: "AI Analyst — Python Developer",
    style: { left: "6%", top: "8%", width: "28%", height: "88%" },
    pinTop: "42%",
  },
  {
    id: "bhovan",
    name: "Bhovan Chandra",
    shortRole: "Full-Stack & AI/ML",
    role: "Trainee Software Engineer | Full-Stack & AI/ML",
    style: { left: "34%", top: "6%", width: "26%", height: "90%" },
    pinTop: "39%",
  },
  {
    id: "naveen",
    name: "Kota Naveen",
    shortRole: "Web & Real-Time",
    role: "Full-Stack Web Developer",
    style: { left: "60%", top: "8%", width: "28%", height: "88%" },
    pinTop: "42%",
  },
];

export default function InteractiveTeamImage({
  onSelectMember,
}: InteractiveTeamImageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const handleMemberClick = (id: "satish" | "bhovan" | "naveen") => {
    const member = teamMembers.find((m) => m.id === id);
    if (member) {
      onSelectMember(member);
    }
  };

  return (
    <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--border-hairline)] shadow-[var(--shadow-modal)] bg-[#0B0F1A]">
      {/* Exact 3:2 container matching team-hero.jpg (1536x1024) so hotspot bounds never drift */}
      <div className="relative w-full aspect-[3/2] overflow-hidden select-none">
        <Image
          src="/images/team-hero.jpg"
          alt="NBS Tech Solutions Founders: Satish Reddy (Left), Bhovan Chandra (Middle), Kota Naveen (Right)"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 52vw"
          className={`object-cover object-center transition-transform duration-700 ease-out ${
            hoveredId ? "scale-[1.015]" : "scale-100"
          }`}
        />

        {/* Subtle cinematic vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/80 via-transparent to-[#05070D]/20 pointer-events-none" />

        {/* Subtle instruction chip on desktop */}
        <div
          className={`hidden sm:inline-flex absolute top-3.5 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-[#05070D]/75 backdrop-blur-md border border-white/15 items-center gap-2 pointer-events-none transition-opacity duration-300 ${
            hoveredId ? "opacity-25" : "opacity-90"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00D2FF]" />
          <span className="text-[11px] font-medium text-slate-100 whitespace-nowrap">
            Select a founder to inspect credentials &amp; CV
          </span>
        </div>

        {/* Interactive Bounding Hotspots */}
        {hotspots.map((spot) => {
          const isHovered = hoveredId === spot.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <button
              key={spot.id}
              type="button"
              style={spot.style}
              className={`absolute cursor-pointer z-20 rounded-2xl transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2FF] ${
                isHovered
                  ? "bg-[#2E6BFF]/10 border border-[#2E6BFF]/50 shadow-[0_0_32px_rgba(46,107,255,0.3)]"
                  : isDimmed
                  ? "opacity-75 border border-transparent"
                  : "bg-transparent border border-transparent hover:border-white/20"
              }`}
              onMouseEnter={() => setHoveredId(spot.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(spot.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => handleMemberClick(spot.id)}
              aria-label={`View ${spot.name}'s verified profile and resume`}
            >
              {/* Subtle Pin */}
              <div
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ top: spot.pinTop }}
              >
                <div
                  className={`relative flex items-center justify-center transition-transform duration-300 ${
                    isHovered ? "scale-125" : "scale-100"
                  }`}
                >
                  <span
                    className={`absolute inline-flex h-6 w-6 rounded-full bg-[#2E6BFF]/60 transition-opacity ${
                      isHovered ? "animate-ping opacity-80" : "opacity-40"
                    }`}
                  />
                  <span className="relative inline-flex items-center justify-center rounded-full h-5 w-5 bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF] text-white shadow-md border border-white/70">
                    <User className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>

              {/* Hover Card (Desktop) */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: duration.micro, ease: easing.standard }}
                    className="hidden sm:block absolute bottom-4 left-1/2 -translate-x-1/2 w-[210px] pointer-events-none z-30"
                  >
                    <div className="p-3 rounded-2xl bg-[#05070D]/92 backdrop-blur-xl border border-[#2E6BFF]/45 shadow-2xl text-center">
                      <div className="text-[9.5px] uppercase font-mono tracking-widest text-[#00D2FF] font-semibold">
                        Co-Founder
                      </div>
                      <div className="text-xs font-bold text-white mt-0.5">{spot.name}</div>
                      <div className="text-[10.5px] text-slate-300 line-clamp-1 mb-2">
                        {spot.shortRole}
                      </div>
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2E6BFF] text-white text-[10px] font-semibold">
                        <span>View Profile</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      {/* Persistent Quick-Select Strip */}
      <div className="px-3.5 py-3 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="text-[11px] text-[var(--text-muted)] flex items-center justify-between sm:justify-start w-full sm:w-auto gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#00D2FF]" />
            <span>Verified Engineering Founders</span>
          </div>
          <span className="sm:hidden text-[10px] text-[var(--accent-cyan)] font-mono">
            Tap to view CV
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 w-full sm:w-auto">
          {teamMembers.map((member) => {
            const spot = hotspots.find((h) => h.id === member.id);
            const isHighlighted = hoveredId === member.id;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onSelectMember(member)}
                onMouseEnter={() => setHoveredId(member.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`px-2.5 py-1.5 rounded-xl text-left transition-all duration-200 border flex items-center gap-2 ${
                  isHighlighted
                    ? "bg-[#2E6BFF]/15 border-[#2E6BFF]/50 text-[var(--text-primary)]"
                    : "bg-[var(--bg-pill)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 border border-[var(--border-strong)]">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    sizes="24px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold truncate leading-tight text-[var(--text-primary)]">
                    {member.name.split(" ")[0]}
                  </div>
                  <div className="text-[9.5px] text-[var(--text-muted)] truncate">
                    {spot?.shortRole}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
