"use client";

import { useEffect, useRef } from "react";
import { gsap } from "./gsap-setup";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        root.querySelectorAll(".info-block"),
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".contact-info"), start: "top 85%" },
        }
      );
      gsap.fromTo(
        root.querySelector(".contact-form"),
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: root.querySelector(".contact-form"), start: "top 85%" },
        }
      );

      // icon micro-rotation
      gsap.fromTo(
        root.querySelectorAll(".info-icon"),
        { rotate: -8, scale: 0.9 },
        {
          rotate: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: "back.out(2)",
          scrollTrigger: { trigger: root.querySelector(".contact-info"), start: "top 85%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className="section section--white" ref={ref}>
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Tell us what you're building."
          kicker="We take on four clients a year. Send us a short note about your idea — we read everything and reply within one business day."
        />

        <div className="contact-wrap">
          <div className="contact-info">
            <div className="info-block">
              <div className="info-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>
              <div>
                <div className="info-k">Email</div>
                <div className="info-v">
                  <a href="mailto:az9713@ai-apple.com">az9713@ai-apple.com</a>
                </div>
              </div>
            </div>
            <div className="info-block">
              <div className="info-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                </svg>
              </div>
              <div>
                <div className="info-k">Phone</div>
                <div className="info-v">
                  <a href="tel:+16500080551">650-008-05514</a>
                </div>
              </div>
            </div>
            <div className="info-block">
              <div className="info-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M12 22s-8-7.5-8-13a8 8 0 0116 0c0 5.5-8 13-8 13z" />
                  <circle cx="12" cy="9" r="3" />
                </svg>
              </div>
              <div>
                <div className="info-k">Studio</div>
                <div className="info-v">
                  61 Greenpoint Ave
                  <br />
                  Brooklyn, NY 11222
                </div>
              </div>
            </div>
            <div className="info-block">
              <div className="info-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 3v18M3 12h18" />
                </svg>
              </div>
              <div>
                <div className="info-k">Availability</div>
                <div className="info-v">Taking 2 new clients for Q3 2026</div>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks — we'll be in touch within a day.");
            }}
          >
            <div className="form-row">
              <div className="field">
                <label>Your name</label>
                <input type="text" placeholder="Kenji Abe" required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" placeholder="you@startup.com" required />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label>Company</label>
                <input type="text" placeholder="Your startup" />
              </div>
              <div className="field">
                <label>Stage</label>
                <select defaultValue="Seed">
                  <option>Pre-seed</option>
                  <option>Seed</option>
                  <option>Series A</option>
                  <option>Later</option>
                  <option>Not yet raised</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label>What are you building?</label>
              <textarea placeholder="A sentence or two is enough to start." />
            </div>
            <button type="submit" className="btn btn--dark btn--lg" style={{ alignSelf: "flex-start" }}>
              Send — we reply within a day
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
