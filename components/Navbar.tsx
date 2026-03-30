"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Case Studies", href: "/case-studies" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border transition-all duration-150"
        style={{
          boxShadow: scrolled
            ? "0 1px 0 #E2E8F0, 0 4px 12px rgba(0,0,0,0.06)"
            : "0 1px 0 #E2E8F0, 0 4px 12px rgba(0,0,0,0.04)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo — two-tone: "Doc" navy, "ezy" teal */}
            <a
              href="/"
              className="font-bold text-xl tracking-tight select-none"
              onClick={closeMenu}
            >
              <span className="text-navy">Doc</span>
              <span style={{ color: "#0D9488" }}>ezy</span>
            </a>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[14px] font-[500] text-text-muted hover:text-text-dark transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#pricing"
                className="px-4 py-2 text-sm font-medium text-navy border border-navy rounded-btn hover:bg-navy hover:text-white transition-all duration-150"
              >
                Book a Demo
              </a>
              <a
                href="#pricing"
                className="px-4 py-2 text-sm font-medium bg-navy text-white rounded-btn hover:bg-[#162d4a] transition-all duration-150"
              >
                Start Free Trial
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 text-text-dark rounded-md hover:bg-gray-100 transition-colors duration-150"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-40 bg-white flex flex-col pt-16 transition-opacity duration-150 md:hidden ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 pt-8 gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMenu}
              className="py-3 text-lg font-medium text-text-dark border-b border-border hover:text-navy transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-6">
            <a
              href="#pricing"
              onClick={closeMenu}
              className="w-full py-3 text-center font-medium text-navy border border-navy rounded-btn hover:bg-navy hover:text-white transition-all duration-150"
            >
              Book a Demo
            </a>
            <a
              href="#pricing"
              onClick={closeMenu}
              className="w-full py-3 text-center font-medium bg-navy text-white rounded-btn hover:bg-[#162d4a] transition-all duration-150"
            >
              Start Free Trial
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
