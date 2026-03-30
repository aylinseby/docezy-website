"use client";

import { ArrowRight, TrendingDown, TrendingUp, CheckCircle } from "lucide-react";

const caseStudies = [
  {
    sector: "Healthcare Provider",
    challenge:
      "Managing compliance for 120+ overseas workers across 3 sites with manual spreadsheets",
    stats: [
      { icon: TrendingDown, value: "80%", label: "Reduction in document chasing time", color: "#16A34A" },
      { icon: CheckCircle, value: "100%", label: "Pass rate on Home Office visits", color: "#0D9488" },
    ],
    summary:
      "After implementing Docezy, their compliance team moved from reactive fire-fighting to proactive management. Real-time visibility across all three sites meant no document was ever missed again.",
  },
  {
    sector: "Technology Company",
    challenge:
      "Sponsor Licence at risk due to missed document renewals during a period of rapid hiring",
    stats: [
      { icon: CheckCircle, value: "0", label: "Missed renewals since go-live", color: "#0D9488" },
      { icon: TrendingUp, value: "3×", label: "Faster onboarding for sponsored workers", color: "#1D4ED8" },
    ],
    summary:
      "Docezy's automated alerts eliminated the manual tracking that was putting their licence at risk. Their compliance manager now spends hours per week on compliance, not days.",
  },
  {
    sector: "Hospitality Group",
    challenge:
      "No central system for compliance across 5 hotel properties and 200+ workers",
    stats: [
      { icon: CheckCircle, value: "5", label: "Properties managed in one platform", color: "#0D9488" },
      { icon: CheckCircle, value: "Passed", label: "First compliance audit with zero findings", color: "#16A34A" },
    ],
    summary:
      "A single platform replaced 5 separate spreadsheets and gave their operations team full visibility for the first time. Their first Home Office audit after going live passed with zero findings.",
  },
];

export default function CaseStudyList() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      {caseStudies.map((cs) => (
        <div
          key={cs.sector}
          className="bg-white rounded-card p-8"
          style={{
            borderLeft: "4px solid #1E3A5F",
            border: "1px solid #E2E8F0",
            borderLeftWidth: "4px",
            borderLeftColor: "#1E3A5F",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
          }}
        >
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left: sector + challenge + stats */}
            <div className="lg:w-2/5 flex-shrink-0">
              <p
                className="font-semibold uppercase mb-1"
                style={{ fontSize: "11px", letterSpacing: "0.08em", color: "#0D9488" }}
              >
                {cs.sector}
              </p>
              <p className="text-sm text-text-muted leading-relaxed mb-6 italic">
                &ldquo;{cs.challenge}&rdquo;
              </p>

              {/* Result stats */}
              <div className="flex flex-col gap-4">
                {cs.stats.map((stat) => (
                  <div key={stat.label} className="flex items-start gap-3">
                    <stat.icon
                      size={18}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: stat.color }}
                      strokeWidth={2}
                    />
                    <div>
                      <p
                        className="text-xl font-bold leading-none mb-0.5"
                        style={{ color: stat.color }}
                      >
                        {stat.value}
                      </p>
                      <p className="text-xs text-text-muted">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px bg-border flex-shrink-0" />

            {/* Right: summary + CTA */}
            <div className="flex flex-col justify-between flex-grow">
              <p className="text-[15px] text-text-dark leading-relaxed mb-6">
                {cs.summary}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-150"
                style={{ color: "#0D9488" }}
              >
                Read case study
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
