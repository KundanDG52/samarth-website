"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const QUOTE = "Every piece tells a story of silver, skill, and soul.";

function splitWords(text: string): string[] {
  return text.split(" ");
}

export default function AboutSection() {
  const sectionRef   = useRef<HTMLDivElement>(null);
  const portraitRef  = useRef<HTMLDivElement>(null);
  const quoteRef     = useRef<HTMLParagraphElement>(null);
  const paraRef      = useRef<HTMLParagraphElement>(null);
  const lineRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !quoteRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Word-by-word reveal
      const spans = quoteRef.current!.querySelectorAll(".word-span");
      gsap.from(spans, {
        opacity: 0,
        y: 40,
        stagger: 0.07,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: quoteRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      // Paragraph fade
      gsap.from(paraRef.current, {
        opacity: 0,
        y: 24,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      // Gold line grow
      gsap.from(lineRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Portrait parallax
      gsap.fromTo(
        portraitRef.current,
        { y: 60 },
        {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.4,
          },
        }
      );
    });
    return () => mm.revert();
  }, []);

  const words = splitWords(QUOTE);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex items-center px-6 py-16 md:py-24"
      style={{ background: "var(--navy)" }}
    >
      {/* Subtle background texture grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">

        {/* LEFT — Portrait placeholder */}
        <div
          ref={portraitRef}
          className="flex flex-col items-center"
        >
          <div
            className="relative w-full max-w-xs mx-auto"
            style={{ aspectRatio: "3/4" }}
          >
            {/* Outer gold border frame */}
            <div
              className="absolute inset-0 rounded"
              style={{
                border: "1px solid var(--gold)",
                transform: "translate(12px, 12px)",
                opacity: 0.4,
              }}
            />
            {/* Main card */}
            <div
              className="relative w-full h-full rounded flex flex-col items-center justify-end pb-8"
              style={{
                background:
                  "linear-gradient(160deg, #1a1e2e 0%, #0e1220 60%, #0a0d18 100%)",
                border: "1px solid rgba(184,151,58,0.45)",
              }}
            >
              {/* Silhouette shape */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 120 160"
                  width="55%"
                  fill="none"
                  style={{ opacity: 0.18 }}
                >
                  <ellipse cx="60" cy="42" rx="28" ry="30" fill="var(--silver)" />
                  <path
                    d="M10 160 Q10 95 60 90 Q110 95 110 160Z"
                    fill="var(--silver)"
                  />
                </svg>
              </div>
              {/* Corner ornaments */}
              {[
                "top-3 left-3",
                "top-3 right-3 rotate-90",
                "bottom-16 left-3 -rotate-90",
                "bottom-16 right-3 rotate-180",
              ].map((pos, i) => (
                <div key={i} className={`absolute ${pos}`}>
                  <svg width="14" height="14" viewBox="0 0 14 14">
                    <path d="M1 1 H6 M1 1 V6" stroke="var(--gold)" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
              ))}
              {/* Name label */}
              <div className="relative z-10 text-center">
                <div
                  className="h-px w-16 mx-auto mb-4"
                  style={{ background: "var(--gold)", opacity: 0.6 }}
                />
                <p
                  className="font-serif text-base"
                  style={{ color: "var(--cream)" }}
                >
                  Dilip Gahalot
                </p>
                <p
                  className="font-sans uppercase tracking-widest text-xs mt-1"
                  style={{ color: "var(--gold)", opacity: 0.8 }}
                >
                  Founder · Est. 1987
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Quote + text */}
        <div className="flex flex-col gap-8">
          {/* Gold eyebrow */}
          <p
            className="font-sans uppercase tracking-[0.3em] text-xs"
            style={{ color: "var(--gold)" }}
          >
            Our Story
          </p>

          {/* Gold grow line */}
          <div
            ref={lineRef}
            className="h-px w-12"
            style={{ background: "var(--gold)", opacity: 0.7 }}
          />

          {/* Word-reveal quote */}
          <p
            ref={quoteRef}
            className="font-serif leading-snug"
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 2.6rem)",
              color: "var(--cream)",
            }}
          >
            {words.map((word, i) => (
              <span key={i} className="word-span" style={{ marginRight: "0.3em" }}>
                {word}
              </span>
            ))}
          </p>

          {/* Body paragraph */}
          <p
            ref={paraRef}
            className="font-sans leading-relaxed text-base"
            style={{ color: "var(--silver)", opacity: 0.85, maxWidth: "42ch" }}
          >
            Samarth Silver Jewellery was born in 1987 in the heart of Vile Parle
            East, Mumbai. Dilip Gahalot built the business on a single
            conviction — that silver, shaped with patience and mastery, becomes
            more than ornament. It becomes heirloom. Over three and a half
            decades, that conviction has never wavered. Every ring, every chain,
            every stud is still made with the same hands-on care that opened
            our doors.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5 mt-2">
            {[
              ["1987", "Founded"],
              ["37+",  "Years"],
              ["∞",    "Pieces crafted"],
            ].map(([num, label]) => (
              <div key={label}>
                <div
                  className="font-serif text-3xl"
                  style={{ color: "var(--gold)" }}
                >
                  {num}
                </div>
                <div
                  className="font-sans uppercase tracking-widest text-xs mt-1"
                  style={{ color: "var(--silver)", opacity: 0.6 }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
