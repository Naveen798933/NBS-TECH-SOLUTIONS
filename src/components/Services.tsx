// src/components/Services.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Cpu,
  Sparkles,
  Layers,
  Workflow,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
} from "lucide-react";
import { services, Service } from "@/data/services";
import { easing, duration } from "@/motion/tokens";

const iconMap = { Globe, Cpu, Sparkles, Layers, Workflow, Briefcase };

type ServicesProps = {
  onSelectService?: (serviceId: Service["contactServiceId"]) => void;
};

export default function Services({ onSelectService }: ServicesProps) {
  const [expandedId, setExpandedId] = useState<string | null>("web-development");

  const handleInquire = (service: Service) => {
    if (onSelectService) {
      onSelectService(service.contactServiceId);
    } else {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14 sm:mb-16">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold">
            02 / Service Architecture
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            Specialized Technology{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
              Services
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            Clean architectural design and production-ready implementation across modern web
            ecosystems, intelligent AI models, and scalable backend platforms.
          </p>
        </div>

        {/* Accessible Expandable Services Grid (replaces clipped 3D flip cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const isExpanded = expandedId === service.id;
            const accent = service.accentColor;
            const visibleCapabilities = isExpanded
              ? service.capabilities
              : service.capabilities.slice(0, 2);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: duration.base,
                  delay: index * 0.06,
                  ease: easing.standard,
                }}
                className="surface-card surface-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Top accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ background: `linear-gradient(to right, ${accent}, transparent)` }}
                />

                <div className="space-y-4">
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--bg-inset)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      {service.number} &bull; {service.tierLabel}
                    </span>

                    <div
                      className="w-11 h-11 rounded-2xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0"
                      style={{ color: accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)] tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{service.tagline}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Capabilities */}
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                      <span className="uppercase tracking-wider font-semibold">Deliverables</span>
                      <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                        <Clock className="w-3 h-3" style={{ color: accent }} />
                        {service.deliveryEstimate}
                      </span>
                    </div>

                    <ul className="space-y-1.5">
                      <AnimatePresence initial={false}>
                        {visibleCapabilities.map((cap) => (
                          <motion.li
                            key={cap}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="text-xs text-[var(--text-secondary)] flex items-start gap-2"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              style={{ color: accent }}
                            />
                            <span>{cap}</span>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>

                    {service.capabilities.length > 2 && (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? null : service.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold pt-1 transition-colors focus:outline-none focus-visible:underline"
                        style={{ color: accent }}
                      >
                        <span>
                          {isExpanded
                            ? "Show fewer deliverables"
                            : `+${service.capabilities.length - 2} more deliverables`}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                </div>

                {/* CTA Footer */}
                <div className="pt-5 mt-5 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleInquire(service)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-[var(--text-primary)] bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 transition-all flex items-center justify-center gap-2 group"
                  >
                    <span>Inquire About {service.title}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      style={{ color: accent }}
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
