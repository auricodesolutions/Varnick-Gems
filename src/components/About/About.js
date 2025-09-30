import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";
import aboutImg from "../../assets/about.jpeg";

/* ------------------- Utilities ------------------- */

const useCountUp = (end, duration = 1400) => {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) { setN(end); return; }

    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      let cur = 0;
      const step = Math.max(10, Math.floor(duration / Math.max(1, end)));
      const t = setInterval(() => {
        cur += 1;
        setN(Math.min(cur, end));
        if (cur >= end) clearInterval(t);
      }, step);
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [end, duration]);
  return { n, ref };
};

const useReveal = () => {
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const els = document.querySelectorAll(".agm-reveal");
    if (reduce) { els.forEach((el) => el.classList.add("agm-show")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("agm-show"); io.unobserve(e.target); }});
    }, { threshold: 0.18, rootMargin: "0px 0px -10% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/* Disable tilt on touch/coarse pointers for mobile */
const useTilt = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const coarse = window.matchMedia?.("(pointer: coarse)")?.matches; // phones/tablets
    if (reduce || coarse) return;

    const handle = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--agm-rx", `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty("--agm-ry", `${(x * 10).toFixed(2)}deg`);
      el.style.setProperty("--agm-tx", `${(x * 6).toFixed(2)}px`);
      el.style.setProperty("--agm-ty", `${(y * 6).toFixed(2)}px`);
    };
    const reset = () => {
      el.style.setProperty("--agm-rx", "0deg");
      el.style.setProperty("--agm-ry", "0deg");
      el.style.setProperty("--agm-tx", "0px");
      el.style.setProperty("--agm-ty", "0px");
    };
    el.addEventListener("mousemove", handle);
    el.addEventListener("mouseleave", reset);
    el.addEventListener("blur", reset);
    return () => {
      el.removeEventListener("mousemove", handle);
      el.removeEventListener("mouseleave", reset);
      el.removeEventListener("blur", reset);
    };
  }, []);
  return ref;
};

const Icon = ({ name }) => {
  switch (name) {
    case "shield": return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.5 8.8-8 11-4.5-2.2-8-6-8-11V5l8-3z" fill="currentColor"/></svg>;
    case "gem":    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9l5-6h8l5 6-9 12L3 9zm5-4l-3 4h14l-3-4H8z" fill="currentColor"/></svg>;
    case "tag":    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3l11 11-7 7L3 10V3h7zm-2 5a2 2 0 100-4 2 2 0 000 4z" fill="currentColor"/></svg>;
    case "plane":  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12l20-9-6 9 6 9-20-9z" fill="currentColor"/></svg>;
    default: return null;
  }
};

/* ------------------- Component ------------------- */
export default function AboutShowcase({ brand = "Varnick Gems", theme = "light" }) {
  useReveal();

  const audience = ["collectors", "designers", "travelers"];
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const small = window.matchMedia?.("(max-width: 900px)")?.matches;
  const flipActive = !reduce && !small;

  const longestWord = useMemo(
    () => audience.reduce((a, b) => (a.length >= b.length ? a : b)),
    []
  );
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!flipActive) return;
    const t = setInterval(() => setI((v) => (v + 1) % audience.length), 2600);
    return () => clearInterval(t);
  }, [flipActive, audience.length]);

  const { n: years, ref: yearsRef } = useCountUp(27);
  const { n: clients, ref: clientsRef } = useCountUp(1612);
  const { n: countries, ref: countriesRef } = useCountUp(42);

  const tiltRef = useTilt();

  const quotes = [
    "“Honest pricing and beautiful stones.”",
    "“GIA docs arrived with DHL — smooth process.”",
    "“Fast shipping to Europe. Highly recommended.”",
  ];
  const [q, setQ] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setQ((v) => (v + 1) % quotes.length), 3800);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      className={`agm-about ${theme === "dark" ? "agm-theme-dark" : "agm-theme-light"}`}
      id="about"
    >
      <div className="agm-bg" aria-hidden="true" />
      <div className="agm-shell">
        <article className="agm-text">
          <p className="agm-eyebrow agm-reveal">About us</p>

          <h2 className="agm-title agm-reveal">
            {brand} <span className="agm-hl">Ceylon</span> stones for{" "}
            {flipActive ? (
              <span className="agm-flip" style={{ "--flip-ch": longestWord.length }}>
                <span key={i}>{audience[i]}</span>
              </span>
            ) : (
              <span className="agm-flip agm-flip--static">{longestWord}</span>
            )}
            .
          </h2>

          <p className="agm-lead agm-reveal" style={{ "--d": ".04s" }}>
            We share Sri Lanka’s natural beauty with the world. Every stone is{" "}
            <strong>natural</strong>, <strong>ethically sourced</strong>, and{" "}
            <strong>honestly priced</strong> cut by trusted lapidarists.
          </p>

          <ul className="agm-chips agm-reveal" style={{ "--d": ".08s" }} aria-label="Why choose us">
            <li className="agm-chip"><span className="agm-ico"><Icon name="shield" /></span>Ethically sourced</li>
            <li className="agm-chip"><span className="agm-ico"><Icon name="gem" /></span>Natural Ceylon gems</li>
            <li className="agm-chip"><span className="agm-ico"><Icon name="tag" /></span>Honest pricing</li>
            <li className="agm-chip"><span className="agm-ico"><Icon name="plane" /></span>Worldwide shipping</li>
          </ul>

          <div className="agm-stats agm-reveal" style={{ "--d": ".12s" }}>
            <div className="agm-stat" ref={yearsRef}><strong>{years}+</strong><span>Years in craft</span></div>
            <div className="agm-stat" ref={clientsRef}><strong>{clients.toLocaleString()}+</strong><span>Happy clients</span></div>
            <div className="agm-stat" ref={countriesRef}><strong>{countries}+</strong><span>Countries shipped</span></div>
          </div>

          <div className="agm-ticker agm-reveal" style={{ "--d": ".16s" }} aria-live="polite">
            {quotes[q]}
          </div>

          <div className="agm-actions agm-reveal" style={{ "--d": ".2s" }}>
            <Link to="/collection" className="agm-btn agm-btn--primary">Browse collection</Link>
            <Link to="/our-story#process" className="agm-btn agm-btn--ghost">Our process</Link>
          </div>
        </article>

        <aside className="agm-media agm-reveal" aria-label="Ceylon gemstone preview">
          <figure ref={tiltRef} className="agm-tilt" tabIndex={0}>
            <img
              src={aboutImg}
              alt="Premium Ceylon gemstones on cutting board"
              loading="lazy"
              decoding="async"
            />
            <span className="agm-ring" aria-hidden="true" />
            <span className="agm-spark agm-s1" aria-hidden="true" />
            <span className="agm-spark agm-s2" aria-hidden="true" />
            <span className="agm-spark agm-s3" aria-hidden="true" />
            <figcaption className="agm-badge">🇱🇰 Ceylon Quality</figcaption>
            <div className="agm-tag">Since 1998</div>
          </figure>
        </aside>
      </div>
    </section>
  );
}
