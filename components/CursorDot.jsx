"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";

// Subtle cursor-follower dot that enlarges over interactive elements.
export default function CursorDot() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };
    let raf;

    const move = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      el.style.opacity = "0.85";
    };
    const leave = () => {
      el.style.opacity = "0";
    };

    const over = (e) => {
      const t = e.target;
      if (t.closest("a, button, .faq-q, .feature-card, .case-card, .t-card")) {
        gsap.to(el, { width: 32, height: 32, duration: 0.25, ease: "power2.out" });
      }
    };
    const out = (e) => {
      const t = e.target;
      if (t.closest("a, button, .faq-q, .feature-card, .case-card, .t-card")) {
        gsap.to(el, { width: 10, height: 10, duration: 0.25, ease: "power2.out" });
      }
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      el.style.transform = `translate3d(${pos.x - 5}px, ${pos.y - 5}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    window.addEventListener("mouseover", over, true);
    window.addEventListener("mouseout", out, true);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
      window.removeEventListener("mouseover", over, true);
      window.removeEventListener("mouseout", out, true);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-dot" aria-hidden />;
}
