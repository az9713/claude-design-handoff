"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap-setup";
import HeroMotionBG from "./HeroMotionBG";
import StatGrid from "./StatGrid";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function Hero() {
  const rootRef = useRef(null);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    document.documentElement.classList.add("gsap-ready");

    const ctx = gsap.context(() => {
      gsap.set(".hero-pill", { y: 20, opacity: 0, scale: 0.95 });
      gsap.set(".hero-head-line", { y: 40, opacity: 0 });
      gsap.set(".hero-head-em", { y: 30, opacity: 0 });
      gsap.set(".hero-sub", { y: 22, opacity: 0 });
      gsap.set(".hero-cta > *", { y: 22, opacity: 0 });
      gsap.set(".stat-card", { y: 50, opacity: 0, scale: 0.97 });

      const tl = gsap.timeline({ delay: 0.25 });

      tl.to(".hero-pill", { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" });
      tl.to(".hero-head-line", { y: 0, opacity: 1, duration: 1.05, ease: "power3.out" }, "-=0.55");
      tl.to(".hero-head-em", { y: 0, opacity: 1, duration: 0.95, ease: "power3.out" }, "-=0.8");
      tl.to(".hero-sub", { y: 0, opacity: 0.78, duration: 0.9, ease: "power3.out" }, "-=0.6");
      tl.to(".hero-cta > *", { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "-=0.7");

      tl.fromTo(
        ".hero-rails path",
        { strokeDashoffset: 2000, strokeDasharray: "2000 2000" },
        { strokeDashoffset: 0, duration: 2.2, ease: "power2.out" },
        "-=1.2"
      );

      tl.to(".stat-card", { y: 0, opacity: 1, scale: 1, duration: 0.9, stagger: 0.1, ease: "power3.out" }, "-=0.6");

      // Scroll-scrubbed parallax on content + rails
      gsap.to(".hero-content", {
        y: -60,
        opacity: 0.85,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to(".hero-rails", {
        y: 80,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.8 },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero hero--motion" ref={rootRef}>
      <HeroMotionBG />
      <div className="hero-rails" aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        <svg viewBox="0 0 1300 600" preserveAspectRatio="none">
          <path d="M60 40 Q60 300 160 420 L260 480" />
          <path d="M1240 40 Q1240 300 1140 420 L1040 480" />
        </svg>
      </div>
      <div className="hero-content" style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <div className="hero-pill">
          <span className="dot" /> Invite-only preview · Limited devices · Spring '26
        </div>
        <h1 className="hero-headline">
          <span className="hero-head-line">Personal AI.</span>{" "}
          <span className="em hero-head-em">Worn, not held.</span>
        </h1>
        <p className="hero-sub">
          AI Apple builds intimate AI hardware — glasses, pendants, earbuds,
          and form factors yet to be invented. Quiet tools that work with you.
        </p>
        <div className="hero-cta">
          <a href="#contact" className="btn btn--gold btn--lg">See a demo</a>
          <a href="#services" className="btn btn--ghost btn--lg">Our work</a>
        </div>

        <div className="container" style={{ padding: 0 }}>
          <StatGrid />
        </div>
      </div>
    </section>
  );
}
