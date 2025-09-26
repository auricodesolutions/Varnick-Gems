import React, { useEffect, useRef } from "react";
import "./GemVariants.css";

/* Use your real clips + posters; placeholders below */
import clip from "../../assets/gem1.mp4";

const ITEMS = [
  { id: "blue",   title: "Blue Sapphires",  video: clip, poster: "/assets/variants/blue.jpg",    href: "/gems/blue-sapphires" },
  { id: "ruby",   title: "Ruby",            video: clip, poster: "/assets/variants/ruby.jpg",    href: "/gems/ruby" },
  { id: "pad",    title: "Padparadscha",    video: clip, poster: "/assets/variants/pad.jpg",     href: "/gems/padparadscha" },
  { id: "teal",   title: "Teal Sapphires",  video: clip, poster: "/assets/variants/teal.jpg",    href: "/gems/teal-sapphires" },
  { id: "yellow", title: "Yellow Sapphires",video: clip, poster: "/assets/variants/yellow.jpg",  href: "/gems/yellow-sapphires" },
  { id: "star",   title: "Star Sapphires",  video: clip, poster: "/assets/variants/star.jpg",    href: "/gems/star-sapphires" },
  { id: "parti",  title: "Parti Sapphires", video: clip, poster: "/assets/variants/parti.jpg",   href: "/gems/parti-sapphires" },
  { id: "emerald",title: "Emerald",         video: clip, poster: "/assets/variants/emerald.jpg", href: "/gems/emerald" },
];

const VIDEO_RATE = 0.8;
const applyRate = (v) => {
  if (!v) return;
  v.defaultPlaybackRate = VIDEO_RATE;
  v.playbackRate = VIDEO_RATE;
};

export default function GemVariants({ title = "Our Gemstones", items = ITEMS }) {
  const refs = useRef([]);

  useEffect(() => {
    refs.current.forEach((v) => applyRate(v));
  }, []);

  return (
    <section className="variants">
      <div className="variants__head">
        <h2>{title}</h2>
      </div>

      {/* Shows ALL items; no slicing */}
      <div className="variants__grid" aria-live="polite">
        {items.map((it, idx) => (
          <article className="vcard" key={it.id}>
            <a className="vcard__media" href={it.href}>
              <video
                ref={(el) => (refs.current[idx] = el)}
                src={it.video}
                poster={it.poster}
                preload="metadata"
                muted
                playsInline
                autoPlay
                loop
                disablePictureInPicture
                aria-hidden="true"
              />
              <span className="scrim" />
              <span className="vcard__title">{it.title}</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
