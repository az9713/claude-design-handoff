"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";
import SectionHeader from "./SectionHeader";
import { CraftScene, Portrait } from "./Visuals";

const TEAM = [
  { n: "Latent Kid", r: "Founder, CEO", i: 0, img: "/uploads/icon.jpg" },
  { n: "Maya Stern", r: "Head of Design", i: 1 },
  { n: "Idris Okafor", r: "Head of Engineering", i: 2 },
  { n: "Laura Bergen", r: "Head of Supply", i: 3 },
  { n: "Sam Park", r: "AI & firmware", i: 4 },
  { n: "Naomi Field", r: "Industrial design", i: 5 },
  { n: "Arjun Patel", r: "Electrical", i: 0 },
  { n: "Elena Moretti", r: "Research", i: 1 },
];

const VALUES = [
  { k: "01", t: "Hardware is a moral act.", d: "What you wear shapes how you think. We take that seriously — in what we build and what we decline." },
  { k: "02", t: "Small team, deep focus.", d: "Twenty-two people. One building. No agency account managers, no silos. The person who designs it answers the phone." },
  { k: "03", t: "Privacy is a feature, not a setting.", d: "On-device first. Your customer's conversations do not belong in our cloud, or anyone's." },
  { k: "04", t: "Ship, then iterate.", d: "We'd rather see something real in the world than something perfect on a slide." },
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      // intro image + copy fade in with slight parallax on image
      gsap.fromTo(
        root.querySelector(".about-intro-img"),
        { y: 40, opacity: 0, scale: 1.02 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".about-intro"), start: "top 80%" },
        }
      );
      gsap.fromTo(
        root.querySelectorAll(".about-intro-copy > *"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".about-intro"), start: "top 80%" },
        }
      );

      // subtle parallax on the Craft scene while scrolling
      gsap.to(root.querySelector(".about-intro-img svg"), {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector(".about-intro"),
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      // values
      gsap.fromTo(
        root.querySelectorAll(".value-item"),
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".value-list"), start: "top 85%" },
        }
      );

      // team
      gsap.fromTo(
        root.querySelectorAll(".team-card"),
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".team-grid"), start: "top 85%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="section section--white" ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="About"
          title="A studio for personal AI."
          kicker="We're twenty-two engineers, designers, and makers in Brooklyn — building the category of wearable AI with the founders brave enough to try."
        />

        <div
          className="about-intro"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
            marginBottom: 96,
          }}
        >
          <div
            className="about-intro-img"
            style={{
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "1",
              background: "var(--brand-forest)",
            }}
          >
            <CraftScene />
          </div>
          <div className="about-intro-copy">
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 32,
                fontWeight: 600,
                lineHeight: 1.15,
                margin: "0 0 20px",
                letterSpacing: "-0.015em",
              }}
            >
              We started in 2021, after leaving Apple, Nothing, and Humane.
            </h3>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--color-text-secondary)", marginBottom: 14 }}>
              We'd watched too many smart people ship clever software in hollow plastic. We wanted to build the opposite —
              hardware that earns its space on your body, with AI you trust enough to forget about.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "var(--color-text-secondary)" }}>
              Four years later we've shipped seven products, advised thirty founders, and helped three companies raise
              over $80M. We take on four clients a year. You have to ask.
            </p>
          </div>
        </div>

        <div className="value-list">
          {VALUES.map((v) => (
            <div className="value-item" key={v.k}>
              <h4>
                <span className="val-num">{v.k}</span> {v.t}
              </h4>
              <p>{v.d}</p>
            </div>
          ))}
        </div>

        <SectionHeader
          eyebrow="The team"
          title="Who you'll work with."
          centered
        />

        <div className="team-grid">
          {TEAM.map((p, i) => (
            <div className="team-card" key={`${p.n}-${i}`}>
              <div className="team-photo" style={p.img ? { padding: 0, overflow: "hidden" } : null}>
                {p.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.img}
                    alt={p.n}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <Portrait seed={p.i} bg={["#0e2a21", "#123a2d", "#1a4a38", "#0a1f18"][i % 4]} />
                )}
              </div>
              <div className="name">{p.n}</div>
              <div className="role">{p.r}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
