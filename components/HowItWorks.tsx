"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: 1,
    title: "Set up your organisation",
    description:
      "Create your account, add your organisation details, and configure your compliance settings in minutes.",
  },
  {
    number: 2,
    title: "Add your team and workers",
    description:
      "Invite team members with the right access levels and onboard your sponsored workers.",
  },
  {
    number: 3,
    title: "Assign compliance requirements",
    description:
      "Set document requirements, expiry thresholds, and automated reminder schedules per worker.",
  },
  {
    number: 4,
    title: "Pass every Home Office inspection",
    description:
      "Your audit trail is always up to date. Generate a full compliance report in seconds.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>(".step-item").forEach((item, i) => {
            setTimeout(() => {
              item.classList.remove("opacity-0-init");
              item.classList.add("fade-in-up");
            }, i * 100);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto" ref={sectionRef}>
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-[36px] font-semibold text-text-dark mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Up and running in hours, not weeks
          </h2>
          <p className="text-text-muted max-w-xl mx-auto text-base leading-relaxed">
            No lengthy setup. No consultants. Your team can configure and deploy
            Docezy the same day.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* SVG dashed connector — desktop only */}
          <svg
            className="hidden lg:block absolute top-[27px] left-0 w-full"
            height="2"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <line
              x1="12.5%"
              y1="1"
              x2="87.5%"
              y2="1"
              stroke="#0D9488"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step) => (
              <div
                key={step.number}
                className="step-item opacity-0-init flex flex-col items-center text-center rounded-card border border-border bg-bg p-6 transition-shadow duration-150 hover:shadow-card"
              >
                {/* Number circle */}
                <div
                  className="w-14 h-14 rounded-full bg-navy flex items-center justify-center text-white font-bold text-lg mb-5 flex-shrink-0 transition-transform duration-150"
                  style={{ boxShadow: "0 2px 8px rgba(30,58,95,0.25)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "scale(1.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                  }}
                >
                  {step.number}
                </div>
                <h3 className="text-[17px] font-semibold text-text-dark mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed max-w-[200px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
