"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "We used to chase documents manually. Now everything is tracked automatically and our last inspection was seamless.",
    name: "Sarah R.",
    title: "People Operations Manager",
    initials: "SR",
  },
  {
    quote:
      "The multi-entity setup was exactly what we needed. Each of our offices has its own isolated compliance workspace.",
    name: "James M.",
    title: "Operations Director",
    initials: "JM",
  },
  {
    quote:
      "Document renewals used to slip through the cracks. With Docezy, we get alerts weeks in advance. No more last-minute panic.",
    name: "Priya K.",
    title: "Compliance Lead",
    initials: "PK",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2
            className="text-[36px] font-semibold text-text-dark"
            style={{ letterSpacing: "-0.02em" }}
          >
            Trusted by licensed organisations
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group relative bg-card rounded-card p-7 flex flex-col overflow-hidden cursor-default"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
                transition: "border-color 200ms ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#0D9488";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#E2E8F0";
              }}
            >
              {/* Decorative quote mark */}
              <span
                aria-hidden="true"
                className="absolute top-3 left-4 select-none pointer-events-none font-serif leading-none"
                style={{
                  fontSize: "120px",
                  color: "#F1F5F9",
                  lineHeight: 1,
                }}
              >
                &ldquo;
              </span>

              <div className="relative z-10">
                <Stars />
                <blockquote className="text-text-dark text-sm leading-relaxed mb-6 flex-grow">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
                    style={{ backgroundColor: "#0D9488" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-dark leading-tight">{t.name}</p>
                    <p className="text-xs text-text-muted mt-0.5">{t.title}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
