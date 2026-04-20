"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";
import SectionHeader from "./SectionHeader";

const SERVICES = [
  { t: "Hardware strategy", d: "From product thesis to roadmap. We help founders decide what to build, for whom, and why now.", i: "◈" },
  { t: "Industrial design", d: "Form, finish, tactility. Premium objects that feel resolved from the first touch.", i: "◆" },
  { t: "On-device AI", d: "Private models running on the wearer. Low latency, no cloud round-trip, no data tax.", i: "◉" },
  { t: "Sensing & firmware", d: "Microphones, IMUs, optics, haptics. Reliable signal from tiny constrained boards.", i: "◎" },
  { t: "Companion apps", d: "iOS and macOS apps that make the wearable feel like part of the OS.", i: "▣" },
  { t: "Contract manufacturing", d: "Shenzhen-to-shelf. NPI, DFM, pilot runs, quality gates — we own the chain.", i: "▦" },
];

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".feature-card"),
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".feature-grid"), start: "top 85%" },
        }
      );

      // Icon wobble on card enter
      gsap.fromTo(
        root.querySelectorAll(".feature-card .icon"),
        { rotate: -8, scale: 0.85 },
        {
          rotate: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "back.out(2)",
          scrollTrigger: { trigger: root.querySelector(".feature-grid"), start: "top 80%" },
        }
      );

      // Cursor glow follow inside cards
      const cards = root.querySelectorAll(".feature-card");
      const moveHandlers = [];
      cards.forEach((card) => {
        const handler = (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        };
        card.addEventListener("mousemove", handler);
        moveHandlers.push({ card, handler });
      });

      return () => {
        moveHandlers.forEach(({ card, handler }) => card.removeEventListener("mousemove", handler));
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="section section--white" ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title={
            <>
              Everything between <em>idea</em> and <em>ship</em>.
            </>
          }
          kicker="We take personal AI hardware from napkin to store shelf. Six practices, one team, one building."
        />

        <div className="feature-grid">
          <div className="feature-card feature-card--hero">
            <div className="icon" style={{ width: 56, height: 56 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 12l4 4L20 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 style={{ fontSize: 32, maxWidth: 420 }}>
              One team, from the first sketch to the first ten thousand units.
            </h3>
            <p>Most agencies hand off. We don't. Our engineers sit next to our designers, and our supply chain lead sits next to both.</p>
            <div className="spacer" />
            <a href="#cases" className="inline-link" style={{ color: "var(--brand-gold)" }}>
              See how we work <span className="chev">›</span>
            </a>
          </div>
          <div className="feature-card feature-card--gold">
            <div className="icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 4v16M4 12h16" />
              </svg>
            </div>
            <h3>AI integration</h3>
            <p>Whisper, on-device LLMs, custom fine-tunes. We pick what's right — not what's trendy.</p>
            <div className="spacer" />
            <a className="inline-link" style={{ color: "var(--brand-forest)" }}>
              Learn more <span className="chev">›</span>
            </a>
          </div>

          {SERVICES.map((s) => (
            <div className="feature-card" key={s.t}>
              <div className="icon">
                <span style={{ fontSize: 20 }}>{s.i}</span>
              </div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              <div className="spacer" />
              <a className="inline-link">
                Learn more <span className="chev">›</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
