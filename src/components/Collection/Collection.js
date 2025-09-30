import React, { useEffect, useMemo, useState } from "react";
import "./Collection.css";

/* ===== Images ===== */
import g1 from "../../assets/gems/gem1.png";
import g2 from "../../assets/gems/gem2.png";
import g3 from "../../assets/gems/gem3.png";
import g4 from "../../assets/gems/gem4.png";
import g5 from "../../assets/gems/gem5.png";
import g6 from "../../assets/gems.jpg"; 


/* ====== Shape icons ====== */
function ShapeIcon({ id }) {
  switch (id) {
    case "oct-square":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
            <rect x="24" y="24" width="72" height="72" />
            <rect x="36" y="36" width="48" height="48" />
            <rect x="48" y="48" width="24" height="24" />
          </g>
        </svg>
      );
    case "oct-rect":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
            <rect x="44" y="18" width="32" height="84" />
            <rect x="50" y="28" width="20" height="64" />
            <rect x="54" y="38" width="12" height="44" />
          </g>
        </svg>
      );
    case "round":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3">
            <circle cx="60" cy="60" r="40" />
            <polyline points="60,20 76,36 100,60 76,84 60,100 44,84 20,60 44,36 60,20" />
            <line x1="60" y1="20" x2="60" y2="100" />
          </g>
        </svg>
      );
    case "oval":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3">
            <ellipse cx="60" cy="60" rx="34" ry="44" />
            <ellipse cx="60" cy="60" rx="22" ry="32" />
          </g>
        </svg>
      );
    case "pear":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M60 18C70 32 88 44 88 68a28 28 0 1 1-56 0c0-24 18-36 28-50Z" />
            <line x1="60" y1="18" x2="60" y2="96" />
          </g>
        </svg>
      );
    case "heart":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M60 98C30 78 20 62 20 48a18 18 0 0 1 34-10l6 8 6-8a18 18 0 0 1 34 10c0 14-10 30-40 50Z" />
          </g>
        </svg>
      );
    case "cushion":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
            <rect x="26" y="26" width="68" height="68" rx="16" />
            <rect x="40" y="40" width="40" height="40" rx="10" />
            <line x1="26" y1="26" x2="94" y2="94" />
            <line x1="94" y1="26" x2="26" y2="94" />
          </g>
        </svg>
      );
    case "marquise":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M12 60c18-26 36-40 48-40s30 14 48 40c-18 26-36 40-48 40S30 86 12 60Z" />
            <line x1="12" y1="60" x2="108" y2="60" />
          </g>
        </svg>
      );
    case "cabo-oval":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3">
            <ellipse cx="60" cy="60" rx="30" ry="42" />
          </g>
        </svg>
      );
    case "sugarloaf":
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
            <rect x="28" y="28" width="64" height="64" rx="12" />
            <path d="M28 92 92 28M92 92 28 28" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}

/* ====== Data ====== */
const SHAPES = [
  { id: "oct-square", label: "Octagonal Square" },
  { id: "oct-rect", label: "Octagonal Rectangle" },
  { id: "round", label: "Round" },
  { id: "oval", label: "Oval" },
  { id: "pear", label: "Pear" },
  { id: "heart", label: "Heart" },
  { id: "cushion", label: "Cushion" },
  { id: "marquise", label: "Marquise" },
  { id: "cabo-oval", label: "Cabochon Oval" },
  { id: "sugarloaf", label: "Sugarloaf" },
];
const SHAPE_LABEL = Object.fromEntries(SHAPES.map((s) => [s.id, s.label]));

const COLORS = [
  { id: "blue", label: "Blue" },
  { id: "yellow", label: "Yellow" },
  { id: "green", label: "Green" },
  { id: "purple", label: "Purple" },
  { id: "red", label: "Red" },
  { id: "peach", label: "Peach" },
  { id: "colorless", label: "Colorless" },
  { id: "teal", label: "Teal" },
  { id: "brown", label: "Brown" },
  { id: "pink", label: "Pink" },
  { id: "padparadscha", label: "Padparadscha" },
];
const COLOR_LABEL = Object.fromEntries(COLORS.map((c) => [c.id, c.label]));

/* ===== Products (3 images each) ===== */
const PRODUCTS = [
  { id:"G001", slug:"blue-sapphire-g001", name:"Blue Sapphire", shape:"oval", color:"blue", price:1440, currency:"USD", status:"available", images:[g1,g4,g5], weightCt:1.86, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G002", slug:"ruby-g002", name:"Ruby", shape:"cushion", color:"red", price:1890, currency:"USD", status:"available", images:[g2,g1,g3], weightCt:1.22, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G003", slug:"padparadscha-g003", name:"Padparadscha Sapphire", shape:"oval", color:"padparadscha", price:3250, currency:"USD", status:"available", images:[g2,g5,g1], weightCt:1.34, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G004", slug:"yellow-sapphire-g004", name:"Yellow Sapphire", shape:"oct-rect", color:"yellow", price:980, currency:"USD", status:"available", images:[g3,g1,g2], weightCt:2.10, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G005", slug:"pink-sapphire-g005", name:"Pink Sapphire", shape:"round", color:"pink", price:1150, currency:"USD", status:"available", images:[g5,g2,g1], weightCt:1.08, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G006", slug:"alexandrite-g006", name:"Alexandrite (Color-Change)", shape:"pear", color:"green", price:4100, currency:"USD", status:"available", images:[g2,g4,g5], weightCt:0.92, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G007", slug:"spinel-red-g007", name:"Spinel (Red)", shape:"oct-square", color:"red", price:830, currency:"USD", status:"available", images:[g4,g1,g2], weightCt:1.15, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G008", slug:"spinel-cobalt-g008", name:"Spinel (Cobalt Blue)", shape:"cushion", color:"blue", price:1970, currency:"USD", status:"sold", images:[g1,g3,g4], weightCt:1.02, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G009", slug:"zircon-blue-g009", name:"Zircon (Blue)", shape:"oval", color:"blue", price:620, currency:"USD", status:"available", images:[g5,g1,g3], weightCt:2.84, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G010", slug:"garnet-rhodolite-g010", name:"Rhodolite Garnet", shape:"heart", color:"red", price:360, currency:"USD", status:"available", images:[g1,g2,g4], weightCt:2.06, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G011", slug:"garnet-tsavorite-g011", name:"Tsavorite Garnet", shape:"marquise", color:"green", price:1240, currency:"USD", status:"available", images:[g2,g5,g3], weightCt:1.09, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G012", slug:"tourmaline-teal-g012", name:"Tourmaline (Teal)", shape:"oct-rect", color:"teal", price:780, currency:"USD", status:"available", images:[g3,g4,g1], weightCt:2.18, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G013", slug:"tourmaline-bi-color-g013", name:"Tourmaline (Bi-Color)", shape:"cushion", color:"peach", price:860, currency:"USD", status:"available", images:[g1,g5,g2], weightCt:1.76, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G014", slug:"aquamarine-g014", name:"Aquamarine", shape:"oct-square", color:"teal", price:690, currency:"USD", status:"available", images:[g4,g2,g1], weightCt:1.58, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G015", slug:"topaz-imperial-g015", name:"Imperial Topaz", shape:"oval", color:"peach", price:520, currency:"USD", status:"available", images:[g3,g5,g2], weightCt:2.12, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G016", slug:"amethyst-g016", name:"Amethyst", shape:"round", color:"purple", price:180, currency:"USD", status:"available", images:[g2,g1,g3], weightCt:3.40, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G017", slug:"peridot-g017", name:"Peridot", shape:"oval", color:"green", price:240, currency:"USD", status:"available", images:[g1,g4,g5], weightCt:1.98, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G018", slug:"morganite-g018", name:"Morganite", shape:"pear", color:"peach", price:420, currency:"USD", status:"available", images:[g3,g2,g5], weightCt:1.67, origin:"Sri Lanka", treatment:"Heated" },
  { id:"G019", slug:"moonstone-g019", name:"Moonstone", shape:"cabo-oval", color:"colorless", price:210, currency:"USD", status:"available", images:[g4,g3,g2], weightCt:2.44, origin:"Sri Lanka", treatment:"Unheated" },
  { id:"G020", slug:"kyanite-g020", name:"Kyanite", shape:"oct-rect", color:"blue", price:260, currency:"USD", status:"available", images:[g5,g1,g2], weightCt:1.71, origin:"Sri Lanka", treatment:"Unheated" },
];


/* ===== Tiny, self-contained slider used inside each card ===== */
function MiniSlider({ images = [], interval = 2600 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1) return;
    const rm = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (rm && rm.matches) return;
    const t = setInterval(() => {
      if (!paused) setI((v) => (v + 1) % images.length);
    }, interval);
    return () => clearInterval(t);
  }, [images.length, interval, paused]);

  return (
    <div
      className="mini-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mini-slider__track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {images.map((src, idx) => (
          <div className="mini-slider__slide" key={idx}>
            <img src={src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <div className="mini-slider__dots" aria-hidden="true">
          {images.map((_, d) => (
            <span
              key={d}
              className={`dot ${i === d ? "is-active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setI(d);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* helpers */
const money = (n, c = "USD") =>
  n.toLocaleString(undefined, { style: "currency", currency: c });

/* visible items: 10 desktop, 4 mobile */
function useVisibleCount() {
  const [count, setCount] = useState(10);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const apply = () => setCount(mq.matches ? 4 : 10);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);
  return count;
}

/* ===== Minimal product card ===== */
function LiteCard({ p, idx }) {
  const detailsHref = `/gems/${p.slug}`;
  const sold = p.status === "sold";
  return (
    <article className="gem-card gem-card--lite" data-reveal style={{ "--i": idx }}>
      <span className={`pill ${sold ? "pill--sold" : "pill--ok"}`}>
        {sold ? "Sold" : "Available"}
      </span>

      <a className="gem-card__media" href={detailsHref} aria-label={p.name}>
        <MiniSlider images={p.images} />
        <span className="ct-badge">{p.weightCt} ct</span>
        <span className="scrim" aria-hidden="true" />
      </a>

      <div className="gc-info">
        <h4 className="gc-name">
          <a href={detailsHref}>{p.name}</a>
        </h4>

        <div className="gc-chips">
          <span className="chip">{SHAPE_LABEL[p.shape]}</span>
          <span className={`chip chip--color chip--${p.color}`}>{COLOR_LABEL[p.color]}</span>
        </div>

        <div className="gc-bottom">
          <span className="gc-price">{money(p.price, p.currency)}</span>
          <div className="gc-actions">
            <a className="btn btn--primary" href={detailsHref}>View</a>
            <button className="btn btn--ghost" type="button">Inquiry</button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Collection() {
  const [shape, setShape] = useState(null);
  const [color, setColor] = useState(null);
  const [q, setQ] = useState("");

  const toggle = (setter, cur, val) => setter(cur === val ? null : val);
  const clearAll = () => { setShape(null); setColor(null); setQ(""); };

  const filteredTop20 = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const data = PRODUCTS.filter(
      (p) =>
        (!shape || p.shape === shape) &&
        (!color || p.color === color) &&
        (needle ? (p.name + " " + p.id).toLowerCase().includes(needle) : true)
    );
    return data.slice(0, 20);
  }, [shape, color, q]);

  const visible = useVisibleCount();
  const list = filteredTop20.slice(0, visible);

    /* reveal on scroll (robust) */
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll(".gem-card--lite[data-reveal]")
    );

    const show = (el) => el.classList.add("is-in");

    // Fallback: if IO unsupported, just show them
    if (typeof IntersectionObserver === "undefined") {
      els.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        });
      },
      {
        // make it easier to trigger
        root: null,
        rootMargin: "120px 0px",
        threshold: 0.01,
      }
    );

    // Observe & also immediately reveal anything already in view
    els.forEach((el) => {
      io.observe(el);
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight - 120) show(el);
    });

    return () => io.disconnect();
  }, [list]);


  return (
    <section className="collection-only">
      {/* ===== Shape ===== */}
      <section className="shop2">
        <h2 className="shop2__title">Shop by Shape</h2>
        <div className="shop2__row" aria-label="Shape options">
          {SHAPES.map((s) => (
            <button
              key={s.id}
              className={`shape-card sm ${shape === s.id ? "is-active" : ""}`}
              onClick={() => toggle(setShape, shape, s.id)}
              aria-pressed={shape === s.id}
              title={s.label}
            >
              <div className="shape-card__icon"><ShapeIcon id={s.id} /></div>
              <span className="shape-card__label">{s.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== Color ===== */}
      <section className="shop2">
        <h2 className="shop2__title">Shop by Color</h2>
        <div className="color-dots" aria-label="Color options">
          {COLORS.map((c) => (
            <button
              key={c.id}
              className={`color-dot ${color === c.id ? "is-active" : ""}`}
              data-color={c.id}
              onClick={() => toggle(setColor, color, c.id)}
              aria-pressed={color === c.id}
              title={c.label}
            >
              <span className="dot" /><span className="dot-label">{c.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== Search & reset ===== */}
      <section className="filters filters--slim">
        <input
          className="input"
          placeholder="Search gems by name or ID…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn-clear" onClick={clearAll}>Reset</button>
        <span className="results-count" aria-live="polite">
          Showing {list.length} of {filteredTop20.length} matches
        </span>
      </section>

      {/* ===== Store ===== */}
      <section className="store">
        <div className="store__grid store__grid--tall">
          {list.map((p, idx) => (
            <LiteCard key={p.id} p={p} idx={idx} />
          ))}
        </div>

        {/* Advanced filter CTA */}
        <div className="adv-filter-wrap">
          <button
            className="btn adv-filter-btn"
            type="button"
            onClick={() => (window.location.href = "/gems/advanced")}
          >
            ⚙️ Advanced Gem Filter
          </button>
        </div>
      </section>
    </section>
  );
}
