import React, { useEffect, useRef } from "react";
import "./GemVariants.css";

/* Use your real clips + posters; placeholders below */
import clip1 from "../../assets/360Gem/gem1.mp4";
import clip2 from "../../assets/360Gem/gem2.MP4";
import clip3 from "../../assets/360Gem/gem3.MP4";

const ITEMS = [
  { id: "blue",   title: "Blue Sapphires",   video: clip1, poster: "/assets/variants/blue.jpg",    href: "/gems/blue-sapphires" },
  { id: "ruby",   title: "Ruby",             video: clip3, poster: "/assets/variants/ruby.jpg",    href: "/gems/ruby" },
  { id: "pad",    title: "Padparadscha",     video: clip2, poster: "/assets/variants/pad.jpg",     href: "/gems/padparadscha" },
  { id: "teal",   title: "Teal Sapphires",   video: clip3, poster: "/assets/variants/teal.jpg",    href: "/gems/teal-sapphires" },
  { id: "yellow", title: "Yellow Sapphires", video: clip1, poster: "/assets/variants/yellow.jpg",  href: "/gems/yellow-sapphires" },
  { id: "star",   title: "Star Sapphires",   video: clip3, poster: "/assets/variants/star.jpg",    href: "/gems/star-sapphires" },
  { id: "parti",  title: "Parti Sapphires",  video: clip2, poster: "/assets/variants/parti.jpg",   href: "/gems/parti-sapphires" },
  { id: "emerald",title: "Emerald",          video: clip1, poster: "/assets/variants/emerald.jpg", href: "/gems/emerald" },
  { id: "alex",   title: "Alexandrite",      video: clip2, poster: "/assets/variants/alex.jpg",    href: "/gems/alexandrite" },
  { id: "pink",   title: "Pink Sapphires",   video: clip3, poster: "/assets/variants/pink.jpg",    href: "/gems/pink-sapphires" },
];

const RATE = 0.85;

export default function GemVariants({ title = "Our Gemstones", items = ITEMS }) {
  const vrefs = useRef([]);
  const cards = useRef([]);
  const reduceMotion = useRef(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false);
  const coarse = useRef(window.matchMedia?.("(pointer: coarse)")?.matches ?? false);

  useEffect(() => {
    // Set playback rate
    vrefs.current.forEach((v) => {
      if (!v) return;
      v.defaultPlaybackRate = RATE;
      v.playbackRate = RATE;
    });

    // Play/pause when in view + reveal
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const video = e.target.querySelector("video");
          if (!video) return;
          if (e.isIntersecting) {
            e.target.classList.add("inview");
            video.play().catch(() => {});
          } else {
            video.pause();
            e.target.classList.remove("inview");
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.25 }
    );
    cards.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);

  // Lightweight tilt (desktop only)
  const onMove = (e) => {
    if (reduceMotion.current || coarse.current) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
  };
  const onLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  };

  return (
    <section className="variants">
      <div className="variants__head">
        <h2>{title}</h2>
      </div>

      <div className="variants__grid" aria-live="polite">
        {items.map((it, idx) => (
          <article
            className="vcard"
            key={it.id}
            ref={(el) => (cards.current[idx] = el)}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <a className="vcard__media" href={it.href} aria-label={it.title}>
              <video
                ref={(el) => (vrefs.current[idx] = el)}
                src={it.video}
                poster={it.poster}
                preload="metadata"
                muted
                playsInline
                loop
                disablePictureInPicture
                aria-hidden="true"
              />
              <span className="scrim" />
              <span className="shine" aria-hidden="true" />
              <span className="badge">360°</span>
              <span className="vcard__title">{it.title}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
