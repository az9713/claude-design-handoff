"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";
import SectionHeader from "./SectionHeader";

const ITEMS = [
  {
    h: "Was a game-changer.",
    feature: false,
    b: "AI Apple's team didn't just build our glasses — they challenged our thesis on day three and saved us eight months of wrong-path engineering.",
    name: "Harry Math",
    role: "CEO, Aperture",
  },
  {
    h: "Extraordinary level ✦",
    feature: true,
    b: "From our first meeting, the team embodied exactly what our brand needed. They brought fresh ideas, innovative design elements, and an unmatched attention to detail. The final product has exceeded our customer expectations and brought our brand identity to life in ways we never thought possible.",
    name: "Clara Vensel",
    role: "Founder, Oris",
  },
  {
    h: "A joy to work with.",
    feature: false,
    b: "A joy to work with. The AI Apple team's absolute magic: creating a visually stunning and highly functional design.",
    name: "Rika Onodera",
    role: "Design Lead, Relay",
  },
  {
    h: "Hardware that earns its space.",
    feature: false,
    b: "Throughout the project, AI Apple's team maintained professionalism and kept us updated weekly. The delivery was sharp, the prototypes felt finished, and the launch landed without a hitch.",
    name: "Samir Levant",
    role: "CPO, Halo",
  },
  {
    h: "Immediate and measurable.",
    feature: false,
    b: "The impact of AI Apple's work on our project was immediate and measurable. They took our rough ideas and polished them into a design that our audience loves. Their ability to balance creativity with strategy made all the difference.",
    name: "Harry Math",
    role: "CEO, Aperture",
  },
  {
    h: "An absolute gem.",
    feature: false,
    b: "AI Apple is an absolute gem. They quickly grasped our needs and translated them into a design that is not only visually impressive but also highly functional.",
    name: "Jo Kasparov",
    role: "VP Product, Northfield",
  },
  {
    h: "Pixel-level care.",
    feature: false,
    b: "Pixel-level care from industrial design through firmware. The kind of rigor that usually only exists inside FAANG hardware orgs.",
    name: "Ana Vrell",
    role: "Ex-Apple, advisor",
  },
];

export default function Testimonials() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".t-card"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".testimonial-grid"), start: "top 85%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section--light" ref={ref}>
      <div className="container">
        <SectionHeader eyebrow="Testimonials" title="Loved by our clients." />
        <div className="testimonial-grid">
          {ITEMS.map((t, i) => (
            <div className={`t-card ${t.feature ? "t-card--feature" : ""}`} key={i}>
              <h5>
                {t.h}
                {t.feature ? <span className="spark"> ✦</span> : null}
              </h5>
              <p>{t.b}</p>
              <div className="t-author">
                <div
                  className="avatar"
                  style={{
                    background: `linear-gradient(135deg, hsl(${(i * 60) % 360}, 30%, 60%), hsl(${(i * 60 + 40) % 360}, 30%, 45%))`,
                  }}
                />
                <div>
                  <div className="t-name">{t.name}</div>
                  <div className="t-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
