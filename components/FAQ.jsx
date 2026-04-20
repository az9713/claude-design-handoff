"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "./gsap-setup";

const ITEMS = [
  { q: "How does your platform improve my marketing efforts?", a: "We don't do marketing — we build AI hardware. If you meant: how do we improve your product, we embed a full team (designer, engineer, PM) inside your company for the duration of the engagement." },
  { q: "How secure is customer data on your devices?", a: "All inference happens on-device by default. No audio, video, or biometric data ever reaches our cloud. We'll walk you through our privacy architecture in the first call." },
  { q: "What's the typical engagement length?", a: "Three months for a prototype. Nine to fourteen months from thesis to first units shipped. We scope in four-week sprints with a hard stop point after each." },
  { q: "Can I integrate this with other tools I already use?", a: "Yes. Our companion apps are built as first-class iOS and macOS citizens. We integrate with Linear, Figma, GitHub, and your MDM of choice. For hardware, we support standard BLE, Matter, and USB-C PD profiles out of the box." },
  { q: "Is there a trial available?", a: "We do a paid two-week discovery sprint before any larger engagement. You get a written product thesis, a risk register, and a fixed-fee proposal for the next stage. No lock-in." },
  { q: "Do I need technical expertise to work with you?", a: "No. Half our clients are first-time hardware founders. We translate — between you and the factory, you and the FCC, you and the App Store reviewer. Your job is to know the user." },
  { q: "What kind of support do you offer post-launch?", a: "Thirty days of white-glove post-launch support included. After that, monthly retainers for firmware updates, analytics, and supply-chain oversight. Most clients keep us on for the first two years." },
];

export default function FAQ() {
  const [open, setOpen] = useState(3);
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelector(".faq-col-left > *"),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".faq-wrap"), start: "top 85%" },
        }
      );
      gsap.fromTo(
        root.querySelectorAll(".faq-item"),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".faq-list"), start: "top 85%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section--light" ref={ref}>
      <div className="container">
        <div className="faq-wrap">
          <div className="faq-col-left">
            <div className="eyebrow">FAQ</div>
            <h2 className="section-title">
              We're here, <em>24/7.</em>
            </h2>
            <p className="section-kicker">
              The questions founders ask before their first call. If yours isn't here, we answer emails within a day.
            </p>
            <a href="#contact" className="btn btn--dark">Contact support</a>
          </div>
          <div className="faq-list">
            {ITEMS.map((it, i) => (
              <div
                className={`faq-item ${open === i ? "is-open" : ""}`}
                key={i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <div className="faq-q">
                  <span>{it.q}</span>
                  <span className="faq-plus">+</span>
                </div>
                <div className="faq-a">
                  <p>{it.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
