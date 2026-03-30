"use client";

import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "£99",
    period: "/month",
    description: "For smaller organisations managing a single entity.",
    featured: false,
    features: [
      "1 organisation",
      "Up to 50 workers",
      "Document management",
      "Email reminders",
      "Basic compliance reports",
    ],
    cta: "Get started",
    ctaHref: "#",
    ctaVariant: "ghost" as const,
  },
  {
    name: "Professional",
    price: "£249",
    period: "/month",
    description: "For growing organisations managing multiple licensed entities.",
    featured: true,
    badge: "Most Popular",
    features: [
      "Up to 5 organisations",
      "Unlimited workers",
      "Custom compliance workflows",
      "Advanced expiry alerts",
      "Full inspection-ready reports",
      "Priority support",
    ],
    cta: "Start free trial",
    ctaHref: "#",
    ctaVariant: "primary" as const,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: " pricing",
    description: "For large organisations or compliance consultancies.",
    featured: false,
    features: [
      "Unlimited organisations",
      "White-label option",
      "Dedicated account manager",
      "SLA guarantee",
      "Custom integrations",
    ],
    cta: "Contact sales →",
    ctaHref: "#",
    ctaVariant: "ghost" as const,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-bg py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="font-semibold uppercase mb-3"
            style={{ fontSize: "12px", letterSpacing: "0.08em", color: "#0D9488" }}
          >
            Transparent Pricing
          </p>
          <h2
            className="text-[36px] font-semibold text-text-dark mb-4"
            style={{ letterSpacing: "-0.02em" }}
          >
            Simple plans for every organisation
          </h2>
          <p className="text-text-muted text-base">
            No hidden fees. Cancel anytime. Scale as your team grows.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="relative flex flex-col bg-card rounded-card overflow-hidden"
              style={
                plan.featured
                  ? {
                      border: "2px solid #1E3A5F",
                      boxShadow:
                        "0 0 0 1px #0D9488, 0 8px 32px rgba(13,148,136,0.15)",
                    }
                  : {
                      border: "1px solid #E2E8F0",
                      boxShadow:
                        "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
                    }
              }
            >
              {/* Featured top accent area */}
              {plan.featured && (
                <div
                  className="px-8 pt-6 pb-4"
                  style={{
                    background: "linear-gradient(180deg, #F0FDFA 0%, #ffffff 100%)",
                    borderBottom: "1px solid #CCFBF1",
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-text-muted uppercase tracking-wide">
                      {plan.name}
                    </p>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: "#0D9488", color: "#fff" }}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-0.5 mb-1">
                    <span className="text-[38px] font-bold text-text-dark leading-none">
                      {plan.price}
                    </span>
                    <span className="text-text-muted text-sm font-medium">{plan.period}</span>
                  </div>
                  <p className="text-sm text-text-muted leading-relaxed">{plan.description}</p>
                </div>
              )}

              {/* Card body */}
              <div className={`flex flex-col flex-grow ${plan.featured ? "p-8 pt-6" : "p-8"}`}>
                {/* Non-featured plan header */}
                {!plan.featured && (
                  <div className="mb-6">
                    <p className="text-sm font-semibold text-text-muted uppercase tracking-wide mb-2">
                      {plan.name}
                    </p>
                    <div className="flex items-baseline gap-0.5 mb-2">
                      <span className="text-[38px] font-bold text-text-dark leading-none">
                        {plan.price}
                      </span>
                      <span className="text-text-muted text-sm font-medium">{plan.period}</span>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed">{plan.description}</p>
                  </div>
                )}

                {/* Features */}
                <ul className="flex flex-col gap-3 mb-8 flex-grow">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-text-dark">
                      <Check
                        size={15}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: "#0D9488" }}
                        strokeWidth={2.5}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={plan.ctaHref}
                  className={`w-full py-3 text-center font-semibold rounded-btn text-sm transition-all duration-150 ${
                    plan.ctaVariant === "primary"
                      ? "bg-navy text-white hover:bg-[#162d4a]"
                      : "border border-navy text-navy hover:bg-navy hover:text-white"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
