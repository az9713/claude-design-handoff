"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";
import SectionHeader from "./SectionHeader";
import { AIGlasses, AIPendant, AIEarbuds, AIRing } from "./Visuals";

const CASES = [
  {
    tag: ["Glasses", "Consumer"],
    title: "Aperture — ambient AI glasses for field researchers",
    body: "We took a seed-stage founder from sketches to 2,400 units shipped in fourteen months. Custom SoC, on-device transcription, six-hour battery.",
    m: [{ k: "Units shipped", v: "2,400" }, { k: "Time to ship", v: "14 mo" }, { k: "BOM reduced", v: "−38%" }],
    kind: "glasses",
  },
  {
    tag: ["Pendant", "Healthcare"],
    title: "Oris — a pendant that listens for care moments",
    body: "For a dementia-care startup. On-device model identifies distress without streaming audio. Cleared FDA 510(k) in ten months.",
    m: [{ k: "Latency", v: "180ms" }, { k: "Accuracy", v: "94.2%" }, { k: "Privacy", v: "On-device" }],
    kind: "pendant",
  },
  {
    tag: ["Earbuds", "Enterprise"],
    title: "Relay — AI earbuds for operating theatres",
    body: "Real-time translation and hands-free annotation for surgical teams. Sterilizable, IPX7, zero-cloud.",
    m: [{ k: "Languages", v: "26" }, { k: "Sites", v: "48" }, { k: "Surgeon NPS", v: "71" }],
    kind: "earbuds",
  },
  {
    tag: ["New form factor", "Lifestyle"],
    title: "Halo — a ring that learns your day",
    body: "Invited our client to invent a new category. Haptic-only interface, no screen. Six-month beta sold out in ninety seconds.",
    m: [{ k: "Preorders", v: "18k" }, { k: "Sellout", v: "90s" }, { k: "Round raised", v: "$22M" }],
    kind: "ring",
  },
];

const visual = (k) => {
  if (k === "glasses") return <AIGlasses w={320} />;
  if (k === "pendant") return <AIPendant w={180} />;
  if (k === "earbuds") return <AIEarbuds w={240} />;
  return <AIRing w={180} />;
};

export default function CaseStudies() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".case-card"),
        { y: 60, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".case-grid"), start: "top 85%" },
        }
      );

      // parallax the artwork inside media boxes
      root.querySelectorAll(".case-card .case-media").forEach((media) => {
        const svg = media.querySelector("svg");
        if (!svg) return;
        gsap.to(svg, {
          yPercent: -12,
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="cases" className="section section--white" ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="Case studies"
          title="Shipped, in the world, on people."
          kicker="Four recent projects. Each one a new category, each one a new lesson."
        />
        <div className="case-grid">
          {CASES.map((c, i) => (
            <article className="case-card" key={i}>
              <div className="case-media">{visual(c.kind)}</div>
              <div className="case-body">
                <div className="case-meta">
                  {c.tag.map((t, j) => (
                    <span key={j}>
                      {t}
                      {j < c.tag.length - 1 ? " ·" : ""}
                    </span>
                  ))}
                </div>
                <h4>{c.title}</h4>
                <p>{c.body}</p>
                <div className="metrics-row">
                  {c.m.map((m, j) => (
                    <div className="m" key={j}>
                      <div className="v">{m.v}</div>
                      <div className="k">{m.k}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
