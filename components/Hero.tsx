"use client";

import { useEffect, useRef } from "react";
import { Check, ArrowRight } from "lucide-react";

const bullets = [
  "Protect your Sponsor Licence at all times",
  "Track every worker's compliance status in real time",
  "Full audit trail — always inspection-ready",
];

const trustItems = [
  "No credit card required",
  "14-day free trial",
  "GDPR compliant",
  "Setup in 30 minutes",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove("opacity-0-init");
    el.classList.add("fade-in-up");
  }, []);

  return (
    <section
      className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        backgroundColor: "#F8FAFC",
        backgroundImage: `
          radial-gradient(ellipse 80% 50% at 50% -10%, rgba(13,148,136,0.07) 0%, transparent 70%),
          repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(30,58,95,0.05) 39px, rgba(30,58,95,0.05) 40px),
          repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(30,58,95,0.05) 39px, rgba(30,58,95,0.05) 40px)
        `,
      }}
    >
      <div ref={ref} className="opacity-0-init max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-teal/10 text-teal text-sm font-medium px-4 py-1.5 rounded-full mb-8 border border-teal/20">
          <span className="w-2 h-2 rounded-full bg-teal inline-block" />
          Built for Home Office Licensed Organisations
        </div>

        {/* H1 — two-tone */}
        <h1
          className="text-[48px] sm:text-[56px] font-bold text-text-dark leading-[1.08] mb-6 text-balance"
          style={{ letterSpacing: "-0.03em" }}
        >
          Home Office compliance,
          <br className="hidden sm:block" />
          <span style={{ color: "#0D9488" }}> built to never fail an inspection</span>
        </h1>

        {/* Subtext */}
        <p className="text-[17px] text-text-muted max-w-2xl mx-auto leading-relaxed mb-8">
          Docezy helps any organisation with a Home Office Sponsor Licence keep
          their workforce fully compliant — so every inspection is passed with
          confidence.
        </p>

        {/* Bullets */}
        <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-6 mb-10">
          {bullets.map((b) => (
            <li key={b} className="flex items-center gap-2 text-text-dark text-sm font-medium">
              <Check size={16} className="text-teal flex-shrink-0" strokeWidth={2.5} />
              {b}
            </li>
          ))}
        </ul>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3 mb-6">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-navy text-white font-semibold rounded-btn hover:bg-[#162d4a] transition-all duration-150 text-base shadow-sm"
          >
            Start Free Trial
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-navy font-semibold rounded-btn border border-navy hover:bg-navy hover:text-white transition-all duration-150 text-base"
          >
            See How It Works
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Trust row */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-12">
          {trustItems.map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-sm text-text-muted">
              <Check size={13} className="text-teal flex-shrink-0" strokeWidth={2.5} />
              {item}
            </span>
          ))}
        </div>

        {/* Dashboard mockup card */}
        <div
          className="mx-auto max-w-lg rounded-2xl bg-white p-6 text-left"
          style={{
            boxShadow: "0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)",
            border: "1px solid #E2E8F0",
          }}
        >
          {/* Mockup header */}
          <div className="flex items-center justify-between mb-5">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              Compliance Overview
            </p>
            <span className="text-xs text-text-muted">Today</span>
          </div>

          {/* Stat chips */}
          <div className="flex flex-wrap gap-2 mb-5">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ backgroundColor: "#F0FDFA", color: "#0D9488" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block" />
              47 Workers Active
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ backgroundColor: "#FFF7ED", color: "#C2410C" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block" />
              3 Expiring Soon
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ backgroundColor: "#F0FDF4", color: "#16A34A" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              0 Overdue
            </span>
          </div>

          {/* Compliance score bar */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-medium text-text-dark">Compliance Score</span>
              <span className="text-xs font-bold" style={{ color: "#0D9488" }}>94%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: "94%", backgroundColor: "#0D9488" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
