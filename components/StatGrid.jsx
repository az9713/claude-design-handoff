"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap-setup";
import { TeamScene } from "./Visuals";

// Animated number count-up
function useCountUp(ref, { to, prefix = "", suffix = "", duration = 2 }) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: to,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.v).toLocaleString()}${suffix}`;
        },
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });
    return () => ctx.revert();
  }, [ref, to, prefix, suffix, duration]);
}

function CountUp({ to, prefix = "", suffix = "", duration = 2 }) {
  const ref = useRef(null);
  useCountUp(ref, { to, prefix, suffix, duration });
  return <span ref={ref}>{prefix}0{suffix}</span>;
}

export default function StatGrid() {
  const sparkRef = useRef(null);

  useEffect(() => {
    const path = sparkRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: path,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="stat-grid">
      <div className="stat-card stat-card--gold">
        <div>
          <div className="huge">
            +<CountUp to={93} suffix="%" />
            <span className="huge-arrow">↗</span>
          </div>
        </div>
        <div className="stat-sparkline">
          <svg viewBox="0 0 240 70" preserveAspectRatio="none">
            <path
              ref={sparkRef}
              d="M0 55 L30 48 L60 52 L90 38 L120 42 L150 28 L180 20 L210 14 L240 6"
              fill="none"
              stroke="#0e2a21"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M230 10 L240 6 L236 18" fill="none" stroke="#0e2a21" strokeWidth="2.5" />
          </svg>
        </div>
        <div className="label">Conversion lift</div>
      </div>

      <div className="stat-card stat-card--forest">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, margin: 0, color: "#fff" }}>
              Engaging
            </h3>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", margin: "4px 0 0" }}>
              Daily active wearers
            </p>
          </div>
          <a className="inline-link" style={{ color: "var(--brand-gold)", fontSize: 13 }}>
            View all <span className="chev">→</span>
          </a>
        </div>
        <div className="face-row">
          {["A", "J", "M", "S", "K", "N"].map((s, i) => (
            <div className="face-bubble" key={i} style={{ zIndex: 10 - i }}>
              {s}
            </div>
          ))}
        </div>
        <div className="metrics">
          <div className="m-col">
            <div className="k">Sessions</div>
            <div className="v"><CountUp to={12593} /></div>
          </div>
          <div className="m-col">
            <div className="k">Retention</div>
            <div className="v"><CountUp to={94} suffix="%" /></div>
          </div>
          <div className="m-col">
            <div className="k">NPS</div>
            <div className="v"><CountUp to={82} /></div>
          </div>
        </div>
      </div>

      <div className="stat-card stat-card--image" style={{ padding: 0 }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <TeamScene />
        </div>
        <div
          style={{
            padding: 28,
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, margin: 0, color: "var(--brand-gold)" }}>
              Studio practice
            </h3>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.72)", margin: "4px 0 0" }}>
              Small team. Deep focus.
            </p>
          </div>
          <div style={{ marginTop: "auto" }}>
            <a href="#about" className="btn btn--gold" style={{ fontSize: 13 }}>
              Meet the team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
