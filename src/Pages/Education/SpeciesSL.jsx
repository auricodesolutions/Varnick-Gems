import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./SpeciesSL.css";

/* Put your PNG/JPG in /src/assets and adjust the path */
import gemsMap from "../../assets/srilanka-map.png";

export default function SpeciesSL() {
  const [open, setOpen] = useState(false);
  const heroRef = useRef(null);

  // Lightbox: close on Esc
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Parallax hero
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const onScroll = () => {
      const y = Math.min(60, window.scrollY * 0.08);
      el.style.setProperty("--py", `${y}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tilt map on mouse move
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;  // deg
    const y = ((e.clientY - r.top) / r.height - 0.5) * -8; // deg
    e.currentTarget.style.setProperty("--rx", `${y}deg`);
    e.currentTarget.style.setProperty("--ry", `${x}deg`);
  };
  const untilt = (e) => {
    e.currentTarget.style.setProperty("--rx", `0deg`);
    e.currentTarget.style.setProperty("--ry", `0deg`);
  };

  // Scroll-reveal (add .visible when in view)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="edu species">
      {/* Parallax gradient hero */}
      <header ref={heroRef} className="hero hero--glass">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__inner">
          <h1 className="h1">Main Species of Gemstones Found in Sri Lanka</h1>
          <p className="muted">
            A modern, fast read on the island’s signature gems and what makes them special.
          </p>
          <button
            className="scrollCue"
            onClick={() => document.querySelector(".intro")?.scrollIntoView({ behavior: "smooth" })}
            aria-label="Scroll to content"
          >
            <span />
          </button>
        </div>
      </header>

      {/* Intro */}
      <section className="edu-section intro reveal">
        <p className="lead">
          For more than two millennia, Sri Lanka—once known as Serendib—has supplied
          some of the world’s most admired gemstones. The country is famed for
          bright, lively color and careful cutting that favors beauty over weight.
        </p>
        <p>
          You’ll meet sapphire in many hues (blue, pink, yellow, and the rare
          <strong> Padparadscha</strong>), plus ruby, spinel, chrysoberyl
          (including <strong>cat’s-eye</strong>), zircon, garnet, tourmaline, and more.
          Most stones are recovered from ancient river gravels with low-impact methods.
        </p>
      </section>

      {/* Map card */}
      <section className="edu-section mapCard reveal">
        <div className="mapHead">
          <h2 className="h2">Sri Lankan gem fields (map)</h2>
          <button className="btnGhost" onClick={() => setOpen(true)} aria-label="Open full screen">
            Full screen
          </button>
        </div>

        <figure
          className="mapFigure"
          role="button"
          tabIndex={0}
          onMouseMove={tilt}
          onMouseLeave={untilt}
          onClick={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
        >
          <img
            src={gemsMap}
            alt="Map of Sri Lanka indicating gem field areas such as Ratnapura, Elahera, Okkampitiya, Kuruwita/Balangoda, Pelmadulla, Kataragama/Tissamaharama, and Meetiyagoda."
            loading="lazy"
          />
          <figcaption className="muted sm">Indicative locations only; styles match your theme.</figcaption>
        </figure>
      </section>

      {/* Highlights (grid) */}
      <section className="edu-section reveal">
        <h2 className="h2">Quick highlights</h2>
        <ul className="bullets bullets-grid">
          <li><strong>Blue Sapphire:</strong> Iconic “Ceylon Blue,” vivid yet bright.</li>
          <li><strong>Padparadscha:</strong> Rare pink-orange blend; highly collectible.</li>
          <li><strong>Pink & Yellow Sapphire:</strong> Pastel to vivid—great for bespoke pieces.</li>
          <li><strong>Ruby & Spinel:</strong> From rose to rich red; spinel offers superb fire and value.</li>
          <li><strong>Chrysoberyl Cat’s-Eye:</strong> Sharp centered eye under a point light.</li>
          <li><strong>Zircon & Moonstone:</strong> Classic Ceylon gems with sparkle and sheen.</li>
        </ul>
      </section>

      {/* Tip */}
      <section className="edu-section note reveal">
        <p>
          <strong>Tip:</strong> “Species” is the mineral (e.g., corundum → sapphire/ruby).
          Varieties are the color/effect (Padparadscha, star sapphire, cat’s-eye).
          Our product pages disclose origin and treatment for transparency.
        </p>
      </section>

      {/* CTAs */}
      <section className="edu-section cta reveal">
        <Link to="/" className="edu-card__cta">← Back to Home</Link>
      </section>

      {/* Lightbox */}
      {open && (
        <div className="lightbox" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <img className="zoomIn" src={gemsMap} alt="" />
          <button className="lightbox__close" aria-label="Close">×</button>
        </div>
      )}
    </main>
  );
}
