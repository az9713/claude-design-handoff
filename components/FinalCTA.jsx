"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";

export default function FinalCTA() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelector(".cta-banner"),
        { y: 60, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 85%" },
        }
      );
      gsap.fromTo(
        root.querySelectorAll(".cta-banner h2, .cta-banner p, .cta-banner .cta-row"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.25,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 85%" },
        }
      );

      // subtle slow pan of the ambient gold halos
      gsap.to(root.querySelector(".cta-banner"), {
        backgroundPositionX: "50%",
        duration: 12,
        ease: "none",
        repeat: -1,
        yoyo: true,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section--white" style={{ paddingTop: 48 }} ref={ref}>
      <div className="cta-banner">
        <h2>Reach your first ten thousand wearers.</h2>
        <p>We build personal AI hardware for founders with conviction and the patience to ship something real.</p>
        <div className="cta-row">
          <a href="#contact" className="btn btn--gold btn--lg">See a demo</a>
          <a href="#cases" className="btn btn--ghost btn--lg">Browse case studies</a>
        </div>
      </div>
    </section>
  );
}
