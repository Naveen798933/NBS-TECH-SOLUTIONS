// src/components/Footer.tsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, Clock, Bell, CheckCircle2 } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { teamMembers } from "@/data/team";
import { useToast } from "@/components/Toast";
import { easing, duration } from "@/motion/tokens";

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Projects", href: "#projects" },
  { label: "Proof", href: "#proof" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { showToast } = useToast();
  const [istTime, setIstTime] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setIstTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email: trimmed }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail("");
        showToast("Subscribed to NBS Tech project updates!", "success");
        setTimeout(() => setSubscribed(false), 4000);
      } else {
        showToast("Could not subscribe right now. Please try again.", "error");
      }
    } catch {
      showToast("Network error while subscribing.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-16 pb-24 md:pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: duration.base, ease: easing.standard }}
          className="mb-14 p-7 sm:p-10 rounded-3xl surface-card border-[#2E6BFF]/25 text-center"
        >
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight mb-3">
            Ready to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
              Build Something?
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto mb-6">
            Whether you need a web platform, applied AI pipeline, or custom software system, our
            founders are ready to help.
          </p>
          <a
            href="#contact"
            className="btn-electric btn-shimmer inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo size="md" showWordmark showTagline />
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
              A three-engineer studio building scalable web, AI, and software solutions.
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" />
              <span>Vijayawada, Andhra Pradesh, India</span>
            </div>
            {istTime && (
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Clock className="w-3.5 h-3.5 shrink-0 text-[var(--accent-cyan)]" />
                <span className="font-mono text-[var(--text-primary)]">{istTime}</span>
                <span className="text-[10px]">IST</span>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] font-mono">
              Navigation
            </div>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:translate-x-1 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[var(--accent)] group-hover:bg-[var(--accent-cyan)] transition-colors shrink-0" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Founders */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] font-mono">
              Founders
            </div>
            <div className="space-y-3.5">
              {teamMembers.map((member) => (
                <div key={member.id}>
                  <div className="text-xs font-semibold text-[var(--text-primary)] mb-1.5">
                    {member.name}
                  </div>
                  <div className="flex gap-2">
                    {member.links.github && (
                      <a
                        href={member.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all"
                        aria-label={`${member.name} GitHub`}
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {member.links.linkedin && (
                      <a
                        href={member.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-[var(--bg-pill)] hover:bg-[#2E6BFF]/15 border border-[var(--border-hairline)] hover:border-[#2E6BFF]/40 text-[var(--text-muted)] hover:text-[var(--accent)] transition-all"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <LinkedInIcon className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Updates & Direct Email */}
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] font-mono">
              Stay Updated
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Receive occasional updates on new project releases and technical case studies.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
              <div className="relative">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for project updates
                </label>
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)] pointer-events-none" />
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field w-full pl-9 pr-3 py-2.5 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 outline-none transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="btn-electric w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-3.5 h-3.5" />
                    <span>{submitting ? "Submitting..." : "Subscribe"}</span>
                  </>
                )}
              </button>
            </form>
            <a
              href="mailto:nbstechsolutions3@gmail.com"
              className="flex items-center gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--accent)]" />
              nbstechsolutions3@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="glow-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <div className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} NBS Tech Solutions. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot-pulse" />
            <span>All systems operational</span>
          </div>
          <div className="text-center sm:text-right font-mono">
            Next.js 16 &bull; TypeScript &bull; Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  );
}
