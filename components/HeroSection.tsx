"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

export default function HeroSection() {
  const titleRef  = useRef<HTMLHeadingElement>(null);
  const subRef    = useRef<HTMLParagraphElement>(null);
  const arrowRef  = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ delay: 0.4 });

      // Title fade + rise
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 50, letterSpacing: "0.4em" },
        { opacity: 1, y: 0, letterSpacing: "0.18em", duration: 1.6, ease: "power3.out" }
      )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
        "-=0.8"
      )
      .fromTo(
        arrowRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        "-=0.4"
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "var(--navy)" }}
    >
      {/* 3D Canvas behind everything */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
      </div>

      {/* Radial vignette overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, rgba(10,15,30,0.55) 70%, rgba(10,15,30,0.9) 100%)",
        }}
      />

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--navy))",
        }}
      />

      {/* Text overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
      >
        {/* Eyebrow */}
        <p
          className="mb-4 tracking-[0.35em] text-xs font-sans uppercase"
          style={{ color: "var(--gold)", opacity: 0.85 }}
        >
          Est. 1987 · Vile Parle, Mumbai
        </p>

        {/* Main wordmark */}
        <h1
          ref={titleRef}
          className="shimmer-text font-serif leading-none select-none"
          style={{
            fontSize: "clamp(2.8rem, 9vw, 8rem)",
            letterSpacing: "0.18em",
            opacity: 0,
          }}
        >
          SAMARTH SILVER
        </h1>

        {/* Tagline */}
        <p
          ref={subRef}
          className="mt-6 font-sans uppercase tracking-[0.28em] text-sm"
          style={{ color: "var(--gold)", opacity: 0 }}
        >
          Jewellery Since 1987
        </p>

        {/* Gold rule */}
        <div
          className="mt-8 w-16 h-px"
          style={{ background: "var(--gold)", opacity: 0.5 }}
        />

        {/* Founder */}
        <p
          className="mt-6 font-serif italic text-base"
          style={{ color: "var(--silver)", opacity: 0.7 }}
        >
          Dilip Gahalot — Founder &amp; Owner
        </p>
      </div>

      {/* Scroll arrow */}
      <div
        ref={arrowRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span
          className="font-sans uppercase tracking-widest text-xs"
          style={{ color: "var(--silver)", opacity: 0.5 }}
        >
          Scroll
        </span>
        <div className="bounce-arrow">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M10 3v14M4 11l6 6 6-6"
              stroke="var(--gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
