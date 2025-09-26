import React, { useEffect, useRef } from "react";
import "./WelcomeCMG.css";

// Replace with your real hero image (left side)
import hero from "../../assets/img (2).png"; // e.g. a composite with gems / rings

export default function WelcomeCMG() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  // Reveal on scroll
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Subtle parallax for the hero media
  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.max(0, Math.min(1, 1 - rect.top / (vh * 1.25)));
      el.style.setProperty("--y", `${(p - 0.5) * 10}px`);
      el.style.setProperty("--s", `${1.02 + p * 0.02}`); // scale 1.02→1.04
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="cmg-welcome" id="welcome" ref={sectionRef}>
      <div className="cmg-welcome__wrap">
        {/* Left Media Panel */}
        <aside className="cmg-media reveal" ref={mediaRef} aria-hidden="true">
          <img src={hero} alt="" className="cmg-media__img" loading="eager" />
          <div className="cmg-media__gradient" />
          <div className="cmg-media__sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        </aside>

        {/* Right Content */}
        <article className="cmg-content">
          <h1 className="cmg-title reveal">
            Welcome to <span className="cmg-title__brand">Varnick Gems</span>
          </h1>

          <p className="cmg-lead reveal">
            Discover Sri Lanka’s best-kept secret at Ceylon Master Gems.
          </p>

          <p className="cmg-body reveal">
            Established in 2010 in Dubai, United Arab Emirates, Varnick Gems is a proudly
            Sri Lankan company known for exceptional <b>quality</b>, <b>authenticity</b>, and{" "}
            <b>value</b>. From source to setting, we handle each stone with care so your piece
            becomes a memory that lasts a lifetime.
          </p>

          <ul className="cmg-chips reveal" aria-label="Highlights">
            <li>🇱🇰 Authentic Ceylon</li>
            <li>✅ Certified Quality</li>
            <li>✈️ Worldwide Shipping</li>
            <li>💬 WhatsApp Assistance</li>
          </ul>

          <div className="cmg-actions reveal">
            <a className="cmg-btn cmg-btn--primary" href="#collection">Explore Collection</a>
            <a className="cmg-btn cmg-btn--ghost" href="#about">Our Story</a>
          </div>

          <div className="cmg-stats reveal" role="group" aria-label="Company stats">
            <div className="stat">
              <div className="stat__num">2010</div>
              <div className="stat__label">Founded in UAE</div>
            </div>
            <div className="stat">
              <div className="stat__num">10k+</div>
              <div className="stat__label">Stones Inspected</div>
            </div>
            <div className="stat">
              <div className="stat__num">50+</div>
              <div className="stat__label">Countries Served</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
