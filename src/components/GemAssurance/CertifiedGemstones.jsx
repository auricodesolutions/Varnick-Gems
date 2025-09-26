import React, { useEffect, useRef, useState } from "react";
import "./GemsTrustSections.css";

/** Replace these with your real assets */
import bg from "../../assets/storyheroimg.jpg";        // backdrop image
import idl from "../../assets/img (1).png";
import gia from "../../assets/img (3).png";
import grs from "../../assets/img (4).png";
import gubelin from "../../assets/3.png";

const PROVIDERS = [
  { name: "International Diamond Laboratories", img: idl },
  { name: "GIA – Gemological Institute of America", img: gia },
  { name: "GRS – GemResearch Swisslab", img: grs },
  { name: "Gübelin Gem Lab", img: gubelin },
];

export default function CertifiedGemstones() {
  const [active, setActive] = useState(0);
  const stageRef = useRef(null);

  // Auto-cycle active caption (ring rotates via CSS)
  useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % PROVIDERS.length), 3500);
    return () => clearInterval(t);
  }, []);

  // Pause spin when stage is hovered/focused (accessibility)
  useEffect(() => {
    const s = stageRef.current;
    if (!s) return;
    const pause = () => s.classList.add("is-paused");
    const resume = () => s.classList.remove("is-paused");
    s.addEventListener("mouseenter", pause);
    s.addEventListener("mouseleave", resume);
    s.addEventListener("focusin", pause);
    s.addEventListener("focusout", resume);
    return () => {
      s.removeEventListener("mouseenter", pause);
      s.removeEventListener("mouseleave", resume);
      s.removeEventListener("focusin", pause);
      s.removeEventListener("focusout", resume);
    };
  }, []);

  return (
    <section className="certHero" aria-labelledby="certTitle"
      style={{ backgroundImage: `url(${bg})` }}>
      <div className="certHero__scrim" aria-hidden="true" />

      <header className="certHero__header">
        <h2 id="certTitle" className="certHero__title">Certified Varnick Gemstones</h2>
       
      </header>

      {/* 3D Ring */}
      <div
        ref={stageRef}
        className="logoStage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Certification laboratories"
        tabIndex={0}
      >
        <div
          className="logoRing"
          style={{ ["--count"]: PROVIDERS.length }}
        >
          {PROVIDERS.map((p, i) => (
            <figure
              key={p.name}
              className={`logoCard ${i === active ? "is-active" : ""}`}
              style={{ ["--i"]: i }}
            >
              <img src={p.img} alt={p.name} />
              <figcaption>{p.name}</figcaption>
            </figure>
          ))}
        </div>

        {/* SR-only live caption for active provider */}
        <span className="sr-only" aria-live="polite">
          {PROVIDERS[active].name}
        </span>
      </div>

      {/* Inline grid of logos as an additional, tappable list (and reduced-motion fallback) */}
      <ul className="logoGrid" aria-label="Certification logos">
        {PROVIDERS.map((p) => (
          <li key={p.name}>
            <img src={p.img} alt={p.name} />
          </li>
        ))}
      </ul>
    </section>
  );
}
