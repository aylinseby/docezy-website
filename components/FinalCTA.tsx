export default function FinalCTA() {
  return (
    <section
      className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
      style={{ backgroundColor: "#1E3A5F" }}
    >
      {/* Teal radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(13,148,136,0.20) 0%, transparent 70%)",
        }}
      />

      {/* Decorative circle outlines */}
      <div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 480,
          height: 480,
          border: "1px solid rgba(255,255,255,0.05)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 700,
          height: 700,
          border: "1px solid rgba(255,255,255,0.04)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 940,
          height: 940,
          border: "1px solid rgba(255,255,255,0.03)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2
          className="text-[36px] font-semibold text-white mb-4 leading-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          Never fail a Home Office inspection again
        </h2>
        <p className="text-blue-200 text-base leading-relaxed mb-10 max-w-xl mx-auto">
          Join organisations already protecting their Sponsor Licence with
          Docezy. Start your free 14-day trial today — no credit card required.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-navy font-semibold rounded-btn hover:bg-blue-50 transition-all duration-150 text-base"
          >
            Start Free Trial
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-btn hover:bg-white hover:text-navy transition-all duration-150 text-base"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </section>
  );
}
