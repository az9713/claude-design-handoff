"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap-setup";

const LOGOS = ["AKANE", "Northfield", "Meridian", "SERIF.CO", "Kinokuni", "Delta Labs", "Plaintext"];

export default function LogoStrip() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".eyebrow-handwritten",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 85%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  // Duplicate the logos so the marquee loop is seamless.
  const strip = [...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <section className="logo-strip" ref={rootRef}>
      <div className="eyebrow-handwritten">Trusted by founders.</div>
      <div className="logo-marquee-wrap">
        <div className="logo-marquee">
          {strip.map((l, i) => (
            <span className="brand" key={`${l}-${i}`}>
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
