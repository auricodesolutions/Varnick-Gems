import React, { useEffect, useRef, useState } from "react";
import "./GemsTrustSections.css";

/* ===== Replace with your real logo assets ===== */
const CERT_LOGOS = [
  { name: "GIA",     src: "/assets/GIA-Certified.png" },
  { name: "GRS",     src: "https://dummyimage.com/280x120/ffffff/111&text=GRS" },
  { name: "IGI",     src: "https://dummyimage.com/280x120/ffffff/111&text=IGI" },
  { name: "Gübelin", src: "https://dummyimage.com/280x120/ffffff/111&text=Gubelin" },
  { name: "SSEF",    src: "https://dummyimage.com/280x120/ffffff/111&text=SSEF" },
  { name: "AGL",     src: "https://dummyimage.com/280x120/ffffff/111&text=AGL" },
  { name: "AIGS",    src: "https://dummyimage.com/280x120/ffffff/111&text=AIGS" },
  { name: "NGTC",    src: "https://dummyimage.com/280x120/ffffff/111&text=NGTC" },
  { name: "HRD",     src: "https://dummyimage.com/280x120/ffffff/111&text=HRD" },
  { name: "EGL",     src: "https://dummyimage.com/280x120/ffffff/111&text=EGL" },
];

const BENEFITS = [
  {
    title: "Complimentary Shipping",
    text: "Free, secure, tracked delivery on every order.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 7h11l4 4v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <circle cx="7" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Expert 1-to-1 Guidance",
    text: "Speak with our gem advisors for sourcing, sizing & care.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M12 12l-2 8 2-1.5L14 20l-2-8z" />
      </svg>
    ),
  },
  {
    title: "Satisfaction Guarantee",
    text: "30-day returns and a lifetime warranty for peace of mind.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l2.6 6.4 6.9.5-5.2 4.3 1.7 6.8L12 16.7 5.9 20l1.7-6.8-5.2-4.3 6.9-.5L12 2z" fill="none" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
    ),
  },
  {
    title: "Interest-Free Installments",
    text: "Split payments into smaller, bite-sized parts—no fees.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <rect x="3" y="9" width="18" height="2" />
      </svg>
    ),
  },
];

/* ===== Logo Cloud (floating glass badges) ===== */
function LogoCloud({ items }) {
  const [paused, setPaused] = useState(false);

  // tilt per-badge
  const onMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
  };
  const onLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      className={`novaCloud ${paused ? "is-paused" : ""}`}
      role="region"
      aria-label="Independent certification logos"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <header className="novaCloud__head">
        <h3 className="nova__title">
          Certified by <span>Trusted Laboratories</span>
        </h3>
        <button
          className={`novaCloud__toggle ${paused ? "is-paused" : ""}`}
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Resume motion" : "Pause motion"}
          type="button"
        >
          <span className="sr-only">{paused ? "Play" : "Pause"}</span>
          {paused ? (
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          )}
        </button>
      </header>

      <ul className="novaCloud__grid" aria-live="off">
        {items.map((l, i) => (
          <li
            key={l.name}
            className="badge"
            style={{ "--i": i, "--dur": `${8 + (i % 6)}s`, "--delay": `${(i % 6) * 0.2}s` }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            title={l.name}
          >
            <img src={l.src} alt={l.name} loading="lazy" decoding="async" />
            <span className="badge__label">{l.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ===== Main export ===== */
export default function GemsTrustSections() {
  const rootRef = useRef(null);

  // reveal-on-scroll
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" }
    );
    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="novaSection" ref={rootRef} aria-label="Certification & shopping assurances">
      {/* Logo cloud */}
      <div className="reveal">
        <LogoCloud items={CERT_LOGOS} />
      </div>

      {/* Assurances */}
      <div className="novaAssure reveal">
        {BENEFITS.map((b, i) => (
          <article key={i} className="nCard" style={{ "--stagger": `${i * 80}ms` }}>
            <div className="nCard__icon">{b.icon}</div>
            <div className="nCard__body">
              <h4 className="nCard__title">{b.title}</h4>
              <p className="nCard__text">{b.text}</p>
            </div>
            <div className="nCard__spark" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
