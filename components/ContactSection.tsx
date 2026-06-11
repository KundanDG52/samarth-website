"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ParticleCanvas = dynamic(() => import("./ParticleCanvas"), { ssr: false });

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(Array.from(contentRef.current!.children), {
        opacity: 0,
        y: 36,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "var(--navy)" }}
    >
      {/* Top border line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          opacity: 0.35,
        }}
      />

      {/* Particle canvas */}
      <div className="absolute inset-0 z-0">
        <ParticleCanvas />
      </div>

      {/* Radial overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(10,15,30,0.2) 0%, rgba(10,15,30,0.85) 100%)",
        }}
      />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-20 w-full max-w-lg mx-auto text-center px-6 py-24 flex flex-col items-center gap-5"
      >
        {/* Eyebrow */}
        <p
          className="font-sans uppercase tracking-[0.35em] text-xs"
          style={{ color: "var(--gold)", opacity: 0.85 }}
        >
          Get In Touch
        </p>

        {/* Heading — shimmer to match hero */}
        <h2
          className="shimmer-text font-serif"
          style={{
            fontSize: "clamp(2.6rem, 8vw, 6rem)",
            letterSpacing: "0.1em",
            lineHeight: 1.05,
          }}
        >
          Contact Us
        </h2>

        {/* Gold rule */}
        <div className="w-16 h-px" style={{ background: "var(--gold)", opacity: 0.5 }} />

        {/* Address card */}
        <div
          className="w-full mt-2 px-6 py-7 rounded-sm flex flex-col items-center gap-3"
          style={{
            border: "1px solid rgba(184,151,58,0.25)",
            background: "rgba(10,15,30,0.55)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Corner ornaments */}
          {(["top-3 left-3", "top-3 right-3 rotate-90", "bottom-3 left-3 -rotate-90", "bottom-3 right-3 rotate-180"] as const).map(
            (pos, i) => (
              <div key={i} className={`absolute ${pos} opacity-40`}>
                <svg width="12" height="12" viewBox="0 0 12 12">
                  <path d="M1 1 H5 M1 1 V5" stroke="var(--gold)" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>
            )
          )}

          <div
            className="px-3 py-1 rounded-sm"
            style={{
              border: "1px solid rgba(184,151,58,0.4)",
              background: "rgba(184,151,58,0.08)",
            }}
          >
            <span
              className="font-sans uppercase tracking-[0.3em] text-xs"
              style={{ color: "var(--gold)" }}
            >
              Est. 1987
            </span>
          </div>

          <p className="font-serif text-xl mt-1" style={{ color: "var(--cream)" }}>
            Samarth Silver Jewellery
          </p>
          <p
            className="font-sans text-sm tracking-wide text-center"
            style={{ color: "var(--silver)", opacity: 0.75 }}
          >
            Vile Parle East, Mumbai — 400 057
          </p>

          <div className="w-8 h-px my-1" style={{ background: "var(--gold)", opacity: 0.3 }} />

          <p className="font-serif italic text-sm" style={{ color: "var(--silver)", opacity: 0.7 }}>
            Dilip Gahalot — Founder &amp; Owner
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-1 w-full sm:w-auto">
          <a
            href="tel:+919930071726"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3 rounded-sm transition-all duration-200"
            style={{ border: "1px solid rgba(184,151,58,0.5)", color: "var(--gold)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(184,151,58,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span className="font-sans uppercase tracking-widest text-xs">Call Us</span>
          </a>

          <a
            href="https://wa.me/919930071726"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3 rounded-sm transition-all duration-200"
            style={{ border: "1px solid rgba(37,211,102,0.4)", color: "#25D366" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(37,211,102,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="font-sans uppercase tracking-widest text-xs">WhatsApp</span>
          </a>
        </div>

        {/* GST */}
        <p
          className="font-mono text-xs tracking-wider mt-2"
          style={{ color: "var(--silver)", opacity: 0.38 }}
        >
          GST: 27AABPG2689J1ZI
        </p>
      </div>

      {/* Bottom wordmark */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none">
        <p
          className="font-sans uppercase tracking-[0.4em] text-xs"
          style={{ color: "var(--silver)", opacity: 0.22 }}
        >
          Samarth Silver · Since 1987
        </p>
      </div>
    </section>
  );
}
