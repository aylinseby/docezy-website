import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCardGrid from "@/components/BlogCardGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Docezy",
  description:
    "Practical advice for Home Office Sponsor Licence holders. Compliance guidance, Right to Work checks, and more.",
};

export default function BlogPage() {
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
              Resources
            </p>
            <h1
              className="text-[48px] sm:text-[52px] font-bold text-text-dark mb-5 leading-tight"
              style={{ letterSpacing: "-0.03em" }}
            >
              Insights &amp; Guidance
            </h1>
            <p className="text-[17px] text-text-muted leading-relaxed max-w-xl mx-auto">
              Practical advice for Home Office Sponsor Licence holders.
            </p>
          </div>
        </section>

        {/* Blog grid */}
        <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <BlogCardGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
