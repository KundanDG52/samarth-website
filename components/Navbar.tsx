"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Heritage", href: "#hero"    },
  { label: "About",    href: "#about"   },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const navRef                        = useRef<HTMLElement>(null);
  const [scrolled,  setScrolled]      = useState(false);
  const [menuOpen,  setMenuOpen]      = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(navRef.current, {
        y: -60, opacity: 0, duration: 1, delay: 1.2, ease: "power2.out",
      });
    });
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { mm.revert(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const hasBg = scrolled || menuOpen;

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background:    hasBg ? "rgba(10,15,30,0.97)" : "transparent",
        backdropFilter: hasBg ? "blur(12px)" : "none",
        borderBottom:  hasBg ? "1px solid rgba(184,151,58,0.15)" : "1px solid transparent",
      }}
    >
      {/* Top bar */}
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#hero"
          className="font-serif tracking-widest text-sm"
          style={{ color: "var(--cream)" }}
        >
          SAMARTH<span style={{ color: "var(--gold)" }}> SILVER</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="font-sans uppercase tracking-widest text-xs transition-colors duration-200"
                style={{ color: "var(--silver)", opacity: 0.7 }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "var(--gold)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "var(--silver)")
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="tel:+919930071726"
          className="hidden md:flex items-center gap-2 font-sans text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition-all duration-200"
          style={{ border: "1px solid rgba(184,151,58,0.5)", color: "var(--gold)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "rgba(184,151,58,0.12)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
          }}
        >
          Call Us
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <div className="flex flex-col gap-[5px]">
            <span style={{
              display: "block", height: "1px", width: "22px",
              background: "var(--cream)",
              transition: "transform 0.3s ease",
              transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none",
            }} />
            <span style={{
              display: "block", height: "1px", width: "22px",
              background: "var(--cream)",
              transition: "opacity 0.3s ease",
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: "block", height: "1px", width: "22px",
              background: "var(--cream)",
              transition: "transform 0.3s ease",
              transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : "none",
            }} />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden"
        style={{
          maxHeight: menuOpen ? "280px" : "0px",
          transition: "max-height 0.35s ease",
          borderTop: menuOpen ? "1px solid rgba(184,151,58,0.12)" : "none",
        }}
      >
        <ul className="px-6 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-sans uppercase tracking-[0.25em] text-sm block py-1"
                style={{ color: "var(--silver)" }}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-1">
            <a
              href="tel:+919930071726"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm"
              style={{ border: "1px solid rgba(184,151,58,0.5)", color: "var(--gold)" }}
            >
              Call Us
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
