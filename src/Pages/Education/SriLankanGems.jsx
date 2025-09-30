import React, { useEffect, useRef, useState } from "react";
import "./SriLankanGems.css";

/* Reuse your assets */
import headerImg from "../../assets/srilankIndustryPageHero.jpg";
import pitImg from "../../assets/2.png";
import riverImg from "../../assets/3.png";
import trayImg from "../../assets/4.png";
import Footer from "../../components/Footer/Footer";

/* ---------- Utilities ---------- */
function CountUp({ end = 1000, duration = 1200, suffix = "" }) {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / duration);
        setN(Math.round(end * p));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.disconnect();
    }, { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix && <span className="suffix">{suffix}</span>}
    </span>
  );
}

/* ---------- Reusable intro block (prose + image) ---------- */
function IntroBlock({ title, paras = [], img, alt, flip = false, delay = 0 }) {
  return (
    <article className={`prose-split ${flip ? "flip" : ""}`}>
      <div className="prose reveal" style={{ transitionDelay: `${delay}ms` }}>
        {title && <h2>{title}</h2>}
        {paras.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="prose-media reveal" style={{ transitionDelay: `${delay + 80}ms` }}>
        <img loading="lazy" src={img} alt={alt} />
      </div>
    </article>
  );
}

/* Long introductions */
const INTRO_BLOCKS = [
  {
    title: "A heritage written in trade winds",
    paras: [
      "For centuries, sailors and merchants knew Sri Lanka as Serendib, an island whose rivers hid pockets of brilliant minerals. From ancient ports, gemstones traveled to Middle Eastern markets and onward across Asia along the monsoon routes.",
      "Travelers recorded that they returned with ‘jewels of Serendib’. That tradition still lives in Ratnapura and Elahera, where families recover stones by hand and pass skills from one generation to the next."
    ],
    img: headerImg,
    alt: "Historic timber-braced pit viewed from above"
  },
  {
    title: "Legends & famous stones",
    paras: [
      "Stories tell of kings and queens seeking Sri Lankan stones—tales of rubies fit for royal gifts and sapphires cherished for their open, luminous color.",
      "In modern times, Ceylon blue sapphires continue to symbolize elegance. Their bright royal blue has appeared in celebrated pieces and remains a favorite among collectors."
    ],
    img: pitImg,
    alt: "Miner working inside a braced pit",
    flip: true
  },
  {
    title: "From river gravels to world collections",
    paras: [
      "Our gemstones form in weathered gravels called illam. Heavier crystals settled over ages and today are panned and sorted with care—an approach that respects land and water.",
      "From rough selection to precise cutting and clear disclosure, each step is designed to preserve the stone’s natural beauty and your confidence."
    ],
    img: riverImg,
    alt: "Gem panning in a forest stream"
  }
];

export default function SriLankanGems() {
  const [active, setActive] = useState("#origins");
  const [showTop, setShowTop] = useState(false);

  /* Reveal-on-scroll */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.15, rootMargin: "-60px" }
    );
    const nodes = document.querySelectorAll(".reveal");
    if (reduced) nodes.forEach((n) => n.classList.add("visible"));
    else nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  /* Active section highlighter for sticky tabs */
  useEffect(() => {
    const ids = ["#origins", "#intros", "#methods", "#values", "#faq"];
    const sections = ids.map((id) => document.querySelector(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        // pick the one most visible
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActive(`#${vis[0].target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, []);

  /* Back-to-top FAB visibility */
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="sl-page">
      {/* HERO */}
      <header className="sl-hero">
        <div className="sl-hero__media" style={{ backgroundImage: `url(${headerImg})` }} />
        <div className="sl-hero__scrim" />
        <div className="sl-hero__inner">
          <h1 className="title-xl reveal" style={{ transitionDelay: "80ms" }}>
            The island of sapphires—heritage, craft, and natural beauty
          </h1>
          <p className="lead reveal" style={{ transitionDelay: "160ms" }}>
            Sri Lanka—<em>Ratna-Dweepa</em>—has supplied the world with fine gemstones for over two thousand years.
            Explore how our gems are discovered, cut with care, and why collectors trust stones from our island.
          </p>
          <a className="scroll-hint" href="#tabs" aria-label="Scroll to content">
            <span></span>
          </a>
        </div>
      </header>

      {/* STICKY SECTION TABS (mobile scrollable) */}
      <nav id="tabs" className="section-tabs" aria-label="Page sections">
        <div className="tabs-inner">
          {[
            { href: "#origins", label: "Origins" },
            { href: "#intros", label: "History" },
            { href: "#methods", label: "Mining" },
            { href: "#faq", label: "FAQ" }
          ].map((t) => (
            <a key={t.href} href={t.href} className={active === t.href ? "is-active" : ""}>
              {t.label}
            </a>
          ))}
        </div>
      </nav>

      {/* QUICK FACTS */}
      <section className="sl-section sl-stats" aria-label="Quick facts">
        <div className="container">
          <div className="stat reveal">
            <div className="stat__num"><CountUp end={2000} suffix="+" /></div>
            <div className="stat__label">years of trade</div>
          </div>
          <div className="stat reveal" style={{ transitionDelay: "80ms" }}>
            <div className="stat__num"><CountUp end={9} /></div>
            <div className="stat__label">major gem fields</div>
          </div>
          <div className="stat reveal" style={{ transitionDelay: "160ms" }}>
            <div className="stat__num"><CountUp end={25} suffix="+" /></div>
            <div className="stat__label">gem varieties</div>
          </div>
          <div className="stat reveal" style={{ transitionDelay: "240ms" }}>
            <div className="stat__num"><CountUp end={95} suffix="%" /></div>
            <div className="stat__label">mining by hand</div>
          </div>
        </div>
      </section>

      {/* ORIGINS (short intro card) */}
      <section id="origins" className="sl-section">
        <div className="container">
          <div className="intro-card reveal">
            <h2>Where the story begins</h2>
            <p>
              Sri Lankan gems typically form in ancient river gravels called <b>illam</b>.
              Over millions of years, heavy minerals settled in pockets across Ratnapura,
              Elahera, and other fields. Families and small teams recover stones carefully—
              a human-scale approach that respects land and community.
            </p>
          </div>
        </div>
      </section>

      {/* LONG INTRODUCTIONS */}
      <section id="intros" className="sl-section sl-more-intros">
        <div className="container">
          {INTRO_BLOCKS.map((b, i) => (
            <IntroBlock key={i} {...b} delay={i * 80} />
          ))}
        </div>
      </section>

      {/* MINING METHODS */}
      <section id="methods" className="sl-section sl-splits">
        <div className="container">
          <article className="split">
            <div className="split__media reveal tilt">
              <img src={pitImg} loading="lazy" alt="Inside a timber-braced gem pit in Sri Lanka" />
            </div>
            <div className="split__text reveal" style={{ transitionDelay: "100ms" }}>
              <h3>Pit mining</h3>
              <p>
      Where gem-bearing gravel (<b>illam</b>) lies below the surface, miners open a narrow, timber-braced
      shaft. A collar pit is squared and cribbed, then the team sinks carefully through overburden until
      they reach the pay layer. Gravel is lifted in buckets by rope or windlass, washed nearby, and the
      site is reinstated when work ends.
    </p>
    <ul className="ticks">
      <li><b>Locate & test:</b> trial holes/hand augers confirm the depth and thickness of illam.</li>
      <li><b>Set out & shore:</b> compact footprint (often ~1–2 m across) with stout timbers and braces.</li>
      <li><b>Excavate & hoist:</b> hoist buckets with a tripod or windlass; spotter manages safety topside.</li>
      <li><b>Dewater & ventilate:</b> cut a sump and pump seepage; keep the shaft well lit and airy.</li>
      <li><b>Wash & sort:</b> sluice gravel; pick sapphire, spinel, zircon, garnet, cat’s-eye concentrates.</li>
      <li><b>Backfill & restore:</b> layer backfill, return topsoil, compact, and re-plant the area.</li>
    </ul>
    <p className="muted">
      Safety first: team of three, daily checks on shoring/ropes, PPE, fenced perimeter, and weather-aware
      schedules—plus full treatment disclosure and optional lab reports for transparency.
    </p>
            </div>
          </article>

          <article className="split flip">
            <div className="split__media reveal tilt">
              <img src={riverImg} loading="lazy" alt="Panning gemstones in a forest stream" />
            </div>
            <div className="split__text reveal" style={{ transitionDelay: "100ms" }}>
              <h3>River panning</h3>
               <p>
      Alluvial gemstones gather where water slows—inside bends, behind boulders, and on old
      terraces. Gravel is loaded into a woven tray or sieve, submerged, and washed in cycles:
      shake to suspend clay, let the heavies settle, pour off the lighter fraction, then repeat.
    </p>
    <p>
      A few practiced swirls bring the <b>heaviest minerals</b> to the center of the tray. Under good
      light you can pick out flashes of sapphire, spinel, zircon, garnet, or cat’s-eye chrysoberyl.
    </p>
    <ul className="ticks">
      <li><b>Spot & sample:</b> read the river (point bars, eddies, black-sand streaks) and test multiple pans.</li>
      <li><b>Concentrate:</b> tilt/swirl so heavies migrate inward; tap the rim to line them up for inspection.</li>
      <li><b>Low impact:</b> hand tools only, use small settling pits, and refill test holes after work.</li>
      <li><b>Timing:</b> safer, clearer results during lower flows and stable weather.</li>
      <li><b>Tell-it-true:</b> any later enhancements or lab reports are <u>openly disclosed</u>.</li>
    </ul>
    <p className="muted">
      Typical pan contents: black sands (magnetite/ilmenite), garnet grains, zircons—and, with luck,
      bright sapphire or pastel padparadscha crystals.
    </p>
            </div>
          </article>

          <article className="split">
            <div className="split__media reveal tilt">
              <img src={trayImg} loading="lazy" alt="Rough stones placed on a rattan tray" />
            </div>
            <div className="split__text reveal" style={{ transitionDelay: "100ms" }}>
              <h3>From rough to brilliance</h3>
              <p>
                After sorting by species, color and clarity, each rough crystal is planned. The cutter studies growth lines, color zoning and inclusions, then marks the best orientation so the face-up color is strong and extinction (dark areas) is minimized. For sapphires, the stone is often angled to keep the hue lively; if asterism is present, it may be oriented for a star cabochon rather than faceted.
                The rough is trimmed and preformed—sawn or nibbled to remove fractures and shaped (oval and cushion are common for sapphire to conserve weight). </p>
                <p>Here the biggest trade-off is weighed: yield vs beauty. Windows (too shallow) and overly deep bellies are avoided.Next comes aceting & polishing. Pavilion facets set the light return; crown facets set scintillation. Proportions and symmetry are tuned to keep the stone bright without a window. 
                Corundum is polished with progressively finer laps (e.g., 1200 → 3k → 8k → 50k) using diamond or alumina for a crisp, glassy finish. Girdles are evened for safe setting.Some stones receive heat enhancement to improve color/clarity. Gentle heat can soften silk; higher temperatures can deepen blue or reduce haze. Any enhancement is openly declared, and we do not hide treatments—no glass filling or diffusion is ever represented as natural.<p/>
                <p>Finally, each gem is quality-checked for symmetry, meet-points, proportions, and eye-cleanliness; measurements and weight are recorded; calibrated photos/videos are taken. If you want independent verification, we can arrange a lab report.</p>
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="sl-section sl-faq">
        <div className="container">
          <h2 className="section-title reveal">Frequently asked</h2>
          <details className="faq reveal">
            <summary>Are Sri Lankan sapphires heated?</summary>
            <p>Some are, some are not. Heat can improve color and clarity. We always disclose treatments and can help you choose unheated stones if that’s your preference.</p>
          </details>
          <details className="faq reveal" style={{ transitionDelay: "80ms" }}>
            <summary>Do you guarantee the origin?</summary>
            <p>Origin is an expert opinion and may be lab-assessed. When you request a report, we’ll coordinate with respected labs and share results transparently.</p>
          </details>
          <details className="faq reveal" style={{ transitionDelay: "160ms" }}>
            <summary>Can I see videos before buying?</summary>
            <p>Yes—natural-light photos and videos are available so you can evaluate color, brilliance, and inclusions clearly.</p>
          </details>
        </div>
      </section>

      {/* CTA */}
      <section className="sl-cta">
        <div className="container reveal">
          <h3>Ready to find your stone?</h3>
          <p>Tell us your dream color and size—we’ll shortlist beautiful options for you.</p>
          <a href="/contact" className="btn-primary">Start a conversation</a>
        </div>
      </section>

      {/* Back to top */}
      <a
        href="#tabs"
        className={`to-top ${showTop ? "show" : ""}`}
        aria-label="Back to top"
        title="Back to top"
      >
        ↑
      </a>
      <Footer/>
    </main>
  );
}
