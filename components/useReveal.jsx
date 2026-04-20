"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap-setup";

// Scroll-triggered reveal. Element fades and rises into place
// when it enters the viewport. Automatically animates children
// matching the selector, or the root element itself.
export function useReveal({
  selector = "[data-reveal]",
  y = 28,
  opacity = 0,
  duration = 0.9,
  stagger = 0.08,
  delay = 0,
  ease = "power3.out",
  start = "top 85%",
  once = true,
} = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = selector ? root.querySelectorAll(selector) : [root];
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity, scale: 1 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease,
          scrollTrigger: {
            trigger: root,
            start,
            toggleActions: once ? "play none none none" : "play reverse play reverse",
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [selector, y, opacity, duration, stagger, delay, ease, start, once]);

  return ref;
}

// Split a string into word-wrapped <span> for line-reveal animations.
export function splitWords(text) {
  return text.split(/(\s+)/).map((chunk, i) => {
    if (/^\s+$/.test(chunk)) return chunk;
    return (
      <span className="split-word" key={i}>
        <span>{chunk}</span>
      </span>
    );
  });
}
