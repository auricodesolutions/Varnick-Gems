import React, { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import "./SriLankanGemsSection.css";

/* ---- Gallery images (replace with your real files) ---- */
import imgPit1 from "../../assets/1.png";
import imgPit2 from "../../assets/2.png";
import imgRiver1 from "../../assets/img (4).png";
import imgRiver2 from "../../assets/4.png";
import imgRiver3 from "../../assets/5.png";

/* Data */
const GALLERY = [
  { src: imgPit1, alt: "Traditional pit mining in Sri Lanka", caption: "Pit Mining" },
  { src: imgPit2, alt: "Inside a timber-braced gem shaft", caption: "Timber Shafts" },
  { src: imgRiver1, alt: "Hand panning for gems in a river", caption: "River Panning" },
  { src: imgRiver2, alt: "Selected rough sapphire stones", caption: "Sorting the Rough" },
  { src: imgRiver3, alt: "Villagers panning near a thatched hut", caption: "A Village Craft" },
];

export default function SriLankanGemsSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const timerRef = useRef(null);
  const drag = useRef({ down: false, startX: 0, dx: 0 });

  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  const DURATION = 5200;

  const clamp = (i) => ((i % GALLERY.length) + GALLERY.length) % GALLERY.length;
  const goTo = useCallback((i) => setIdx(clamp(i)), []);
  const next = useCallback(() => goTo(idx + 1), [idx, goTo]);
  const prev = useCallback(() => goTo(idx - 1), [idx, goTo]);

  // Reduced motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(!!mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // Autoplay
  const stop = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);
  const start = useCallback(() => {
    if (reduced) return;
    setPlaying(true);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIdx((p) => (p + 1) % GALLERY.length);
    }, DURATION);
  }, [reduced]);

  // Visibility / intersection pause
  useEffect(() => {
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? start() : stop()),
      { threshold: 0.25 }
    );
    if (sectionRef.current) io.observe(sectionRef.current);

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [start, stop]);

  // Snap transform when idx changes or resize
  useEffect(() => {
    const snap = () => {
      if (!trackRef.current) return;
      trackRef.current.style.transition = "none";
      trackRef.current.style.transform = `translate3d(-${idx * 100}%,0,0)`;
      // force reflow
      void trackRef.current.offsetWidth;
      trackRef.current.style.transition = "";
    };
    const ro = new ResizeObserver(snap);
    if (viewportRef.current) ro.observe(viewportRef.current);
    window.addEventListener("orientationchange", snap);
    window.addEventListener("load", snap);
    snap();
    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", snap);
      window.removeEventListener("load", snap);
    };
  }, [idx]);

  // Drag / swipe
  const onPointerDown = (e) => {
    stop();
    drag.current.down = true;
    drag.current.startX = e.clientX ?? 0;
    drag.current.dx = 0;
    viewportRef.current?.classList.add("sgx-vc--drag");
    viewportRef.current?.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current.down) return;
    const w = viewportRef.current?.offsetWidth || 1;
    drag.current.dx = (e.clientX ?? 0) - drag.current.startX;
    const pct = -idx * 100 + (drag.current.dx / w) * 100;
    if (trackRef.current) {
      trackRef.current.style.transition = "none";
      trackRef.current.style.transform = `translate3d(${pct}%,0,0)`;
    }
    e.preventDefault();
  };
  const onPointerEnd = () => {
    if (!drag.current.down) return;
    drag.current.down = false;
    viewportRef.current?.classList.remove("sgx-vc--drag");
    if (trackRef.current) { void trackRef.current.offsetWidth; trackRef.current.style.transition = ""; }
    const w = viewportRef.current?.offsetWidth || 1;
    const threshold = w * 0.16;
    if (drag.current.dx > threshold) prev();
    else if (drag.current.dx < -threshold) next();
    else if (trackRef.current) trackRef.current.style.transform = `translate3d(-${idx * 100}%,0,0)`;
    setTimeout(() => start(), 260);
  };

  // Keyboard
  const onKey = (e) => {
    if (e.key === "ArrowLeft") { prev(); start(); }
    if (e.key === "ArrowRight") { next(); start(); }
    if (e.key === " " || e.key === "Spacebar") { e.preventDefault(); playing ? stop() : start(); }
  };

  return (
    <section ref={sectionRef} className="sgx" aria-label="Sri Lankan gems">
      <div className="sgx__wrap">
        {/* MEDIA */}
        <div className="sgx__view">
          <div
            ref={viewportRef}
            className="sgx-vc"
            role="region"
            aria-roledescription="carousel"
            aria-label="Mining & gem craft gallery"
            tabIndex={0}
            onKeyDown={onKey}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            {/* Top progress line */}
            <div className="sgx-vc__progress" aria-hidden="true">
              {playing && !reduced ? <span key={idx} /> : null}
            </div>

            <div
              ref={trackRef}
              className="sgx-vc__track"
              style={{ transform: `translate3d(-${idx * 100}%,0,0)` }}
            >
              {GALLERY.map((g, i) => (
                <figure
                  key={i}
                  className={`sgx-vc__slide ${i === idx ? "is-active" : ""}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${GALLERY.length}`}
                >
                  {/* Ken Burns on active */}
                  <img className="sgx-vc__img" src={g.src} alt={g.alt} loading="lazy" decoding="async" />
                  <figcaption className="sgx-vc__cap">
                    <span>{g.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Nav */}
            <button
              className="sgx-vc__nav sgx-vc__nav--prev"
              aria-label="Previous image"
              onClick={() => { prev(); start(); }}
            >
              ‹
            </button>
            <button
              className="sgx-vc__nav sgx-vc__nav--next"
              aria-label="Next image"
              onClick={() => { next(); start(); }}
            >
              ›
            </button>

            {/* Play/Pause */}
            <button
              className="sgx-vc__play"
              onClick={() => (playing ? stop() : start())}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            >
              {playing ? "Pause" : "Play"}
            </button>
          </div>

          {/* Thumbs (desktop: right rail, mobile: bottom bar) */}
          <div className="sgx__thumbs" role="tablist" aria-label="Select image">
            {GALLERY.map((g, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={idx === i}
                className={`sgx__thumb ${idx === i ? "is-active" : ""}`}
                onClick={() => { goTo(i); start(); }}
                title={g.caption}
              >
                <img src={g.src} alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* COPY */}
        <div className="sgx__copy">
          <header className="sgx__copy-head">
            <h2 className="sgx__title">
              Sri Lankan Gems
              <br />
              <span>Color • Clarity • Character</span>
            </h2>
            <p className="sgx__lead">
              From Ratnapura’s pits to the polishing wheel—small-scale, ethical methods bring out the island’s
              natural brilliance in sapphire, spinel, and garnet.
            </p>
          </header>

          <ul className="sgx__badges" aria-label="Key facts">
            <li><strong>Natural</strong> & responsibly sourced</li>
            <li><strong>Color-first</strong> selection</li>
            <li><strong>Heritage</strong> craftsmanship</li>
          </ul>

          <p className="sgx__body">
            We respect the rough at every step: careful sorting, minimal heat, and honest weights. Choose stones
            you can trust—for collections, bespoke jewelry, or investment.
          </p>

          <div className="sgx__actions">
            <Link className="sgx-btn sgx-btn--ghost" to="/sri-lankan-gems">Learn More</Link>
          </div>

          <div className="sgx__chips">
            <span className="sgx__chip">Blue Sapphire</span>
            <span className="sgx__chip">Padparadscha</span>
            <span className="sgx__chip">Spinel</span>
            <span className="sgx__chip">Garnet</span>
          </div>
        </div>
      </div>
    </section>
  );
}
