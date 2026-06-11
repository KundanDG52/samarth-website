"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  "37+ Years of Craft",
  "Pure Silver",
  "Vile Parle | Mumbai",
  "Since 1986",
  "925 Sterling Silver",
  "Timeless Elegance",
  "Experience",
  "Trust",
];

export default function HeritageStrip() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current!;
      const totalWidth = track.scrollWidth / 2; // half because items doubled

      const tween = gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${totalWidth * 1.5}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Fade in items from below on first entry
      const items = track.querySelectorAll(".heritage-item");
      gsap.from(items, {
        opacity: 0,
        y: 30,
        stagger: 0.08,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      return () => {
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background: "var(--charcoal)",
        borderTop: "1px solid rgba(184,151,58,0.2)",
        borderBottom: "1px solid rgba(184,151,58,0.2)",
      }}
    >
      <div className="h-screen flex items-center">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 h-full w-32 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--charcoal), transparent)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 h-full w-32 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, var(--charcoal), transparent)",
          }}
        />

        <div
          ref={trackRef}
          className="flex items-center gap-0 whitespace-nowrap will-change-transform"
          style={{ paddingLeft: "6rem" }}
        >
          {ITEMS.map((item, i) => (
            <div key={i} className="heritage-item flex items-center gap-0">
              <span
                className="font-serif italic px-10 py-2"
                style={{
                  fontSize: "clamp(1.4rem, 3vw, 2.4rem)",
                  color: i % 2 === 0 ? "var(--cream)" : "var(--silver)",
                  letterSpacing: "0.04em",
                }}
              >
                {item}
              </span>
              <div className="gold-sep" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
