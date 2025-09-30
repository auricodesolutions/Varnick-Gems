import React, { useEffect, useRef } from "react";
import "./WelcomeCMG.css";
import hero from "../../assets/img (2).png";

export default function WelcomeCMG() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  // reveal
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = sectionRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12, rootMargin: "0px 0px -12% 0px" }
    );
    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // subtle parallax
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = mediaRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = Math.max(1, window.innerHeight);
        const p = Math.max(0, Math.min(1, 1 - rect.top / (vh * 1.15)));
        el.style.setProperty("--y", `${(p - 0.5) * 10}px`);
        el.style.setProperty("--s", `${1.01 + p * 0.02}`);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="cmg-welcome" id="welcome" ref={sectionRef}>
      <div className="cmg-welcome__glow" aria-hidden="true" />
      <div className="cmg-welcome__wrap">
        {/* Media (right on desktop) */}
        <aside className="cmg-media reveal" ref={mediaRef} aria-hidden="true">
          <img src={hero} alt="" className="cmg-media__img" loading="eager" />
          <div className="cmg-media__gradient" />
        </aside>

        {/* Content (left on desktop) */}
        <article className="cmg-content">
          <h1 className="cmg-title reveal">
            Welcome to Varnick <span className="cmg-title__brand">Gems</span>
          </h1>

          <p className="cmg-lead reveal">
            Ceylon stones, honestly priced — sourced in Sri Lanka, curated for collectors worldwide.
          </p>

          <p className="cmg-body reveal">
            Founded in Dubai in <b>2010</b>, we specialize in <b>natural</b>, <b>certified</b> Sri Lankan gemstones.
            Every stone is inspected for color, clarity and cut, then priced with transparency.
          </p>

          <ul className="cmg-chips reveal" aria-label="Highlights">
            <li>🇱🇰 Authentic Ceylon</li>
            <li>✅ Lab-certified</li>
            <li>✈️ Worldwide shipping</li>
            <li>💬 WhatsApp help</li>
          </ul>

          <div className="cmg-actions reveal">
            <a className="cmg-btn cmg-btn--primary" href="#collection">Explore Collection</a>
            <a className="cmg-btn cmg-btn--ghost" href="#about">Our Story</a>
          </div>

          <div className="cmg-stats reveal" role="group" aria-label="Company stats">
            <div className="stat"><div className="stat__num">2010</div><div className="stat__label">Founded</div></div>
            <div className="stat"><div className="stat__num">10k+</div><div className="stat__label">Stones inspected</div></div>
            <div className="stat"><div className="stat__num">50+</div><div className="stat__label">Countries served</div></div>
          </div>
        </article>
      </div>
    </section>
  );
}
