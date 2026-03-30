"use client";

import { useEffect, useRef } from "react";
import {
  FileText,
  Building2,
  Bell,
  Users,
  BarChart2,
  Settings,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Document Management",
    description:
      "Collect, verify and store worker documents with automated expiry tracking. Never miss a renewal.",
  },
  {
    icon: Building2,
    title: "Multi-Organisation Support",
    description:
      "Manage compliance across multiple entities from one account. Each organisation's data is fully isolated.",
  },
  {
    icon: Bell,
    title: "Expiry & Renewal Alerts",
    description:
      "Automated reminders before documents expire — so your team acts before the Home Office notices.",
  },
  {
    icon: Users,
    title: "Role-Based Access Control",
    description:
      "Set precise permissions for each team member. Full control over who sees what.",
  },
  {
    icon: BarChart2,
    title: "Inspection-Ready Reports",
    description:
      "Generate audit reports in seconds. Full document history, timestamps, and compliance status at a glance.",
  },
  {
    icon: Settings,
    title: "Custom Compliance Workflows",
    description:
      "Configure onboarding checklists and compliance rules per organisation, department, and worker type.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove("opacity-0-init");
          el.classList.add("fade-in-up");
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="opacity-0-init group bg-card rounded-card p-6 border border-border cursor-default"
      style={{
        boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
        transition: "all 200ms ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "#0D9488";
        el.style.transform = "translateY(-2px)";
        el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.10), 0 8px 24px rgba(0,0,0,0.06)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.borderColor = "#E2E8F0";
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)";
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: "#F0FDFA" }}
      >
        <Icon size={20} style={{ color: "#0D9488" }} strokeWidth={1.75} />
      </div>
      <h3 className="text-[18px] font-semibold text-text-dark mb-2">{title}</h3>
      <p className="text-sm text-text-muted leading-relaxed">{description}</p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-bg py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <p
            className="font-semibold uppercase mb-3"
            style={{
              fontSize: "12px",
              letterSpacing: "0.08em",
              color: "#0D9488",
            }}
          >
            Core Capabilities
          </p>
          <h2
            className="text-[36px] font-semibold text-text-dark mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Everything you need to stay compliant
          </h2>
          <p className="text-text-muted max-w-xl mx-auto text-base leading-relaxed">
            From Right to Work checks to document expiry alerts — Docezy covers
            every compliance requirement for Sponsor Licence holders.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
