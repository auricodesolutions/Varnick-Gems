import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./BuyingGuide.css";

/* Images */
import facetAnatomy from "../../assets/detail2.png";
import facetViews   from "../../assets/detail3.png";
import emeraldPhoto from "../../assets/details.jpg";
import caratRow     from "../../assets/img(5).png";

export default function BuyingGuide() {
  const heroRef = useRef(null);
  const [lightbox, setLightbox] = useState({ open: false, src: "", alt: "" });

  /* Esc closes lightbox */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setLightbox({ open: false, src: "", alt: "" });
    if (lightbox.open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox.open]);

  /* Scroll reveal */
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Parallax hero + page progress */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = Math.min(60, window.scrollY * 0.08);
      el.style.setProperty("--py", `${y}px`);
      const h = document.documentElement;
      const progress = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      document.documentElement.style.setProperty("--scroll", String(progress));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Tilt helpers */
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
    e.currentTarget.style.setProperty("--rx", `${y}deg`);
    e.currentTarget.style.setProperty("--ry", `${x}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", `0deg`);
    e.currentTarget.style.setProperty("--ry", `0deg`);
  };

  const openLB = (src, alt) => setLightbox({ open: true, src, alt });

  return (
    <main className="edu buy alt">
      {/* Scroll progress */}
      <div className="progress" aria-hidden="true" />

      {/* ===== HERO ===== */}
      <section ref={heroRef} className="hero hero--blend">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__container">
          <div className="hero__content">
            <h1 className="h1">How to Buy Best Quality Gemstones</h1>
            <p className="muted">
              Simple, expert-backed checks that work in any showroom or video viewing.
            </p>
            <div className="chips hero-chips" aria-hidden="true">
              <span className="chip chip--ghost">Color</span>
              <span className="chip chip--ghost">Cut</span>
              <span className="chip chip--ghost">Clarity</span>
              <span className="chip chip--ghost">Carat</span>
              <span className="chip chip--ghost">Certification</span>
            </div>
            <button
              className="scrollCue"
              onClick={() => document.querySelector(".intro")?.scrollIntoView({ behavior: "smooth" })}
              aria-label="Scroll to content"
            >
              <span />
            </button>
          </div>

          <figure
            className="heroArt tilt"
            onMouseMove={tilt}
            onMouseLeave={untilt}
            onClick={() => openLB(emeraldPhoto, "Emerald clarity")}
            role="button"
            tabIndex={0}
            onKeyDown={(e)=>e.key==="Enter"&&openLB(emeraldPhoto,"Emerald clarity")}
          >
            <img src={emeraldPhoto} alt="Emerald showing clarity" />
          </figure>
        </div>
      </section>

      {/* ===== IMAGE MARQUEE ===== */}
      <section className="marquee reveal" aria-hidden="true">
        <div className="marquee__track">
          <img src={facetAnatomy} alt="" />
          <img src={facetViews} alt="" />
          <img src={caratRow} alt="" />
          <img src={emeraldPhoto} alt="" />
          {/* repeat for seamless loop */}
          <img src={facetAnatomy} alt="" />
          <img src={facetViews} alt="" />
          <img src={caratRow} alt="" />
          <img src={emeraldPhoto} alt="" />
        </div>
      </section>

      {/* ===== INTRO + GLANCE ===== */}
      <section className="edu-section grid-12 intro reveal">
        <div className="col span-7">
          <p className="lead">
            Quality starts with <strong>color</strong>—look for a pleasing, even hue
            with lively brightness. A good <strong>cut</strong> makes the gem dance.
            <strong> Clarity</strong> and <strong>carat</strong> complete the value picture,
            while an independent <strong>lab report</strong> confirms identity, treatment,
            and sometimes origin.
          </p>
        </div>
        <aside className="col span-5 glance card">
          <h3 className="h3">At a glance</h3>
          <ul className="ticks">
            <li>Even, attractive color (no brown/gray mask)</li>
            <li>Bright face-up (avoid windowing/dead zones)</li>
            <li>Well-proportioned cut & symmetry</li>
            <li>Clean center; eye-visible inclusions minimal</li>
            <li>Respected lab report (GIA, GRS, SSEF, Gübelin, IGI)</li>
          </ul>
        </aside>
      </section>

      {/* ===== CUT ANATOMY ===== */}
      <section className="edu-section split reveal">
        <div className="split__body">
          <h2 className="h2">Understand the cut</h2>
          <p className="muted sm">
            A balanced crown/table and a pavilion with proper angles give life. Watch for
            excessive windowing or a too-thick girdle.
          </p>
        </div>
        <figure
          className="split__media tilt"
          onMouseMove={tilt}
          onMouseLeave={untilt}
          onClick={() => openLB(facetAnatomy, "Gem cut anatomy")}
          role="button"
          tabIndex={0}
          onKeyDown={(e)=>e.key==="Enter"&&openLB(facetAnatomy,"Gem cut anatomy")}
        >
          <img src={facetAnatomy} loading="lazy" alt="Gem cut anatomy with crown, girdle, pavilion and table"/>
          <figcaption className="muted xs">Tap to view larger.</figcaption>
        </figure>
      </section>

      {/* ===== 8-STEP ACCORDION (animated) ===== */}
      <section className="edu-section reveal">
        <h2 className="h2">8-step checklist</h2>
        <div className="accordion">
          {[
            ["Color first", "Is the hue attractive and even?"],
            ["Brilliance", "Tilt the gem—does it stay lively or go dark?"],
            ["Cut & symmetry", "Minimal windowing, balanced outline."],
            ["Clarity", "Natural inclusions are normal; avoid ones that dominate the center."],
            ["Face-up vs. carat", "Compare measurements, not just weight."],
            ["Certification", "Prefer respected labs (GIA, GRS, SSEF, Gübelin, IGI)."],
            ["Treatments", "Confirm if heated/enhanced; insist on clear disclosure."],
            ["Seller policy", "Transparent media, sensible returns, after-sales support."],
          ].map(([title, body], i) => (
            <details key={i} className="acc">
              <summary>
                <span className="badge">{i + 1}</span>
                <span>{title}</span>
              </summary>
              <div className="acc__content">{body}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ===== VISUAL ROW ===== */}
      <section className="edu-section mediaRow reveal">
        <figure className="mediaRow__item tilt"
          onMouseMove={tilt} onMouseLeave={untilt}
          onClick={() => openLB(facetViews, "Top/Side/Bottom views of a brilliant cut")}
          role="button" tabIndex={0}
          onKeyDown={(e)=>e.key==="Enter"&&openLB(facetViews,"Top/Side/Bottom views of a brilliant cut")}>
          <img src={facetViews} loading="lazy" alt="Top, side and bottom views of a brilliant cut" />
          <figcaption className="muted xs">Top / Side / Bottom views</figcaption>
        </figure>

        <figure className="mediaRow__item tilt"
          onMouseMove={tilt} onMouseLeave={untilt}
          onClick={() => openLB(caratRow, "Size perception across carat weights")}
          role="button" tabIndex={0}
          onKeyDown={(e)=>e.key==="Enter"&&openLB(caratRow,"Size perception across carat weights")}>
          <img src={caratRow} loading="lazy" alt="0.5ct, 1ct, 3ct, 5ct sapphire sizes" />
          <figcaption className="muted xs">Carat vs. face-up size</figcaption>
        </figure>
      </section>

      {/* ===== RED FLAGS ===== */}
      <section className="edu-section warn reveal">
        <h2 className="h2">Red flags</h2>
        <ul className="bullets">
          <li>Only one lighting condition shown (no daylight/video).</li>
          <li>“Too good to be true” prices with no lab documentation.</li>
          <li>Vague answers about treatment or origin.</li>
        </ul>
      </section>

      {/* ===== TIP ===== */}
      <section className="edu-section note reveal">
        <p>
          <strong>Pricing basics:</strong> Fine color + excellent cutting command premiums.
          Rarer varieties (e.g., Padparadscha) scale sharply with quality.
        </p>
      </section>

      {/* ===== CTA ===== */}
      <section className="edu-section cta reveal">
        <Link to="/" className="edu-card__cta">← Back to Home</Link>
      </section>

      {/* ===== LIGHTBOX ===== */}
      {lightbox.open && (
        <div className="lightbox" onClick={() => setLightbox({ open: false, src: "", alt: "" })} role="dialog" aria-modal="true">
          <img className="zoomIn" src={lightbox.src} alt={lightbox.alt || ""} />
          <button className="lightbox__close" aria-label="Close">×</button>
        </div>
      )}
    </main>
  );
}
