import React, { useRef, useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import "./SriLankanGemsSection.css";

/* ---- Media ---- */
import clip from "../../assets/SLgem.MP4";
import poster from "../../assets/gems.jpg";
import sriLankaFlag from "../../assets/sri-lanka-flag.svg";

/* ---- Gallery images ---- */
import imgPit1 from "../../assets/1.png";
import imgPit2 from "../../assets/2.png";
import imgRiver1 from "../../assets/3.png";
import imgRiver2 from "../../assets/4.png";
import imgRiver3 from "../../assets/5.png";

const galleryImages = [
  { src: imgPit1, alt: "Traditional pit mining in Sri Lanka", caption: "Pit Mining" },
  { src: imgPit2, alt: "Inside a timber-braced gem mining shaft", caption: "Timber Shafts" },
  { src: imgRiver1, alt: "Hand panning for gems in a river", caption: "River Panning" },
  { src: imgRiver2, alt: "Selected rough sapphire stones on a rattan tray", caption: "Sorting the Rough" },
  { src: imgRiver3, alt: "Villagers panning for gems near a thatched hut", caption: "A Village Craft" },
];

export default function SriLankanGemsSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const autoplayIntervalRef = useRef(null);
  const drag = useRef({ isDown: false, startX: 0, deltaX: 0 });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const AUTOPLAY_MS = 5000;
  const AUTOPLAY_FIRST_MS = 2200;

  const goTo = useCallback(
    (i) => setCurrentIndex(((i % galleryImages.length) + galleryImages.length) % galleryImages.length),
    []
  );
  const goToNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);
  const goToPrevious = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);

  const stopAutoplay = useCallback(() => {
    setIsPlaying(false);
    if (autoplayIntervalRef.current) {
      clearInterval(autoplayIntervalRef.current);
      autoplayIntervalRef.current = null;
    }
  }, []);

  const startAutoplay = useCallback(() => {
    if (reducedMotion) return;
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    setIsPlaying(true);
    autoplayIntervalRef.current = setInterval(() => {
      setCurrentIndex((p) => (p + 1) % galleryImages.length);
    }, AUTOPLAY_MS);
  }, [reducedMotion]);

  /* reduced motion */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  /* viewport visibility -> autoplay */
  useEffect(() => {
    const onVisibility = () => (document.hidden ? stopAutoplay() : startAutoplay());
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? startAutoplay() : stopAutoplay()),
      { threshold: 0.25 }
    );
    if (sectionRef.current) io.observe(sectionRef.current);

    const early = setTimeout(() => !reducedMotion && goToNext(), AUTOPLAY_FIRST_MS);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      clearTimeout(early);
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [goToNext, startAutoplay, stopAutoplay, reducedMotion]);

  /* play/pause hero video only when visible */
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultPlaybackRate = 0.9;
    v.playbackRate = 0.9;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.12 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  /* simple reveal (disabled on tiny screens via CSS for safety) */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1, rootMargin: "-50px" }
    );
    document.querySelectorAll(".animate-on-scroll").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* no image drag ghost */
  useEffect(() => {
    trackRef.current?.querySelectorAll("img")?.forEach((img) => img.setAttribute("draggable", "false"));
  }, []);

  /* touch/drag */
  const onPointerDown = (e) => {
    if (isPlaying) stopAutoplay();
    drag.current.isDown = true;
    drag.current.startX = e.clientX ?? 0;
    drag.current.deltaX = 0;
    if (typeof e.pointerId === "number" && viewportRef.current?.setPointerCapture) {
      try { viewportRef.current.setPointerCapture(e.pointerId); } catch {}
    }
    viewportRef.current?.classList.add("is-dragging");
  };
  const onPointerMove = (e) => {
    if (!drag.current.isDown) return;
    e.preventDefault();
    const x = e.clientX ?? 0;
    drag.current.deltaX = x - drag.current.startX;
    const w = viewportRef.current?.offsetWidth || 1;
    const pct = -currentIndex * 100 + (drag.current.deltaX / w) * 100;
    if (trackRef.current) {
      trackRef.current.style.transition = "none";
      trackRef.current.style.transform = `translateX(${pct}%)`;
    }
  };
  const onPointerEnd = () => {
    if (!drag.current.isDown) return;
    drag.current.isDown = false;
    viewportRef.current?.classList.remove("is-dragging");
    if (trackRef.current) { void trackRef.current.offsetWidth; trackRef.current.style.transition = ""; }

    const w = viewportRef.current?.offsetWidth || 1;
    const dx = drag.current.deltaX;
    const threshold = w * 0.15;
    if (dx > threshold) goToPrevious();
    else if (dx < -threshold) goToNext();
    else if (trackRef.current) trackRef.current.style.transform = `translateX(-${currentIndex * 100}%)`;

    setTimeout(() => startAutoplay(), 300);
  };

  return (
    <section ref={sectionRef} className="slgems">
      {/* HERO */}
      <article className="slgems__hero">
        <div className="slgems__media" aria-hidden="true">
          <video
            ref={videoRef}
            src={clip}
            poster={poster}
            muted
            playsInline
            loop
            preload="metadata"
            className="slgems__video"
          />
          <div className="slgems__scrim" />
        </div>

        <img src={sriLankaFlag} alt="Sri Lankan flag" className="slgems__flag-on-video" />

        <div className="hero-center">
          <h1 className="hero-brand">Varnick Gems</h1>
          <p className="hero-subtext">
            Real Ceylon sapphires • Ethical mining • Hand-cut • Ships to UAE, Italy &amp; Europe
          </p>
          <div className="hero-actions">
            <Link className="btn btn--solid" to="#collection">Inquire Now</Link>
          </div>
          <ul className="trust-chips" aria-label="Highlights">
            <li>Authentic Ceylon</li>
            <li>Ethically Sourced</li>
            <li>Secure Shipping</li>
          </ul>
        </div>

        <button
          className="scroll-down-indicator"
          onClick={() => document.querySelector("#collection")?.scrollIntoView({ behavior:"smooth" })}
          aria-label="Scroll to content"
        >
          <svg className="gem-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0L85.355 25V75L50 100L14.645 75V25L50 0Z" fill="white" fillOpacity="0.8"/>
            <path d="M50 0L85.355 25V75L50 100L14.645 75V25L50 0Z" stroke="white" strokeWidth="4"/>
            <path d="M50 0L50 100M14.645 25L85.355 75M85.355 25L14.645 75" stroke="white" strokeWidth="2"/>
          </svg>
        </button>
      </article>

      {/* CONTENT + CAROUSEL */}
      <article id="collection" className="slgems__content">
        <div className="slgems__text-content animate-on-scroll">
          <h3>Why Sri Lankan Gems Are Special</h3>
          <p>
            Sri Lanka, once called <em>Ratna-Dweepa</em>—“Island of Gems”—has supplied the world with
            sapphires, rubies, spinels, and garnets for centuries. These stones are prized for their
            <strong> rich color</strong>, <strong> fine clarity</strong>, and trusted workmanship.
          </p>
          <p>
            Our slow, hands-on methods keep knowledge alive through generations. From the first wash
            to final polishing, every step respects the stone—so you receive a gem with true Sri
            Lankan character.
          </p>
          <div className="slgems__cta-inline">
            <Link className="btn btn--ghost" to="/sri-lankan-gems">Learn More</Link>
          </div>
        </div>

        <div className="slgems__carousel animate-on-scroll" aria-label="Sri Lankan gem mining gallery">
          <div
            ref={viewportRef}
            className="carousel__viewport frame--gem"
            role="region"
            aria-roledescription="carousel"
            tabIndex={0}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
          >
            <div
              ref={trackRef}
              className="carousel__track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {galleryImages.map((image, index) => (
                <div
                  className={`carousel__slide ${index === currentIndex ? "is-active" : ""}`}
                  key={index}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${galleryImages.length}`}
                >
                  <figure className="card tilt">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      width="800"
                      height="600"
                    />
                    <figcaption aria-live="polite">{image.caption}</figcaption>
                  </figure>
                </div>
              ))}
            </div>

            <div className="carousel__progress" aria-hidden="true">
              <span key={currentIndex} />
            </div>

            <div className="carousel__controls">
              <button
                onClick={() => { goToPrevious(); startAutoplay(); }}
                className="carousel__button carousel__button--prev"
                aria-label="Previous image"
              >‹</button>

              <button
                onClick={() => { goToNext(); startAutoplay(); }}
                className="carousel__button carousel__button--next"
                aria-label="Next image"
              >›</button>

              <button
                className="carousel__playpause"
                onClick={() => (isPlaying ? stopAutoplay() : startAutoplay())}
                aria-label={isPlaying ? "Pause autoplay" : "Play autoplay"}
              >
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>
          </div>

          <div className="carousel__dots" role="tablist" aria-label="Select image">
            {galleryImages.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={currentIndex === i}
                onClick={() => { goTo(i); startAutoplay(); }}
                className={`dot ${currentIndex === i ? "dot--active" : ""}`}
              />
            ))}
          </div>

          <div className="carousel__thumbs" aria-hidden="false">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                className={`thumb ${currentIndex === i ? "thumb--active" : ""}`}
                onClick={() => { goTo(i); startAutoplay(); }}
                title={img.caption}
              >
                <img src={img.src} alt="" />
              </button>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}
