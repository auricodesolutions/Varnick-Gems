import React, { useEffect, useMemo, useRef, useState } from "react";
import "./GemProductList.css";

/** Optional: pass `products` as a prop. If not provided, demo data is used. */
export default function GemProductList({ products }) {
  const data = products?.length ? products : DEMO_PRODUCTS;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular"); // popular | price-asc | price-desc | rating | newest
  const [view, setView] = useState("grid"); // grid | list
  const [favs, setFavs] = useState(() => new Set());

  // Distinct categories from data
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(data.map((p) => p.category)))],
    [data]
  );

  // Filter + sort
  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = data.filter((p) => {
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesC = category === "All" || p.category === category;
      return matchesQ && matchesC;
    });

    const sorters = {
      popular: (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      rating: (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
      newest: (a, b) => new Date(b.addedAt) - new Date(a.addedAt),
    };
    out.sort(sorters[sort] || sorters.popular);
    return out;
  }, [data, query, category, sort]);

  // Reveal-on-scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items.length, view, category, sort, query]);

  // Favorites toggle
  const toggleFav = (id) =>
    setFavs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <section className="gemstore">
      {/* Controls */}
      <header className="gemstore__controls">
        <div className="gs__search">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gems, colors, categories…"
            aria-label="Search products"
          />
          {query && (
            <button className="clear" onClick={() => setQuery("")} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>

        <div className="gs__right">
          <div className="gs__sort">
            <label htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <div className="gs__view">
            <button
              className={view === "grid" ? "active" : ""}
              onClick={() => setView("grid")}
              aria-label="Grid view"
              title="Grid view"
            >
              <GridIcon />
            </button>
            <button
              className={view === "list" ? "active" : ""}
              onClick={() => setView("list")}
              aria-label="List view"
              title="List view"
            >
              <ListIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Category chips */}
      <div className="gemstore__chips" role="tablist" aria-label="Categories">
        {categories.map((c) => (
          <button
            key={c}
            className={`chip ${c === category ? "active" : ""}`}
            onClick={() => setCategory(c)}
            role="tab"
            aria-selected={c === category}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid/List */}
      <div className={`gemstore__grid ${view}`}>
        {items.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            index={i}
            loved={favs.has(p.id)}
            onToggleFav={() => toggleFav(p.id)}
            compact={view === "list"}
          />
        ))}
        {!items.length && (
          <div className="empty reveal">
            <span>😿</span>
            <p>No gems match your filters.</p>
            <button onClick={() => { setQuery(""); setCategory("All"); setSort("popular"); }}>
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* -----------------------------------------------------------
   Product Card (3D tilt, parallax image, glow, quick actions)
------------------------------------------------------------ */
function ProductCard({ product, index, loved, onToggleFav, compact }) {
  const {
    name,
    price,
    carat,
    color,
    cut,
    clarity,
    rating = 4.6,
    reviews = 0,
    images = [],
    category,
    stock = 6,
  } = product;

  const img = images[0];
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const shineRef = useRef(null);

  // 3D tilt
  const onMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height; // 0..1
    const rx = (py - 0.5) * -10; // rotateX
    const ry = (px - 0.5) * 10; // rotateY
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);

    // parallax on image
    if (imgRef.current) {
      const tx = (px - 0.5) * 18;
      const ty = (py - 0.5) * 18;
      imgRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 30px) scale(1.04)`;
    }
    // moving shine
    if (shineRef.current) {
      const sx = px * 100;
      const sy = py * 100;
      shineRef.current.style.background = `radial-gradient(120px 120px at ${sx}% ${sy}%, rgba(255,255,255,.35), transparent 60%)`;
    }
  };
  const onLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty("--rx", `0deg`);
      el.style.setProperty("--ry", `0deg`);
    }
    if (imgRef.current) imgRef.current.style.transform = `translate3d(0,0,18px)`;
    if (shineRef.current) shineRef.current.style.background = `radial-gradient(120px 120px at 50% 0%, rgba(255,255,255,.35), transparent 60%)`;
  };

  return (
    <article
      ref={cardRef}
      className={`product reveal ${compact ? "compact" : ""}`}
      style={{ "--delay": `${Math.min(index * 60, 500)}ms` }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {/* decorative border glow */}
      <div className="ring" aria-hidden="true" />
      <div className="sparkles" aria-hidden="true" />
      <div className="shine" ref={shineRef} aria-hidden="true" />

      <div className="media">
        <img
          ref={imgRef}
          src={img?.src || img || PLACEHOLDER_IMG}
          alt={img?.alt || `${name} gemstone`}
          loading="lazy"
          onLoad={(e) => e.currentTarget.classList.add("loaded")}
        />
        {category && <span className="badge">{category}</span>}
        {stock <= 3 && <span className="badge warn">Low stock</span>}

        <div className="actions">
          <button className={`icon ${loved ? "is-loved" : ""}`} onClick={onToggleFav} aria-label="Toggle wishlist">
            <HeartIcon />
          </button>
          <button className="icon" aria-label="Quick view" title="Quick view">
            <EyeIcon />
          </button>
        </div>
      </div>

      <div className="info">
        <h3 className="name">{name}</h3>

        <div className="meta">
          <span title="Carat weight">{carat} ct</span>
          <span className="dot" />
          <span title="Color">{color}</span>
          {cut && (
            <>
              <span className="dot" />
              <span title="Cut">{cut}</span>
            </>
          )}
          {clarity && (
            <>
              <span className="dot" />
              <span title="Clarity">{clarity}</span>
            </>
          )}
        </div>

        <div className="row">
          <div className="rating" title={`${rating} • ${reviews} reviews`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} filled={i + 1 <= Math.round(rating)} />
            ))}
            <span className="rating__text">{rating.toFixed(1)}</span>
          </div>
          <div className="price">{formatMoney(price)}</div>
        </div>

        <button className="cta">
          <CartIcon />
          Add to cart
        </button>
      </div>
    </article>
  );
}

/* ---------------- Icons (inline, no deps) ---------------- */
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 21l-4.2-4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" stroke="currentColor" strokeWidth="1.4" fill="none" />
    </svg>
  );
}
function ListIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s-7-4.6-9-8.2C1.3 9.7 3.2 6 6.9 6c2.2 0 3.1 1 5.1 3 2-2 2.9-3 5.1-3 3.7 0 5.6 3.7 3.9 6.8C19 16.4 12 21 12 21z"
        fill="currentColor"
      />
    </svg>
  );
}
function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  );
}
function StarIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={filled ? "filled" : ""}>
      <path
        d="M12 3l2.6 5.4 6 0.9-4.3 4.2 1 6-5.3-2.8L6.7 19l1-6L3.3 9.3l6-.9L12 3z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.6"
      />
    </svg>
  );
}
function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6h15l-2 9H8L6 4H3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9.5" cy="20" r="1.2" />
      <circle cx="17.5" cy="20" r="1.2" />
    </svg>
  );
}

/* ---------------- Utils & Demo data ---------------- */
const formatMoney = (n, c = "USD") =>
  (n ?? 0).toLocaleString(undefined, { style: "currency", currency: c });

const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>
       <defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'>
       <stop offset='0%' stop-color='#e3f2fd'/><stop offset='100%' stop-color='#e8f5e9'/></linearGradient></defs>
       <rect width='100%' height='100%' fill='url(#g)'/>
       <text x='50%' y='52%' font-family='Arial' font-size='28' text-anchor='middle' fill='#557'>Gem</text>
     </svg>`
  );

const DEMO_PRODUCTS = [
  {
    id: 1,
    name: "Royal Blue Sapphire",
    category: "Sapphire",
    color: "Blue",
    cut: "Oval",
    clarity: "IF",
    carat: 1.92,
    price: 1250,
    rating: 4.8,
    reviews: 87,
    popularity: 96,
    addedAt: "2025-08-12",
    images: [{ src: "https://images.unsplash.com/photo-1603732551658-5fabb3d8eb90?w=1200&q=60", alt: "Blue sapphire" }],
    stock: 3,
  },
  {
    id: 2,
    name: "Padparadscha Sapphire",
    category: "Sapphire",
    color: "Pink-Orange",
    cut: "Cushion",
    clarity: "VVS1",
    carat: 1.24,
    price: 980,
    rating: 4.9,
    reviews: 41,
    popularity: 92,
    addedAt: "2025-09-10",
    images: [{ src: "https://images.unsplash.com/photo-1599643475566-6fb7d72f0b62?w=1200&q=60", alt: "Padparadscha" }],
    stock: 6,
  },
  {
    id: 3,
    name: "Ruby – Pigeon Blood",
    category: "Ruby",
    color: "Red",
    cut: "Pear",
    clarity: "VS1",
    carat: 1.05,
    price: 1390,
    rating: 4.7,
    reviews: 63,
    popularity: 88,
    addedAt: "2025-07-29",
    images: [{ src: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=1200&q=60", alt: "Ruby" }],
    stock: 2,
  },
  {
    id: 4,
    name: "Cat’s Eye Chrysoberyl",
    category: "Chrysoberyl",
    color: "Honey",
    cut: "Cabochon",
    clarity: "VS",
    carat: 2.31,
    price: 760,
    rating: 4.5,
    reviews: 29,
    popularity: 81,
    addedAt: "2025-06-02",
    images: [{ src: "https://images.unsplash.com/photo-1615485737651-6b0bfa2ab1fb?w=1200&q=60", alt: "Cat's eye" }],
    stock: 5,
  },
];
