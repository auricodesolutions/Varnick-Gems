import React, { useEffect, useState, useRef } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);            // mobile drawer
  const [aboutOpen, setAboutOpen] = useState(false);  // desktop dropdown
  const [aboutMOpen, setAboutMOpen] = useState(false);// mobile collapsible
  const dropRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => (document.documentElement.style.overflow = "");
  }, [open]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setAboutOpen(false);
    };
    document.addEventListener("pointerdown", onDocClick);
    return () => document.removeEventListener("pointerdown", onDocClick);
  }, []);

  const closeAll = () => {
    setOpen(false);
    setAboutOpen(false);
    setAboutMOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav__inner">
        {/* Brand with diamond mark */}
        <a href="#home" className="brand" onClick={closeAll} aria-label="Varnick Gems — Home">
          <svg className="brand__gem" viewBox="0 0 64 40" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <polygon points="8,14 20,2 44,2 56,14 32,38" />
              <polyline points="20,2 32,14 44,2" />
              <polyline points="8,14 32,14 56,14" />
            </g>
          </svg>
          <span className="brand__text">
            Varnick <span className="brand__accent">Gems</span>
          </span>
          <span className="brand__sparkle" aria-hidden="true" />
        </a>

        {/* Desktop nav */}
        <nav className="nav__desk" aria-label="Primary">
          <a href="#home" className="nav__link">Home</a>
          <a href="#collection" className="nav__link">Collection</a>

          <a href="#about" className="nav__link">About Us</a>

          <a href="#contact" className="nav__link">Contact</a>
          <a href="#exhibitions" className="nav__link">Exhibitions</a>
        </nav>

        {/* CTA */}
        <a href="#collection" className="btn btn--nav">Shop Now</a>

        {/* Burger */}
        <button
          className={`burger ${open ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobileMenu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobileMenu"
        className={`nav__drawer ${open ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="drawer__nav">
          <a href="#home" onClick={closeAll} className="drawer__link">Home</a>
          <a href="#collection" onClick={closeAll} className="drawer__link">Collection</a>

          <button
            className={`drawer__link drawer__btn ${aboutMOpen ? "open" : ""}`}
            onClick={() => setAboutMOpen(v => !v)}
            aria-expanded={aboutMOpen}
          >
            About
            <svg className={`chev ${aboutMOpen ? "open" : ""}`} width="16" height="16" viewBox="0 0 20 20">
              <path d="M5 7l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div className={`m-sub ${aboutMOpen ? "open" : ""}`}>
            <a href="#about-us" onClick={closeAll} className="drawer__sublink">About Us</a>
            <a href="#our-story" onClick={closeAll} className="drawer__sublink">Our Story</a>
            <a href="#our-process" onClick={closeAll} className="drawer__sublink">Our Process</a>
            <a href="#ethics" onClick={closeAll} className="drawer__sublink">Ethical Values</a>
          </div>

          <a href="#contact" onClick={closeAll} className="drawer__link">Contact</a>
          <a href="#exhibitions" onClick={closeAll} className="drawer__link">Exhibitions</a>
        </nav>

        <a href="#collection" onClick={closeAll} className="btn btn--drawer">Shop Now</a>
      </div>

      <div className={`backdrop ${open ? "show" : ""}`} onClick={closeAll} />
    </header>
  );
}
