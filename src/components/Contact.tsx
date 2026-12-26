// src/components/Contact.tsx
"use client";

import React, { useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Globe,
  Cpu,
  Sparkles,
  Layers,
  Workflow,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useToast } from "@/components/Toast";
import { easing, duration } from "@/motion/tokens";

const BUDGET_STEPS = [
  { value: 0, label: "₹20,000" },
  { value: 1, label: "₹50,000" },
  { value: 2, label: "₹1,00,000" },
  { value: 3, label: "₹2,50,000" },
  { value: 4, label: "₹5,00,000+" },
];

export const serviceOptions = [
  { id: "web-dev", icon: Globe, label: "Web Development", color: "#2E6BFF" },
  { id: "software-dev", icon: Cpu, label: "Software Dev", color: "#F59E0B" },
  { id: "ai-ml", icon: Sparkles, label: "AI & ML", color: "#A78BFA" },
  { id: "full-stack", icon: Layers, label: "Full-Stack App", color: "#00D2FF" },
  { id: "automation", icon: Workflow, label: "Automation", color: "#10B981" },
  { id: "business-site", icon: Briefcase, label: "Business Site", color: "#F97316" },
] as const;

const MAX_MESSAGE_LENGTH = 1500;

export type ContactPrefill = {
  serviceId?: string;
  budgetIndex?: number;
  brief?: string;
  key?: number;
};

type ContactProps = {
  prefill?: ContactPrefill | null;
};

function subscribeNoop() {
  return () => {};
}

function getQueryServiceSnapshot() {
  const queryService = new URLSearchParams(window.location.search).get("service");
  return queryService && serviceOptions.some((s) => s.id === queryService)
    ? queryService
    : "";
}

function getQueryServiceServerSnapshot() {
  return "";
}

export default function Contact({ prefill }: ContactProps) {
  const { showToast } = useToast();
  const urlService = useSyncExternalStore(
    subscribeNoop,
    getQueryServiceSnapshot,
    getQueryServiceServerSnapshot
  );

  const [form, setForm] = useState<{
    name: string;
    email: string;
    company: string;
    service: string | null;
    message: string;
    phone: string;
  }>({
    name: "",
    email: "",
    company: "",
    service: null,
    message: "",
    phone: "",
  });
  const [budget, setBudget] = useState(1);
  const [prevPrefillKey, setPrevPrefillKey] = useState<number | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorField, setErrorField] = useState<string | null>(null);

  // Apply interactive pre-fills from Services, Project Case Studies, or Scope Studio without effect setState
  if (prefill && prefill.key !== prevPrefillKey) {
    setPrevPrefillKey(prefill.key);
    setForm((prev) => ({
      ...prev,
      service: prefill.serviceId ?? prev.service,
      message: prefill.brief ? prefill.brief : prev.message,
    }));
    if (typeof prefill.budgetIndex === "number") {
      setBudget(Math.min(Math.max(prefill.budgetIndex, 0), BUDGET_STEPS.length - 1));
    }
  }

  const activeService = form.service !== null ? form.service : urlService;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > MAX_MESSAGE_LENGTH) return;
    if (errorField === name) setErrorField(null);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorField(null);

    if (!form.name.trim()) {
      setErrorField("name");
      showToast("Please enter your full name.", "error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setErrorField("email");
      showToast("Please enter a valid email address.", "error");
      return;
    }

    const phoneDigits = form.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      setErrorField("phone");
      showToast("Please enter a valid phone number.", "error");
      return;
    }

    if (!activeService) {
      setErrorField("service");
      showToast("Please select a service category.", "error");
      return;
    }

    if (form.message.trim().length < 5) {
      setErrorField("message");
      showToast("Please describe your project (at least 5 characters).", "error");
      return;
    }

    setIsSubmitting(true);
    const budgetLabel = BUDGET_STEPS[budget]?.label ?? "Not specified";
    const selectedService = serviceOptions.find((s) => s.id === activeService)?.label ?? activeService;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "inquiry",
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: selectedService,
          budget: budgetLabel,
          message: form.message.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsSuccess(true);
        setForm({ name: "", email: "", company: "", service: "", message: "", phone: "" });
        setBudget(1);
        showToast("Inquiry dispatched to the NBS founders!", "success");
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        showToast(data.error || "Submission failed. Please try again.", "error");
      }
    } catch {
      showToast("Network error. Please check your connection and try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const charPct = form.message.length / MAX_MESSAGE_LENGTH;
  const charColor = charPct < 0.7 ? "var(--text-muted)" : charPct < 0.9 ? "#F59E0B" : "#EF4444";

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-semibold">
            07 / Start a Conversation
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
            Start a Project{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2E6BFF] to-[#00D2FF]">
              With Us
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            Share your requirements below and we&apos;ll reply within 24 hours with next steps and
            a clear engineering plan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* LEFT: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: duration.base, ease: easing.standard }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="p-6 sm:p-8 rounded-3xl surface-card space-y-6">
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] tracking-tight">
                Direct Channels
              </h3>

              <div className="space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: "nbstechsolutions3@gmail.com",
                    href: "mailto:nbstechsolutions3@gmail.com",
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: "+91 79893 35763",
                    href: "tel:+917989335763",
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "Vijayawada, Andhra Pradesh, India",
                    href: null,
                  },
                  {
                    icon: Clock,
                    label: "Response Time",
                    value: "Within 24 hours",
                    href: null,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  const inner = (
                    <div className="flex items-start gap-3 group">
                      <div className="w-9 h-9 rounded-xl bg-[#2E6BFF]/12 border border-[#2E6BFF]/30 flex items-center justify-center text-[var(--accent)] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-mono mb-0.5">
                          {item.label}
                        </div>
                        <div
                          className={`text-sm font-medium text-[var(--text-primary)] break-all ${
                            item.href ? "group-hover:text-[var(--accent)] transition-colors" : ""
                          }`}
                        >
                          {item.value}
                        </div>
                      </div>
                    </div>
                  );
                  return item.href ? (
                    <a key={item.label} href={item.href} className="block">
                      {inner}
                    </a>
                  ) : (
                    <div key={item.label}>{inner}</div>
                  );
                })}
              </div>

              <a
                href="https://wa.me/917989335763?text=Hi%20NBS%20Tech%20Solutions%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-3 rounded-2xl font-semibold text-sm text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:brightness-105 shadow-md transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>

              <div className="flex items-center gap-3 pt-2 border-t border-[var(--border-subtle)]">
                {[
                  { label: "GitHub", href: "https://github.com/Naveen798933" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/naveen-kota-595924378/" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 text-center text-xs font-semibold rounded-xl bg-[var(--bg-pill)] hover:bg-[var(--bg-pill-hover)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-3xl surface-card border-emerald-500/25 flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-emerald-400 live-dot-pulse shrink-0" />
              <div>
                <div className="text-sm font-bold text-[var(--text-primary)]">
                  Engineering Capacity Open
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">
                  Accepting new web, AI, and full-stack software engagements.
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Accessible Inquiry Form */}
          <motion.form
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: duration.base, ease: easing.standard }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-3 p-6 sm:p-8 rounded-3xl surface-card space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={errorField === "name"}
                  required
                  className={`input-field w-full px-4 py-3 rounded-xl bg-[var(--bg-inset)] border text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-all outline-none ${
                    errorField === "name" ? "border-red-500" : "border-[var(--border-hairline)]"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={errorField === "email"}
                  required
                  className={`input-field w-full px-4 py-3 rounded-xl bg-[var(--bg-inset)] border text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-all outline-none ${
                    errorField === "email" ? "border-red-500" : "border-[var(--border-hairline)]"
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
                >
                  Phone Number *
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  aria-invalid={errorField === "phone"}
                  required
                  className={`input-field w-full px-4 py-3 rounded-xl bg-[var(--bg-inset)] border text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-all outline-none ${
                    errorField === "phone" ? "border-red-500" : "border-[var(--border-hairline)]"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
                >
                  Company (Optional)
                </label>
                <input
                  id="contact-company"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Your organization"
                  className="input-field w-full px-4 py-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-all outline-none"
                />
              </div>
            </div>

            {/* Service Picker */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                Service Required *
              </span>
              <div
                role="radiogroup"
                aria-label="Service Required"
                className={`grid grid-cols-2 sm:grid-cols-3 gap-2 p-1 rounded-2xl ${
                  errorField === "service" ? "ring-1 ring-red-500" : ""
                }`}
              >
                {serviceOptions.map((svc) => {
                  const Icon = svc.icon;
                  const isSelected = activeService === svc.id;
                  return (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      key={svc.id}
                      onClick={() => {
                        if (errorField === "service") setErrorField(null);
                        setForm((prev) => ({ ...prev, service: svc.id }));
                      }}
                      className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-semibold text-left transition-all ${
                        isSelected
                          ? "text-[var(--text-primary)]"
                          : "bg-[var(--bg-inset)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                      style={
                        isSelected
                          ? {
                              backgroundColor: `${svc.color}18`,
                              borderColor: `${svc.color}60`,
                            }
                          : {}
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" style={{ color: isSelected ? svc.color : undefined }} />
                      <span className="truncate">{svc.label}</span>
                      {isSelected && (
                        <CheckCircle2 className="w-3.5 h-3.5 ml-auto shrink-0" style={{ color: svc.color }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="contact-budget"
                  className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
                >
                  Estimated Budget
                </label>
                <span className="text-sm font-bold text-[var(--accent-cyan)] font-mono">
                  {BUDGET_STEPS[budget]?.label}
                </span>
              </div>
              <input
                id="contact-budget"
                type="range"
                className="budget-slider"
                min={0}
                max={BUDGET_STEPS.length - 1}
                step={1}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
              />
              <div className="flex justify-between text-[10px] text-[var(--text-muted)] font-mono">
                {BUDGET_STEPS.map((s, i) => (
                  <span
                    key={s.value}
                    className={i === budget ? "text-[var(--accent-cyan)] font-bold" : ""}
                  >
                    {s.label.replace("₹", "")}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Brief */}
            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider"
              >
                Project Brief *
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="Briefly describe your project goals, features, and timeline..."
                aria-invalid={errorField === "message"}
                required
                className={`input-field w-full px-4 py-3 rounded-xl bg-[var(--bg-inset)] border text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-all outline-none resize-none leading-relaxed ${
                  errorField === "message" ? "border-red-500" : "border-[var(--border-hairline)]"
                }`}
              />
              <div className="flex items-center justify-end text-[11px] font-mono" style={{ color: charColor }}>
                {form.message.length}/{MAX_MESSAGE_LENGTH}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSuccess}
              className="btn-electric btn-shimmer w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2.5 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSuccess ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                  <span>Enquiry Sent Successfully!</span>
                </>
              ) : isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting your inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Project Brief</span>
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-[var(--text-muted)]">
              Typical response within <span className="text-[var(--text-primary)] font-semibold">24 hours</span>.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
