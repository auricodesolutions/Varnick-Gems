import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import "./GemShowcaseMini.css";

/* Your transparent PNGs */
import img1 from "../../assets/gems/gem1.png";
import img2 from "../../assets/gems/gem2.png";
import img3 from "../../assets/gems/gem3.png";

const DEFAULT_GEMS = [
  { id: "blue-sapphire", title: "Blue Sapphire",  subtitle: "Ceylon • Natural",  specs: "3.12 ct · Oval",    img: img1, href: "/gems/blue-sapphire" },
  { id: "padparadscha",  title: "Padparadscha",   subtitle: "Ceylon • Unheated", specs: "2.08 ct · Cushion", img: img2, href: "/gems/padparadscha" },
  { id: "teal-sapphire", title: "Teal Sapphire",  subtitle: "Ceylon • Unheated", specs: "4.01 ct · Emerald", img: img3, href: "/gems/teal-sapphire" },
];

export default function GemShowcaseMini({
  items = DEFAULT_GEMS,
  interval = 5200,
  autoplay = true,
  height = 260,      // compact desktop height
  marginY = 32,      // << NEW: margin top/bottom (px)
}) {
  const [index, setIndex] = useState(0);
  const count = items.length;
  const hovering = useRef(false);
  const timer = useRef(null);
  const touchX = useRef(null);

  const go = useCallback((dir = 1) => setIndex(i => (i + dir + count) % count), [count]);
  const goTo = useCallback(i => setIndex(((i % count) + count) % count), [count]);

  /* Autoplay */
  useEffect(() => {
    if (!autoplay || count <= 1) return;
    clearInterval(timer.current);
    timer.current = setInterval(() => { if (!hovering.current) go(1); }, interval);
    return () => clearInterval(timer.current);
  }, [go, count, autoplay, interval]);

  /* Keyboard */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  /* Visible slides */
  const triplet = useMemo(() => {
    const prev = (index - 1 + count) % count;
    const next = (index + 1) % count;
    return [{ i: prev, role: "prev" }, { i: index, role: "active" }, { i: next, role: "next" }];
  }, [index, count]);

  /* Subtle tilt + parallax */
  const tilt = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
    card.style.setProperty("--tx", `${(x - 0.5) * 8}px`);
    card.style.setProperty("--ty", `${(0.5 - y) * 6}px`);
  };
  const untilt = (e) => {
    const c = e.currentTarget;
    c.style.setProperty("--rx", `0deg`);
    c.style.setProperty("--ry", `0deg`);
    c.style.setProperty("--tx", `0px`);
    c.style.setProperty("--ty", `0px`);
  };

  /* Simple swipe for mobile */
  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <section
      className="gemmini gemmini--compact gemmini--clean"
      style={{ "--h": `${height}px`, "--my": `${marginY}px` }}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      aria-label="Best selling Ceylon gems"
    >
      <header className="gm-head">
        <p className="eyebrow">Varnick Gems</p>
        <h2 className="title">Ceylon Gems</h2>
      </header>

      <div className="gm-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {triplet.map(({ i, role }) => {
          const g = items[i];
          return (
            <article
              key={g.id}
              className={`gm-card ${role}`}
              onMouseMove={tilt}
              onMouseLeave={untilt}
              aria-roledescription="slide"
              aria-label={`${g.title}, ${i + 1} of ${count}`}
            >
              <div className="gem3d">
                <img src={g.img} alt={`${g.title} – ${g.subtitle}`} />
                <span className="floor" />
                <span className="caustic" />
              </div>

              <div className="meta">
                <h3 className="name">{g.title}</h3>
                <p className="sub">{g.subtitle}</p>
                <p className="specs">{g.specs}</p>
                <Link className="btn" to={g.href}>View details</Link>
              </div>
            </article>
          );
        })}

        <button className="nav prev" aria-label="Previous" onClick={() => go(-1)}>‹</button>
        <button className="nav next" aria-label="Next" onClick={() => go(1)}>›</button>
      </div>

      <div className="gm-dots" role="tablist" aria-label="Choose gem">
        {items.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "is-active" : ""}`}
            role="tab"
            aria-selected={i === index}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
