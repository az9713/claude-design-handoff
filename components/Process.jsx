"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";
import SectionHeader from "./SectionHeader";

const STEPS = [
  { n: "Step 01", t: "Define", d: "Two weeks on thesis: what problem, what wearer, what form factor. We write the press release first." },
  { n: "Step 02", t: "Prototype", d: "Foam, resin, breadboards. Six iterations before anyone writes production firmware." },
  { n: "Step 03", t: "Refine", d: "Industrial design, firmware, app, and model tuned in parallel. Weekly demos to your team." },
  { n: "Step 04", t: "Ship", d: "NPI in Shenzhen, pilot run, DFM, packaging, launch. We stay through the first customer." },
];

export default function Process() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".process-step"),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".process"), start: "top 85%" },
        }
      );

      // subtle floating idle on hover target
      gsap.to(root.querySelectorAll(".process-step .num"), {
        x: 4,
        duration: 1.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.2, from: "start" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section--light" ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="How we work"
          title="Four stages. No surprises."
          kicker="A practiced sequence — refined over seven shipped products. Fixed fee per stage."
        />
        <div className="process">
          {STEPS.map((s) => (
            <div className="process-step" key={s.n}>
              <div className="num">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
