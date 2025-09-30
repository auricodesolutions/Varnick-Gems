import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./Treatments.css";

/* 🔗 Images you provided (update paths if you renamed them) */
import heatHero        from "../../assets/heat.png";
import diffusionHero   from "../../assets/SurfaceDiffusion.png";
import oilHero         from "../../assets/oiling treatment.jpg";          // recommend: oiling-treatment.jpg
import fractureHero    from "../../assets/Fracture Filling (Glass).png";  // recommend: fracture-filling-glass.png
import irradiationHero from "../../assets/Irradiation.png";
import dyeHero         from "../../assets/Dye.jpg";
import collageHero     from "../../assets/heat.png";

/* Mini icons */
const Star = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12 2l2.6 6.7 7 .6-5.3 4.5 1.7 6.9-6-3.7-6 3.7 1.7-6.9L2.4 9.3l7-.6L12 2z"/>
  </svg>
);
const Shield = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12 2l8 3v6c0 5.2-3.4 9.8-8 11-4.6-1.2-8-5.8-8-11V5l8-3z"/>
  </svg>
);
const Doc = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M6 2h10l4 4v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm9 1.5V7h3.5L15 3.5zM8 10h8v2H8zm0 4h8v2H8z"/>
  </svg>
);

/* Data (each card now shows the matching image) */
const TREATMENTS = [
  {
    key: "heat",
    name: "Heat Treatment",
    species: "sapphire, ruby",
    summary:
      "Traditional method that improves color/clarity. Widely accepted in the trade.",
    stability: "stable",
    care:
      "Normal wear. During repair, bench heat should be applied with caution.",
    report: ["Heated", "No indications of heating"],
    hero: heatHero,
  },
  {
    key: "diffusion",
    name: "Surface Diffusion",
    species: "corundum",
    summary:
      "Coloring agents diffuse into a shallow surface layer; core typically unchanged.",
    stability: "generally",
    care:
      "Avoid aggressive re-polish or recut that can remove the thin colored layer.",
    report: ["Evidence of surface diffusion"],
    hero: diffusionHero,
  },
  {
    key: "oil",
    name: "Oil / Resin",
    species: "emerald",
    summary:
      "Fills surface-reaching fissures to reduce visibility; degree and filler type vary.",
    stability: "generally",
    care:
      "Avoid ultrasonic, steam, and solvents. Clean gently with mild soap and water.",
    report: ["Clarity enhanced (oil)", "Clarity enhanced (resin)"],
    hero: oilHero,
  },
  {
    key: "fracture",
    name: "Fracture Filling (Glass)",
    species: "ruby & others",
    summary:
      "Lead-glass-like material fills cracks to mask fractures and improve transparency.",
    stability: "sensitive",
    care:
      "Avoid heat, acids, and recutting; filler can be etched, discolored, or expelled.",
    report: ["Fracture filled", "Evidence of glass filling"],
    hero: fractureHero,
  },
  {
    key: "irradiation",
    name: "Irradiation",
    species: "topaz, tourmaline & others",
    summary:
      "Alters color (often followed by low-temperature heating). Some hues may fade.",
    stability: "generally",
    care:
      "Avoid prolonged strong UV/heat exposure for color-sensitive stones.",
    report: ["Irradiated", "Irradiation with subsequent heat"],
    hero: irradiationHero,
  },
  {
    key: "dye",
    name: "Dye",
    species: "various species",
    summary:
      "Color introduced by dyes—often along fissures or at the surface.",
    stability: "sensitive",
    care: "Avoid chemicals and ultrasonic; color may bleed or fade.",
    report: ["Dyed"],
    hero: dyeHero,
  },
];

const STABILITY_LABEL = {
  stable: "Stable",
  generally: "Generally stable",
  sensitive: "Sensitive",
};

export default function TreatmentsAurora() {
  const [filter, setFilter] = useState("all");

  /* Reveal on scroll */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Tilt effect */
  const onTilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
    e.currentTarget.style.setProperty("--rx", `${y}deg`);
    e.currentTarget.style.setProperty("--ry", `${x}deg`);
  };
  const resetTilt = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const items = useMemo(
    () => (filter === "all" ? TREATMENTS : TREATMENTS.filter((t) => t.stability === filter)),
    [filter]
  );

  return (
    <main className="treat">
      {/* HERO */}
      <header className="treat__hero">
        <div className="aurora" aria-hidden="true" />
        <div className="treat__hero__inner">
          <h1 className="display reveal">Gemstone Treatments</h1>
          <p className="sub reveal">
            What enhancements do, how labs report them, and simple care tips.
          </p>

          {/* Collage uses your set as well */}
          <div className="collage reveal">
            <img src={collageHero} alt="Examples of treated gems" />
            <img src={heatHero} alt="Heat-treated sapphires" />
            <img src={diffusionHero} alt="Surface diffusion on corundum" />
            <img src={oilHero} alt="Oiled emerald" />
          </div>

          <ul className="facts reveal">
            <li><Shield className="ic" /> Trade-accepted: heat</li>
            <li><Doc className="ic" /> Labs disclose on reports</li>
            <li><Star className="ic" /> Care differs by method</li>
          </ul>
        </div>
      </header>

      {/* FILTER */}
      <section className="treat__toolbar reveal" role="toolbar" aria-label="Filter treatments">
        <span className="count">{items.length} result{items.length !== 1 ? "s" : ""}</span>
        <div className="chips">
          <button className={`chip ${filter==="all"?"is-active":""}`} onClick={()=>setFilter("all")}>All</button>
          <button className={`chip chip--stable ${filter==="stable"?"is-active":""}`} onClick={()=>setFilter("stable")}>Stable</button>
          <button className={`chip chip--generally ${filter==="generally"?"is-active":""}`} onClick={()=>setFilter("generally")}>Generally</button>
          <button className={`chip chip--sensitive ${filter==="sensitive"?"is-active":""}`} onClick={()=>setFilter("sensitive")}>Sensitive</button>
        </div>
      </section>

      {/* CARDS */}
      <section className="treat__rail">
        {items.map((t, i) => (
          <article
            key={t.key}
            className="tcard reveal"
            style={{ "--d": `${i * 80}ms` }}
            onMouseMove={onTilt}
            onMouseLeave={resetTilt}
          >
            <header className="tcard__hd">
              <div className="title">
                <Shield className="ic" />
                <h3>{t.name}</h3>
              </div>
              <span className={`badge badge--${t.stability}`}>{STABILITY_LABEL[t.stability]}</span>
            </header>

            {t.hero && (
              <figure className="tcard__media">
                <img src={t.hero} alt={`${t.name} example`} loading="lazy" />
              </figure>
            )}

            <p className="muted">Typical species: {t.species}</p>
            <p>{t.summary}</p>

            <details className="expander">
              <summary><Star className="ic" /> Care &amp; handling</summary>
              <p>{t.care}</p>
            </details>

            <details className="expander">
              <summary><Doc className="ic" /> Report wording</summary>
              <ul className="chips chips--soft">
                {t.report.map((r) => <li key={r} className="chip">{r}</li>)}
              </ul>
            </details>
          </article>
        ))}
      </section>

      {/* NOTE + CTA */}
      <section className="treat__note reveal">
        <p>
          <strong>Reading reports:</strong> Look for lines such as “Heated,” “No indications of heating,”
          “Evidence of surface diffusion,” or “Clarity enhanced (oil/resin).”
        </p>
      </section>

      <section className="treat__cta reveal">
        <Link to="/" className="btn btn--text">← Back Home</Link>
      </section>
    </main>
  );
}
