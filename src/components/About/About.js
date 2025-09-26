import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./About.css";
import aboutImg from "../../assets/gems.jpg";

/* ---------------- Utilities ---------------- */

/** Count-up when visible */
const useCountUp = (end, duration = 1600) => {
  const [n, setN] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let cur = 0;
        const step = Math.max(10, Math.floor(duration / Math.max(1, end)));
        const t = setInterval(() => {
          cur += 1;
          setN(Math.min(cur, end));
          if (cur >= end) clearInterval(t);
        }, step);
        io.disconnect();
      },
      { threshold: 0.45 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);

  return { n, ref };
};

/** Scroll reveal */
const useReveal = () => {
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const els = document.querySelectorAll(".reveal");
    if (reduce) {
      els.forEach((el) => el.classList.add("show"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/** Gentle 3D tilt on mouse move / focus */
const useTilt = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) return;

    const handle = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    };
    const reset = () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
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

/* ---------------- Icons ---------------- */
const Icon = ({ name }) => {
  switch (name) {
    case "shield":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l8 3v6c0 5-3.5 8.8-8 11-4.5-2.2-8-6-8-11V5l8-3z" fill="currentColor" />
        </svg>
      );
    case "gem":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9l5-6h8l5 6-9 12L3 9zm5-4l-3 4h14l-3-4H8z" fill="currentColor" />
        </svg>
      );
    case "tag":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 3l11 11-7 7L3 10V3h7zm-2 5a2 2 0 100-4 2 2 0 000 4z" fill="currentColor" />
        </svg>
      );
    case "plane":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12l20-9-6 9 6 9-20-9z" fill="currentColor" />
        </svg>
      );
    default:
      return null;
  }
};

/* ---------------- Component ---------------- */
export default function About({ theme = "light" }) {
  useReveal();

  // Headline rotating audience
  const audience = ["collectors", "designers", "travelers"];
  const [i, setI] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % audience.length), 2600);
    return () => clearInterval(t);
  }, []); // eslint-disable-line

  const { n: years, ref: yearsRef } = useCountUp(27);
  const { n: clients, ref: clientsRef } = useCountUp(2100);
  const { n: countries, ref: countriesRef } = useCountUp(42);

  const tiltRef = useTilt();

  const quotes = [
    "“Beautiful stones and honest guidance - felt like family.”",
    "“Certification and DHL arrived together. Sapphire is brilliant.”",
    "“Transparent pricing and fast shipping to Europe. Recommended.”",
  ];
  const [q, setQ] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setQ((v) => (v + 1) % quotes.length), 3800);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="about" className={`aboutA aboutA--image-right theme-${theme}`}>
      <div className="aboutA__shell">
        {/* ---------- LEFT: Copy ---------- */}
        <article className="aboutA__text">
          <p className="eyebrow reveal">About us</p>

          <h2 className="title reveal">
  Varnick Gems  <span className="blue">Ceylon</span>{" "}
  <span className="blue">stones</span>,{" "}
  <span className="grey">honestly priced</span>.
</h2>


          <p className="lead reveal" style={{ "--d": ".04s" }}>
            We share Sri Lanka’s natural beauty with the world. Every stone is
            natural, ethically sourced, honestly priced, and cut by trusted
            artisans.
          </p>

          {/* Value chips */}
          <ul className="chips reveal" style={{ "--d": ".08s" }} aria-label="Why choose us">
            <li className="chip">
              <Icon name="shield" />
              Ethically sourced
            </li>
            <li className="chip">
              <Icon name="gem" />
              Natural Ceylon gems
            </li>
            <li className="chip">
              <Icon name="tag" />
              Honest pricing
            </li>
            <li className="chip">
              <Icon name="plane" />
              Worldwide shipping
            </li>
          </ul>

          {/* Stats */}
          <div className="stats reveal" style={{ "--d": ".12s" }}>
            <div className="stat" ref={yearsRef}>
              <strong>{years}+</strong>
              <span>Years in craft</span>
            </div>
            <div className="stat" ref={clientsRef}>
              <strong>{clients.toLocaleString()}+</strong>
              <span>Happy clients</span>
            </div>
            <div className="stat" ref={countriesRef}>
              <strong>{countries}+</strong>
              <span>Countries shipped</span>
            </div>
          </div>

          {/* Testimonial Ticker */}
          <div className="ticker reveal" style={{ "--d": ".16s" }}>
            {quotes[q]}
          </div>

          {/* CTAs */}
          <div className="cta reveal" style={{ "--d": ".2s" }}>
            <Link to="/collection" className="btnA btnA--primary">
              Browse collection
            </Link>
             <Link to="/our-story#proces" className="btnA btnA--primary">
              View More
            </Link>
          </div>
        </article>

        {/* ---------- RIGHT: Media (3D tilt facet card) ---------- */}
        <aside className="aboutA__media reveal" aria-label="Ceylon gemstone preview">
          <div
            ref={tiltRef}
            className="facet-card"
            tabIndex={0}
            aria-label="Ceylon gemstone, interactive preview"
          >
            <img src={aboutImg} alt="" />
            <span className="facet-card__ring" aria-hidden="true" />
            <span className="facet-card__spark s1" aria-hidden="true" />
            <span className="facet-card__spark s2" aria-hidden="true" />
            <span className="facet-card__spark s3" aria-hidden="true" />
            <div className="facet-card__badge">🇱🇰 Ceylon Quality</div>
            <div className="facet-card__tag">Since 1998</div>
          </div>
        </aside>
      </div>
    </section>
  );
}
