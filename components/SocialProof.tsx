"use client";

import { useEffect, useRef } from "react";

const stats = [
  { value: "99.9", suffix: "%", label: "Uptime SLA" },
  { value: "100", suffix: "%", label: "Audit Trail Coverage" },
  { value: "40", suffix: "+", label: "Compliance Checks Automated" },
  { value: "500", suffix: "+", label: "Workers Managed" },
];

function AnimatedStat({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  const numRef = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);
  const isDecimal = value.includes(".");

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    const target = parseFloat(value);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const duration = 1200;
          const start = performance.now();
          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            el.textContent = isDecimal
              ? current.toFixed(1)
              : Math.floor(current).toString();
            if (progress < 1) requestAnimationFrame(animate);
            else el.textContent = value;
          };
          el.textContent = "0";
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, isDecimal]);

  return (
    <div
      className="text-center px-6 py-2"
      style={{ borderLeft: "3px solid #0D9488" }}
    >
      <p className="text-3xl font-bold text-navy leading-tight">
        <span ref={numRef}>{value}</span>
        {suffix}
      </p>
      <p className="text-sm text-text-muted mt-1 font-medium">{label}</p>
    </div>
  );
}

export default function SocialProof() {
  return (
    <section
      className="border-y border-border py-10 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#F0FDFA" }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
