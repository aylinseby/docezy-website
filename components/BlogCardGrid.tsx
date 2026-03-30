"use client";

import { ArrowRight } from "lucide-react";

const posts = [
  {
    category: "Compliance",
    title: "What triggers a Home Office compliance visit?",
    excerpt:
      "Understanding the factors that prompt the Home Office to inspect your organisation — and how to be ready.",
    date: "14 March 2026",
  },
  {
    category: "Right to Work",
    title: "Right to Work checks: what every employer must know",
    excerpt:
      "A clear breakdown of your legal obligations before employing overseas workers under your Sponsor Licence.",
    date: "7 March 2026",
  },
  {
    category: "Sponsor Licence",
    title: "How to maintain your Sponsor Licence in 2026",
    excerpt:
      "The Home Office expects more from sponsors each year. Here is what you need to stay fully compliant.",
    date: "28 February 2026",
  },
  {
    category: "Document Management",
    title: "5 document errors that cost organisations their licence",
    excerpt:
      "Real-world mistakes that resulted in Sponsor Licence suspensions — and exactly how to avoid them.",
    date: "21 February 2026",
  },
  {
    category: "Compliance",
    title: "Building an audit-ready compliance process from scratch",
    excerpt:
      "A practical step-by-step guide to setting up a compliance process that passes every Home Office inspection.",
    date: "14 February 2026",
  },
  {
    category: "Sponsor Licence",
    title: "What to do if your Sponsor Licence is suspended",
    excerpt:
      "If you receive a suspension notice from the Home Office, these are the steps you must take immediately.",
    date: "7 February 2026",
  },
];

const categoryColors: Record<string, { bg: string; text: string }> = {
  Compliance: { bg: "#F0FDFA", text: "#0D9488" },
  "Right to Work": { bg: "#EFF6FF", text: "#1D4ED8" },
  "Sponsor Licence": { bg: "#F0FDF4", text: "#16A34A" },
  "Document Management": { bg: "#FFF7ED", text: "#C2410C" },
};

export default function BlogCardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => {
        const color = categoryColors[post.category] ?? { bg: "#F0FDFA", text: "#0D9488" };
        return (
          <article
            key={post.title}
            className="bg-white rounded-card flex flex-col cursor-default"
            style={{
              border: "1px solid #E2E8F0",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)",
              transition: "box-shadow 200ms ease, border-color 200ms ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "0 4px 12px rgba(0,0,0,0.10), 0 8px 24px rgba(0,0,0,0.06)";
              el.style.borderColor = "#0D9488";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)";
              el.style.borderColor = "#E2E8F0";
            }}
          >
            <div className="p-6 flex flex-col flex-grow">
              {/* Category badge */}
              <span
                className="inline-block self-start text-xs font-semibold px-2.5 py-1 rounded-full mb-4"
                style={{ backgroundColor: color.bg, color: color.text }}
              >
                {post.category}
              </span>

              {/* Title */}
              <h2 className="text-[17px] font-semibold text-navy mb-2 leading-snug flex-grow">
                {post.title}
              </h2>

              {/* Excerpt */}
              <p className="text-sm text-text-muted leading-relaxed mb-5 line-clamp-2">
                {post.excerpt}
              </p>

              {/* Footer row */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                <span className="text-xs text-text-muted">{post.date}</span>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 text-xs font-semibold transition-colors duration-150"
                  style={{ color: "#0D9488" }}
                >
                  Read more
                  <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
