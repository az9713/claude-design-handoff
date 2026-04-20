"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "./gsap-setup";

const COLS = [
  { t: "Company", l: ["About", "Careers", "Studio", "Press"] },
  { t: "Work", l: ["Case studies", "Services", "Process", "Clients"] },
  { t: "Contact", l: ["az9713@ai-apple.com", "650-008-05514", "Brooklyn, NY", "Book a call"] },
];

export default function Footer() {
  const ref = useRef(null);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".footer-top > *"),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 90%" },
        }
      );
      gsap.fromTo(
        root.querySelector(".footer-bottom"),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 92%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={ref}>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand">
              AI Apple<span className="dot">.</span>
            </div>
            <div className="footer-tag">A studio for personal AI hardware. Worn, not held.</div>
          </div>
          {COLS.map((c) => (
            <div className="footer-col" key={c.t}>
              <div className="footer-col-title">{c.t}</div>
              {c.l.map((x) => (
                <a key={x}>{x}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div>© {year} AI Apple Studio. All rights reserved.</div>
          <div>
            <a>Privacy</a>
            <a>Terms</a>
            <a>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
