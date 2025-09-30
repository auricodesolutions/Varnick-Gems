import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

/* ---- Thumbnails for gem icons ---- */
import catBlue from "../../assets/gems/gem1.png";
import catPink from "../../assets/gems/gem6.png";
import catYellow from "../../assets/gems/gem7.png";
import catPad from "../../assets/gems/gem2.png";
import catRuby from "../../assets/gems/gem3.png";
import catEmerald from "../../assets/gems/gem5.png";
import catSpinel from "../../assets/gems/gem3.png";
import catAqua from "../../assets/gems/gem4.png";

const GEM_CATS = [
  { name: "Blue Sapphire", slug: "blue-sapphire", img: catBlue },
  { name: "Pink Sapphire", slug: "pink-sapphire", img: catPink },
  { name: "Yellow Sapphire", slug: "yellow-sapphire", img: catYellow },
  { name: "Padparadscha", slug: "padparadscha", img: catPad },
  { name: "Ruby", slug: "ruby", img: catRuby },
  { name: "Emerald", slug: "emerald", img: catEmerald },
  { name: "Spinel", slug: "spinel", img: catSpinel },
  { name: "Aquamarine", slug: "aquamarine", img: catAqua },
];

const EDU_LINKS = [
  { label: "Sri Lankan Gem Industry", slug: "/sri-lankan-gems" },
  { label: "Main Species of Gemstones Found in Sri Lanka", slug: "/sri-lankan-gems-species" },
  { label: "How to Buy Best Quality Gemstones", slug: "/buying-guide" },
  { label: "Gemstone Treatments", slug: "/gems-treatments" },
];

export default function Navbar({ promoText = "Free Shipping & 30 Day Returns" }) {
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);

  // desktop overlays
  const [megaOpen, setMegaOpen] = useState(false);
  const [eduOpen, setEduOpen] = useState(false);

  // mobile drawer
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState("root"); // root | gems | edu

  const [searchOpen, setSearchOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(
    typeof window !== "undefined" ? window.location.hash || "#home" : "#home"
  );

  const catsWrapRef = useRef(null);
  const eduWrapRef = useRef(null);

  const isDesktop = () => typeof window !== "undefined" && window.innerWidth >= 1024;

  /* scroll + resize */
  useEffect(() => {
    let lastY = typeof window !== "undefined" ? window.scrollY : 0;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 2);
      setCompact(y > 88 || (y > 12 && y > lastY));
      if (isDesktop() && y > lastY) {
        setMegaOpen(false);
        setEduOpen(false);
      }
      lastY = y;
    };
    const onResize = () => {
      if (!isDesktop()) {
        setMegaOpen(false);
        setEduOpen(false);
      } else {
        setOpen(false);
        setPanel("root");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const onHash = () => setActiveHash(window.location.hash || "#home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  /* esc + outside + lock body when drawer open */
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (open && panel !== "root") setPanel("root");
        else closeAll();
      }
    };
    const outside = (e) => {
      if (catsWrapRef.current && !catsWrapRef.current.contains(e.target)) setMegaOpen(false);
      if (eduWrapRef.current && !eduWrapRef.current.contains(e.target)) setEduOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", outside);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open, panel]);

  const setActive = (hash) => () => setActiveHash(hash);
  const goTo = (slug) => (e) => {
    e.preventDefault();
    const h = `#${slug}`;
    setActiveHash(h);
    window.location.hash = h;
    closeAll();
  };
  const closeAll = () => {
    setOpen(false);
    setPanel("root");
    setMegaOpen(false);
    setEduOpen(false);
  };

  /* desktop handlers */
  const openGemIfDesktop = () => {
    if (isDesktop()) setMegaOpen(true);
    setEduOpen(false);
  };
  const onGemClick = (e) => {
    if (isDesktop()) {
      e.preventDefault();
      setMegaOpen((v) => !v);
      setEduOpen(false);
    } else {
      setOpen(true);
      setPanel("gems");
    }
  };
  const openEduIfDesktop = () => {
    if (isDesktop()) setEduOpen(true);
    setMegaOpen(false);
  };
  const onEduClick = (e) => {
    if (isDesktop()) {
      e.preventDefault();
      setEduOpen((v) => !v);
      setMegaOpen(false);
    } else {
      setOpen(true);
      setPanel("edu");
    }
  };

  const drawerTitle = panel === "gems" ? "Gemstones" : panel === "edu" ? "Education" : "Menu";

  return (
    <header className={`be be--light ${scrolled ? "scrolled" : ""} ${compact ? "compact" : ""}`}>
      <a href="#main" className="skip">Skip to content</a>

      {/* Promo */}
      <div className="be__promo" role="note">{promoText}</div>

      {/* Masthead */}
      <div className="be__mast">
        <div className="be__container mast__row">
          <div className="mast__left">
            <a className="ut-link" href="tel:#">
              <IconPhone aria-hidden="true" /> <span>Hotline</span>
            </a>
            <a className="ut-link" href="#virtual" onClick={setActive("#virtual")}>
              <IconAppointment aria-hidden="true" /> <span>Virtual Appointment</span>
            </a>
          </div>

          <a href="/" className="brand__center" aria-label="Varnick Gems — Home" onClick={setActive("#home")}>
            <span className="brand__word">VARNICK GEMS</span>
          </a>

          <div className="mast__right">
            <button
              className={`search-btn ${searchOpen ? "active" : ""}`}
              aria-label="Toggle search"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
            >
              <IconSearch />
            </button>
            <a className="icon-btn" href="#cart" aria-label="Cart"><IconBag /></a>
            <button
              className={`burger ${open ? "is-open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => { setOpen((v) => !v); setPanel("root"); }}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* Inline searchbar */}
        <div className={`searchbar ${searchOpen ? "open" : ""}`} role="search">
          <div className="be__container">
            <form className="searchbar__form" onSubmit={(e) => e.preventDefault()}>
              <IconSearch aria-hidden="true" />
              <input type="search" placeholder="Search gemstones, colors, certificates…" />
              <button type="submit" className="pill">Search</button>
            </form>
          </div>
        </div>
      </div>

      {/* Desktop categories */}
      <div className="cats-wrap" ref={catsWrapRef} onMouseLeave={() => isDesktop() && setMegaOpen(false)}>
        <nav className="be__cats" aria-label="Primary">
          <div className="be__container cats__row">
            <a
              href="#gemstones"
              onMouseEnter={openGemIfDesktop}
              onFocus={openGemIfDesktop}
              onClick={onGemClick}
              className={`catlink ${activeHash === "#gemstones" ? "is-active" : ""}`}
              aria-haspopup={isDesktop() ? "true" : undefined}
              aria-expanded={isDesktop() ? megaOpen : undefined}
            >
              GEMSTONES
            </a>

            <span ref={eduWrapRef} className="edu-anchor" onMouseEnter={openEduIfDesktop} onFocus={openEduIfDesktop}>
              <a
                href="#education"
                onClick={onEduClick}
                className={`catlink ${activeHash === "#education" ? "is-active" : ""}`}
                aria-haspopup={isDesktop() ? "true" : undefined}
                aria-expanded={isDesktop() ? eduOpen : undefined}
              >
                EDUCATION
              </a>

              {/* Desktop dropdown */}
              <div className={`dropdown ${eduOpen ? "open" : ""}`} role="menu" aria-label="Education">
                <div className="dropdown__head">
                  <h4>Education</h4>
                  <a href="#education-all" className="mega__cta" onClick={goTo("education-all")}></a>
                </div>
                <div className="dropdown__list">
                  {EDU_LINKS.map((it) => (
                    <a key={it.slug} className="dropdown__item" href={`${it.slug}`}>
                      {it.label}
                    </a>
                  ))}
                </div>
              </div>
            </span>

            {/* GEM STORE with attractive gem icon */}
            <NavLink
              to="/gems"
              className={({ isActive }) => `catlink catlink--store ${isActive ? "is-active" : ""}`}
              aria-label="Shop the Gem Store"
            >
              <GemIcon className="storelink__gem" />
              <span>GEM STORE</span>
            </NavLink>

            <a
              href="#about"
              onClick={setActive("#about")}
              className={`catlink ${activeHash === "#about" ? "is-active" : ""}`}
            >
              ABOUT US
            </a>
            <a
              href="#contact"
              onClick={setActive("#contact")}
              className={`catlink ${activeHash === "#contact" ? "is-active" : ""}`}
            >
              CONTACT US
            </a>
          </div>
        </nav>

        {/* Mega (desktop) */}
        <div className={`mega ${megaOpen ? "open" : ""}`} aria-hidden={!megaOpen}>
          <div className="be__container mega__grid mega__grid--2">
            <div className="mega__col">
              <div className="mega__titleRow">
                <h4 className="mega__title">Popular Categories</h4>
                <a href="gems-store" className="mega__cta" onClick={goTo("all-gems")}>Shop All →</a>
              </div>

              <div className="swatches">
                {GEM_CATS.map((cat) => (
                  <a
                    key={cat.slug}
                    href={`#${cat.slug}`}
                    className="swatch"
                    onClick={goTo(cat.slug)}
                    aria-label={cat.name}
                  >
                    <span className="swatch__dot swatch__dot--img" aria-hidden="true">
                      <img src={cat.img} alt="" loading="lazy" />
                    </span>
                    <span className="swatch__name">{cat.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mega__col list">
              <h4 className="mega__title">Shop by Color</h4>
              <a className="mega__link li--color" data-color="blue"         href="#color-blue"        onClick={goTo("color-blue")}>Blue</a>
              <a className="mega__link li--color" data-color="pink"         href="#color-pink"        onClick={goTo("color-pink")}>Pink</a>
              <a className="mega__link li--color" data-color="yellow"       href="#color-yellow"      onClick={goTo("color-yellow")}>Yellow</a>
              <a className="mega__link li--color" data-color="green"        href="#color-green"       onClick={goTo("color-green")}>Green</a>
              <a className="mega__link li--color" data-color="red"          href="#color-red"         onClick={goTo("color-red")}>Red</a>
              <a className="mega__link li--color" data-color="teal"         href="#color-teal"        onClick={goTo("color-teal")}>Teal</a>
              <a className="mega__link li--color" data-color="padparadscha" href="#padparadscha"      onClick={goTo("padparadscha")}>Padparadscha</a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div id="mobileMenu" className={`drawer ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div className="drawer__head">
          <button className={`drawer__back ${panel !== "root" ? "show" : ""}`} onClick={() => setPanel("root")} aria-label="Back">← Back</button>
          <span className="brand-mini">{drawerTitle}</span>
          <button className="close" onClick={closeAll} aria-label="Close menu">✕</button>
        </div>

        {/* Root */}
        <div className={`drawer__content ${panel === "root" ? "show" : ""}`}>
          <button className="drawer__row has-arrow" onClick={() => setPanel("gems")}><span>Gemstones</span><Chevron/></button>
          <button className="drawer__row has-arrow" onClick={() => setPanel("edu")}><span>Education</span><Chevron/></button>
          <NavLink to="/gems" className="drawer__row" onClick={closeAll}>
            <GemIcon className="storelink__gem" />
            <span>Gem Store</span>
          </NavLink>
          <a className="drawer__row" href="#about" onClick={goTo("about")}>About Us</a>
          <a className="drawer__row" href="#contact" onClick={goTo("contact")}>Contact Us</a>
          <div className="drawer__hr" />
          <a className="drawer__row" href="tel:#"><IconPhone /> Hotline</a>
          <a className="drawer__row" href="#virtual" onClick={goTo("virtual")}><IconAppointment /> Virtual Appointment</a>
        </div>

        {/* Gems */}
        <div className={`drawer__content ${panel === "gems" ? "show" : ""}`}>
          <div className="mgrid">
            {GEM_CATS.map((cat) => (
              <a key={cat.slug} href={`#${cat.slug}`} className="mgrid__item" onClick={goTo(cat.slug)}>
                <img src={cat.img} alt={`${cat.name} thumbnail`} loading="lazy" />
                <span>{cat.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className={`drawer__content ${panel === "edu" ? "show" : ""}`}>
          <div className="mdoc">
            {EDU_LINKS.map((it) => (
              <a key={it.slug} href={`#${it.slug}`} onClick={goTo(it.slug)} className="mdoc__item">
                {it.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className={`backdrop ${(open || megaOpen || eduOpen) ? "show" : ""}`} onClick={closeAll} />
    </header>
  );
}

/* ───────────────────────── Icons ───────────────────────── */

function IconPhone(props) {
  return (
    <svg {...props} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.9 10a16 16 0 0 0 6.9 6.9l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16.9z"/>
    </svg>
  );
}
function IconAppointment(props) {
  return (
    <svg {...props} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="3" y="4" width="18" height="18" rx="2"/>
      <path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
  );
}
function IconSearch(props) {
  return (
    <svg {...props} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="11" cy="11" r="8"/>
      <path d="M21 21l-4.3-4.3"/>
    </svg>
  );
}
function IconUser(props) {
  return (
    <svg {...props} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M20 21a8 8 0 1 0-16 0"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}
function IconHeart(props) {
  return (
    <svg {...props} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-8.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>
    </svg>
  );
}
function IconBag(props) {
  return (
    <svg {...props} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M6 7h12l1 14H5L6 7z"/>
      <path d="M9 7a3 3 0 1 1 6 0"/>
    </svg>
  );
}
function Chevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M7 6l5 4-5 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

/* Attractive gem icon for GEM STORE */
function GemIcon({ className, title = "Gem icon" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="#4FC3F7" />
          <stop offset="50%" stopColor="#42A5F5" />
          <stop offset="100%" stopColor="#7E57C2" />
        </linearGradient>
      </defs>

      {/* base gem */}
      <polygon
        points="12,2 20,8 16,20 8,20 4,8"
        fill="url(#gemGrad)"
        stroke="currentColor"
        strokeWidth="0.6"
      />
      {/* facets */}
      <polyline points="12,2 12,20" stroke="rgba(255,255,255,.55)" strokeWidth="0.5" />
      <polyline points="4,8 20,8"  stroke="rgba(255,255,255,.35)" strokeWidth="0.5" />
      <polyline points="8,20 16,20" stroke="rgba(255,255,255,.25)" strokeWidth="0.5" />
      {/* tiny sheen */}
      <path
        d="M6 8 Q12 5 18 8"
        stroke="rgba(255,255,255,.7)"
        strokeWidth="0.6"
        fill="none"
        className="storelink__sheen"
      />
    </svg>
  );
}
