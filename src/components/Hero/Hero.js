import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";

// Make sure the filename & case match your actual file
import heroMp4 from "../../assets/hero1.mp4";
import ReactCountryFlag from "react-country-flag";

/* --- EU fallback SVG --- */
function EUFlagSVG({ className, title = "European Union" }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      role="img"
      aria-label={title}
    >
      <rect width="60" height="40" rx="6" fill="#003399" />
      <g fill="#ffcc00" transform="translate(30,20)">
        <circle r="1.6" cx="13" cy="0" />
        <circle r="1.6" cx="11.26" cy="6.5" />
        <circle r="1.6" cx="6.5" cy="11.26" />
        <circle r="1.6" cx="0" cy="13" />
        <circle r="1.6" cx="-6.5" cy="11.26" />
        <circle r="1.6" cx="-11.26" cy="6.5" />
        <circle r="1.6" cx="-13" cy="0" />
        <circle r="1.6" cx="-11.26" cy="-6.5" />
        <circle r="1.6" cx="-6.5" cy="-11.26" />
        <circle r="1.6" cx="0" cy="-13" />
        <circle r="1.6" cx="6.5" cy="-11.26" />
        <circle r="1.6" cx="11.26" cy="-6.5" />
      </g>
    </svg>
  );
}

/* Flag renderer:
   - Wraps the actual SVG in a .flag-svg container.
   - The inner SVG gets class .flag-svg__inner which we scale/center in CSS to “cover”. */
function Flag({ code, title }) {
  return (
    <div className="flag-svg" aria-label={title}>
      {code === "EU" ? (
        <EUFlagSVG className="flag-svg__inner" title={title} />
      ) : (
        <ReactCountryFlag
          countryCode={code}
          svg
          title={title}
          className="flag-svg__inner"
          style={{ display: "block" }} // keeps it predictable
        />
      )}
    </div>
  );
}

export default function Hero({ speed = 0.8, startMuted = true }) {
  const vidRef = useRef(null);
  const [muted, setMuted] = useState(startMuted);
  const [rate, setRate] = useState(speed);

  useEffect(() => {
    const v = vidRef.current;
    if (v) v.muted = muted;
  }, [muted]);

  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    v.playbackRate = rate;

    const tryPlay = () => v.play().catch(() => {});
    v.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", tryPlay);
    return () => {
      v.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
    };
  }, [rate]);

  const cycleRate = () => {
    const steps = [0.6, 0.8, 1.0, 1.25];
    const next = steps[(steps.indexOf(rate) + 1) % steps.length];
    setRate(next);
  };

  return (
    <section className="media-hero" id="home">
      {/* Background video */}
      <div className="mh-media" aria-hidden="true">
        <video
          ref={vidRef}
          className="mh-video"
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1556228720-c309b2314353?q=80&w=1600&auto=format&fit=crop"
        >
          <source src={heroMp4} type="video/mp4" />
        </video>
        <div className="mh-vignette" />
      </div>

      {/* Overlay content */}
      <div className="mh-overlay">
        <p className="mh-eyebrow">Sri Lankan Heritage • Honest Pricing</p>
        <h2 className="mh-title">Ceylon Sapphire Collection</h2>
        <p className="mh-sub">
          Hand-picked in 🇱🇰 Sri Lanka, serving collectors across the UAE, Italy & Europe.
        </p>
        <a href="#collection" className="mh-btn">Explore Collection</a>
      </div>

      {/* Controls */}
      <div className="mh-controls" aria-label="Video controls">
        <button
          className="vh-ctl"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? "🔇" : "🔊"}
          <span className="vh-ctl__label">{muted ? "Muted" : "Sound on"}</span>
        </button>
        <button className="vh-ctl" onClick={cycleRate} aria-label="Change playback speed">
          ⏵︎ <span className="vh-ctl__label">{rate.toFixed(2)}×</span>
        </button>
      </div>

      {/* 3D flags */}
      <div className="flag-stack" aria-label="Regions we serve">
        <div className="flag-card" style={{ "--accent": "#ffcc00" }} title="Sri Lanka (HQ)">
          <Flag code="LK" title="Sri Lanka (HQ)" />
        </div>
        <div className="flag-card" style={{ "--accent": "#0aa16a" }} title="United Arab Emirates">
          <Flag code="AE" title="United Arab Emirates" />
        </div>
        <div className="flag-card" style={{ "--accent": "#d0312d" }} title="Italy">
          <Flag code="IT" title="Italy" />
        </div>
        <div className="flag-card" style={{ "--accent": "#1a5fb4" }} title="European Union">
          <Flag code="EU" title="European Union" />
        </div>

        <div className="flag-note">
          <strong>🇱🇰 Sri Lanka HQ</strong>
          <span> • Serving UAE, Italy & Europe</span>
        </div>
      </div>
    </section>
  );
}
