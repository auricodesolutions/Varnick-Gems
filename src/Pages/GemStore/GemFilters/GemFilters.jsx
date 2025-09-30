import React, { useEffect, useMemo } from "react";
import "./GemFilters.css";

/**
 * GemFilters
 * - value: { category: string|null, shapes:Set<string>, colors:Set<string>, carat:{min:number,max:number}|null }
 * - onChange(next)
 */
export default function GemFilters({ value, onChange, categories, shapes, colors, caratRanges }) {
  const v = value ?? { category: null, shapes: new Set(), colors: new Set(), carat: null };

  const CATS = categories ?? DEFAULT_CATEGORIES;
  const SHAPES = shapes ?? DEFAULT_SHAPES;
  const COLORS = colors ?? DEFAULT_COLORS;
  const RANGES = caratRanges ?? DEFAULT_CARAT_RANGES;

  const selectedCount = useMemo(
    () =>
      (v.category ? 1 : 0) +
      v.shapes.size +
      v.colors.size +
      (v.carat ? 1 : 0),
    [v]
  );

  const setCategory = (c) => onChange({ ...v, category: v.category === c ? null : c });
  const toggleShape = (s) => {
    const set = new Set(v.shapes);
    set.has(s) ? set.delete(s) : set.add(s);
    onChange({ ...v, shapes: set });
  };
  const toggleColor = (c) => {
    const set = new Set(v.colors);
    set.has(c.name) ? set.delete(c.name) : set.add(c.name);
    onChange({ ...v, colors: set });
  };
  const setCarat = (r) => onChange({ ...v, carat: JSON.stringify(v.carat) === JSON.stringify(r) ? null : r });
  const clearAll = () => onChange({ category: null, shapes: new Set(), colors: new Set(), carat: null });

  // Smooth reveal-on-scroll for blocks (safe: no layout change if unsupported)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".gf .reveal").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [CATS.length, SHAPES.length, COLORS.length, RANGES.length]);

  return (
    <section className="gf">
      <header className="gf__hdr reveal">
        <h2>Filter Gems</h2>
        <div className="gf__actions">
          {selectedCount > 0 && <span className="gf__count">{selectedCount} selected</span>}
          <button className="gf__clear" onClick={clearAll} aria-label="Clear all filters">Clear all</button>
        </div>
      </header>

      {/* Categories — image tiles (snap scroll on mobile) */}
      <div className="gf__block reveal">
        <h3 className="gf__title">Natural Stones</h3>
        <p className="gf__sub">Buy natural stone by category</p>
        <div className="row row--tiles" role="list">
          {CATS.map((c) => (
            <button
              key={c.name}
              className={`tile ${v.category === c.name ? "active" : ""}`}
              onClick={() => setCategory(c.name)}
              role="listitem"
              aria-pressed={v.category === c.name}
              title={c.name}
            >
              <img src={c.img} alt={c.name} loading="lazy" />
              <span className="tile__label">{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Shapes — icon row */}
      <div className="gf__block reveal">
        <h3 className="gf__title">Stones by Shapes</h3>
        <p className="gf__sub">Buy a variety of gemstone shapes</p>
        <div className="row row--icons" role="list">
          {SHAPES.map((s) => (
            <button
              key={s.name}
              className={`shape ${v.shapes.has(s.name) ? "active" : ""}`}
              onClick={() => toggleShape(s.name)}
              role="listitem"
              aria-pressed={v.shapes.has(s.name)}
              title={s.name}
            >
              <s.Icon />
              <span>{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Colors — big swatches */}
      <div className="gf__block reveal">
        <h3 className="gf__title">Stones by Colors</h3>
        <p className="gf__sub">Explore a vibrant spectrum of colors</p>
        <div className="row row--colors" role="list">
          {COLORS.map((c) => (
            <button
              key={c.name}
              className={`swatch ${v.colors.has(c.name) ? "active" : ""}`}
              onClick={() => toggleColor(c)}
              role="listitem"
              aria-pressed={v.colors.has(c.name)}
              title={c.name}
            >
              <span className="dot" style={{ background: c.hex }} />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Carat ranges — pill chips */}
      <div className="gf__block reveal">
        <h3 className="gf__title">Stones by Carat Weight</h3>
        <p className="gf__sub">Select your stone by carat weight</p>
        <div className="row row--chips" role="list">
          {RANGES.map((r) => {
            const active = JSON.stringify(v.carat) === JSON.stringify(r);
            return (
              <button
                key={`${r.min}-${r.max ?? "up"}`}
                className={`chip ${active ? "active" : ""}`}
                onClick={() => setCarat(r)}
                role="listitem"
                aria-pressed={active}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Defaults (images can be replaced with your assets) ---------- */
const PH = (txt) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='250' height='180'>
      <rect width='100%' height='100%' rx='16' fill='#f3f6fc'/>
      <text x='50%' y='54%' font-family='Inter,Arial' font-size='16' fill='#445' text-anchor='middle'>${txt}</text>
    </svg>`
  );

const DEFAULT_CATEGORIES = [
  { name: "Precious Gemstones", img: PH("Precious") },
  { name: "Semi Precious", img: PH("Semi Precious") },
  { name: "Rashi Ratna", img: PH("Rashi Ratna") },
  { name: "Birth Stones", img: PH("Birth Stones") },
  { name: "Bi Color", img: PH("Bi Color") },
  { name: "Exclusive", img: PH("Exclusive") },
  { name: "Matching Pairs", img: PH("Matching Pairs") },
  { name: "Lots Gemstones", img: PH("Lots") },
  { name: "Layouts/Sets", img: PH("Layouts / Sets") },
  { name: "Fancy Cut", img: PH("Fancy Cut") },
];

/* Simple inline icons (stroke) */
const mkIcon = (d) => () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </g>
  </svg>
);

const SHAPE_ROUND = mkIcon(<circle cx="12" cy="12" r="8.5" />);
const SHAPE_OVAL = mkIcon(<ellipse cx="12" cy="12" rx="9" ry="7" />);
const SHAPE_EMERALD = mkIcon(<path d="M8 4h8l4 4v8l-4 4H8l-4-4V8z" />);
const SHAPE_PEAR = mkIcon(<path d="M12 3c3 6 6 7.5 6 11a6 6 0 1 1-12 0c0-3.5 3-5 6-11z" />);
const SHAPE_HEART = mkIcon(<path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.7-7 9-7 9z" />);
const SHAPE_TRILLIANT = mkIcon(<path d="M12 4l8 14H4z" />);
const SHAPE_ASSCHER = mkIcon(<path d="M7 4h10l3 3v10l-3 3H7l-3-3V7z M9 7h6l2 2v6l-2 2H9l-2-2V9z" />);
const SHAPE_PRINCESS = mkIcon(<rect x="5" y="5" width="14" height="14" rx="2" />);
const SHAPE_MARQUISE = mkIcon(<path d="M12 3c5 3 7 6 7 9s-2 6-7 9c-5-3-7-6-7-9s2-6 7-9z" />);
const SHAPE_CUSHION = mkIcon(<rect x="5" y="5" width="14" height="14" rx="4" />);
const SHAPE_CABOCHON = mkIcon(<ellipse cx="12" cy="12" rx="8" ry="6" />);
const SHAPE_BAGUETTE = mkIcon(<rect x="4" y="9" width="16" height="6" rx="1.5" />);

export const DEFAULT_SHAPES = [
  { name: "Round", Icon: SHAPE_ROUND },
  { name: "Oval", Icon: SHAPE_OVAL },
  { name: "Emerald Cut", Icon: SHAPE_EMERALD },
  { name: "Pear", Icon: SHAPE_PEAR },
  { name: "Heart", Icon: SHAPE_HEART },
  { name: "Trilliant", Icon: SHAPE_TRILLIANT },
  { name: "Asscher Cut", Icon: SHAPE_ASSCHER },
  { name: "Princess", Icon: SHAPE_PRINCESS },
  { name: "Marquise", Icon: SHAPE_MARQUISE },
  { name: "Cushion", Icon: SHAPE_CUSHION },
  { name: "Cabochon", Icon: SHAPE_CABOCHON },
  { name: "Baguette", Icon: SHAPE_BAGUETTE },
];

export const DEFAULT_COLORS = [
  { name: "Red",    hex: "#ef4444" },
  { name: "Green",  hex: "#16a34a" },
  { name: "Blue",   hex: "#2563eb" },
  { name: "Pink",   hex: "#ec4899" },
  { name: "Yellow", hex: "#f59e0b" },
  { name: "Orange", hex: "#fb923c" },
  { name: "Purple", hex: "#8b5cf6" },
  { name: "Brown",  hex: "#8b5e34" },
  { name: "Grey",   hex: "#cbd5e1" },
  { name: "White",  hex: "#ffffff" },
  { name: "Black",  hex: "#111827" },
];

export const DEFAULT_CARAT_RANGES = [
  { label: "0 to 1",  min: 0,  max: 1 },
  { label: "1 to 2",  min: 1,  max: 2 },
  { label: "2 to 3",  min: 2,  max: 3 },
  { label: "3 to 4",  min: 3,  max: 4 },
  { label: "4 to 5",  min: 4,  max: 5 },
  { label: "5 to 6",  min: 5,  max: 6 },
  { label: "6 to 7",  min: 6,  max: 7 },
  { label: "7 to 8",  min: 7,  max: 8 },
  { label: "8 to 9",  min: 8,  max: 9 },
  { label: "9 to 10", min: 9,  max: 10 },
  { label: "10 to 11",min: 10, max: 11 },
  { label: "11 to 12",min: 11, max: 12 },
  { label: "12 to 13",min: 12, max: 13 },
  { label: "13 to 14",min: 13, max: 14 },
  { label: "14 to 15",min: 14, max: 15 },
  { label: "15 to 16",min: 15, max: 16 },
  { label: "16 to 17",min: 16, max: 17 },
  { label: "17 to 18",min: 17, max: 18 },
  { label: "18 to 19",min: 18, max: 19 },
  { label: "19 to 20",min: 19, max: 20 },
  { label: "20 to 21",min: 20, max: 21 },
  { label: "21 to 22",min: 21, max: 22 },
  { label: "22 to 23",min: 22, max: 23 },
  { label: "23 to 24",min: 23, max: 24 },
  { label: "25 to 26",min: 25, max: 26 },
  { label: "26 to 27",min: 26, max: 27 },
  { label: "27 to 28",min: 27, max: 28 },
  { label: "30 & above", min: 30, max: null },
];
