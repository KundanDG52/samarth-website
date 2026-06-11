"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    num: "01",
    title: "Rings & Bands",
    line: "Worn on the finger, carried in the soul.",
    bg: "#0A0F1E",
  },
  {
    num: "02",
    title: "Necklaces & Chains",
    line: "Silver that falls as gracefully as light on water.",
    bg: "#111827",
  },
  {
    num: "03",
    title: "Earrings & Studs",
    line: "Quiet brilliance. Crafted to be noticed.",
    bg: "#1C1C2E",
  },
];

export default function ShowcaseSection() {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const cardsRef    = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

      // Pin the section, animate cards in sequence
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${cards.length * 100}vh`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return; // first card starts visible

        // Slide current card in from right
        tl.fromTo(
          card,
          { x: "100%", opacity: 0 },
          { x: "0%", opacity: 1, ease: "power2.inOut", duration: 0.5 },
          i * 0.5
        );

        // Previous card scales back
        if (cards[i - 1]) {
          tl.to(
            cards[i - 1],
            { scale: 0.94, opacity: 0.35, ease: "power2.inOut", duration: 0.5 },
            i * 0.5
          );
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative w-full h-screen overflow-hidden"
      style={{ background: "var(--navy)" }}
    >
      {/* Eyebrow label */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 z-30 text-center">
        <p
          className="font-sans uppercase tracking-[0.3em] text-xs"
          style={{ color: "var(--gold)", opacity: 0.7 }}
        >
          Our Craft
        </p>
      </div>

      {/* Cards stack */}
      <div className="showcase-track absolute inset-0">
        {CARDS.map((card, i) => (
          <div
            key={card.num}
            ref={(el) => { cardsRef.current[i] = el; }}
            className="absolute inset-0 flex items-center justify-center px-6"
            style={{
              background: card.bg,
              zIndex: i + 1,
              transform: i === 0 ? "translateX(0%)" : "translateX(100%)",
              opacity: i === 0 ? 1 : 0,
              willChange: "transform, opacity",
            }}
          >
            {/* Decorative top border line */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)", opacity: 0.4 }}
            />

            <div className="text-center max-w-2xl">
              {/* Large number */}
              <div
                className="font-serif mb-6 leading-none select-none"
                style={{
                  fontSize: "clamp(6rem, 18vw, 14rem)",
                  color: "transparent",
                  WebkitTextStroke: "1px rgba(184,151,58,0.25)",
                  lineHeight: 1,
                }}
              >
                {card.num}
              </div>

              {/* Gold rule */}
              <div
                className="w-12 h-px mx-auto mb-6"
                style={{ background: "var(--gold)", opacity: 0.6 }}
              />

              {/* Title */}
              <h2
                className="font-serif mb-4"
                style={{
                  fontSize: "clamp(1.8rem, 5vw, 3.6rem)",
                  color: "var(--cream)",
                  letterSpacing: "0.06em",
                }}
              >
                {card.title}
              </h2>

              {/* Evocative line */}
              <p
                className="font-serif italic text-lg"
                style={{ color: "var(--silver)", opacity: 0.7 }}
              >
                {card.line}
              </p>
            </div>

            {/* Bottom corner ornaments */}
            <div className="absolute bottom-10 left-10 opacity-20">
              <svg width="40" height="40" viewBox="0 0 40 40">
                <path d="M2 2 H18 M2 2 V18" stroke="var(--gold)" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
            <div className="absolute bottom-10 right-10 opacity-20 rotate-180">
              <svg width="40" height="40" viewBox="0 0 40 40">
                <path d="M2 2 H18 M2 2 V18" stroke="var(--gold)" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Progress dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex gap-2">
        {CARDS.map((c, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: i === 0 ? "var(--gold)" : "rgba(192,192,192,0.3)" }}
          />
        ))}
      </div>
    </section>
  );
}
