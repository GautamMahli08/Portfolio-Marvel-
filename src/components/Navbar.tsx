"use client";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home",       href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects" },
  { label: "Skills",     href: "#skills" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [visible,   setVisible]   = useState(false); // ✅ hidden until intro ends

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ✅ Poll for data-ready attribute set by FrameCanvas after 41s intro
  useEffect(() => {
    const check = setInterval(() => {
      if (document.body.getAttribute("data-ready") === "true") {
        setVisible(true);
        clearInterval(check);
      }
    }, 200);
    return () => clearInterval(check);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-3 pointer-events-none"
      }`}
      style={{
        background:    scrolled ? "rgba(0,0,0,0.6)"              : "transparent",
        backdropFilter: scrolled ? "blur(12px)"                  : "none",
        borderBottom:  scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <span
          className="text-white font-bold text-xl tracking-tight cursor-pointer"
          onClick={() => scrollTo("#home")}
        >
          Gautam Kumar Mahli<span className="text-zinc-400">.</span>
        </span>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => scrollTo(link.href)}
                className="text-zinc-300 hover:text-white text-sm tracking-widest uppercase transition-colors duration-200"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="mailto:mahligautam83@gmail.com"
          className="hidden md:block px-5 py-2 border border-white/20 rounded-full text-white text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300"
        >
          Hire Me
        </a>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl px-6 pb-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-zinc-300 hover:text-white text-sm tracking-widest uppercase text-left py-2 border-b border-white/5 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href="mailto:mahligautam83@gmail.com"
            className="mt-2 px-5 py-3 border border-white/20 rounded-full text-white text-xs tracking-widest uppercase text-center hover:bg-white hover:text-black transition-all duration-300"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
