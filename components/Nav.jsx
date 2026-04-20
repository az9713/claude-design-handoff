"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "./gsap-setup";

const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "cases", label: "Case studies" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nav = navRef.current;
      if (nav) {
        if (y > 40) {
          nav.style.background = "rgba(0,0,0,0.92)";
          nav.style.boxShadow = "0 4px 24px rgba(0,0,0,0.25)";
        } else {
          nav.style.background = "rgba(0,0,0,0.78)";
          nav.style.boxShadow = "none";
        }
      }
      for (const s of NAV) {
        const el = document.getElementById(s.id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 120 && r.bottom >= 200) {
            setActive(s.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      ".nav-brand",
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.1 }
    );
    tl.fromTo(
      ".nav-link",
      { y: -14, opacity: 0 },
      { y: 0, opacity: 0.82, duration: 0.5, stagger: 0.06, ease: "power3.out" },
      "-=0.45"
    );
    tl.fromTo(
      ".nav-cta > *",
      { y: -14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" },
      "-=0.3"
    );
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 52, behavior: "smooth" });
    }
  };

  return (
    <nav className="nav" ref={navRef}>
      <div className="nav-inner">
        <a href="#home" className="nav-brand" onClick={(e) => handleClick(e, "home")}>
          <span className="nav-brand-mark">◉</span>
          AI Apple
        </a>
        <div className="nav-links">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={(e) => handleClick(e, n.id)}
              className={`nav-link ${active === n.id ? "is-active" : ""}`}
            >
              {n.label}
            </a>
          ))}
        </div>
        <div className="nav-cta">
          <a
            href="#contact"
            className="btn btn--gold"
            onClick={(e) => handleClick(e, "contact")}
          >
            See a demo
          </a>
        </div>
      </div>
    </nav>
  );
}
