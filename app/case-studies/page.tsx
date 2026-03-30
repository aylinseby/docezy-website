import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyList from "@/components/CaseStudyList";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies — Docezy",
  description:
    "See how Docezy helps licensed organisations stay compliant and protect their Sponsor Licence.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="pt-32 pb-16 px-4 sm:px-6 lg:px-8"
          style={{ backgroundColor: "#F8FAFC" }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <p
              className="font-semibold uppercase mb-4"
              style={{ fontSize: "12px", letterSpacing: "0.08em", color: "#0D9488" }}
            >
              Case Studies
            </p>
            <h1
              className="text-[48px] sm:text-[52px] font-bold text-text-dark mb-5 leading-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              Real results, real organisations
            </h1>
            <p className="text-[17px] text-text-muted leading-relaxed max-w-2xl mx-auto">
              See how Docezy helps licensed organisations stay compliant and
              protect their Sponsor Licence.
            </p>
          </div>
        </section>

        {/* Case study cards */}
        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <CaseStudyList />
        </section>

        {/* Bottom CTA */}
        <section
          className="py-16 px-4 sm:px-6 lg:px-8"
          style={{ backgroundColor: "#F8FAFC" }}
        >
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="text-[28px] font-semibold text-text-dark mb-4"
              style={{ letterSpacing: "-0.02em" }}
            >
              Ready to protect your Sponsor Licence?
            </h2>
            <p className="text-text-muted mb-8 leading-relaxed">
              Join organisations already using Docezy to stay compliant and pass
              every Home Office inspection.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="/#pricing"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-navy text-white font-semibold rounded-btn hover:bg-[#162d4a] transition-all duration-150 text-sm"
              >
                Start Free Trial
              </a>
              <a
                href="/#pricing"
                className="inline-flex items-center justify-center px-7 py-3.5 border border-navy text-navy font-semibold rounded-btn hover:bg-navy hover:text-white transition-all duration-150 text-sm"
              >
                Book a Demo
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
