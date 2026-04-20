"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "./gsap-setup";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Re-usable section intro. Eyebrow, title, kicker reveal when entering viewport.
export default function SectionHeader({ eyebrow, title, kicker, centered = true, children }) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const eyebrowEl = root.querySelector(".eyebrow");
      const kickerEl = root.querySelector(".section-kicker");
      const titleEl = root.querySelector(".section-title");

      if (eyebrowEl) gsap.set(eyebrowEl, { x: -12, opacity: 0 });
      if (titleEl) gsap.set(titleEl, { y: 28, opacity: 0 });
      if (kickerEl) gsap.set(kickerEl, { y: 18, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 82%" },
      });

      if (eyebrowEl) tl.to(eyebrowEl, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out" });
      if (titleEl)
        tl.to(titleEl, { y: 0, opacity: 1, duration: 0.95, ease: "power3.out" }, "-=0.45");
      if (kickerEl)
        tl.to(kickerEl, { y: 0, opacity: 0.78, duration: 0.8, ease: "power3.out" }, "-=0.55");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={`section-header ${centered ? "is-centered" : ""}`}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      {title && <h2 className="section-title">{title}</h2>}
      {kicker && <p className="section-kicker">{kicker}</p>}
      {children}
    </div>
  );
}
