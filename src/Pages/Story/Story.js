// src/pages/AboutStory.jsx
import React, { useEffect } from "react";
import "./Story.css";

/* --- Small 3-image gallery assets (replace with your own) --- */
import img1 from "../../assets/CustomCraft.jpg";
import img2 from "../../assets/img (1).png";
import img3 from "../../assets/storyheroimg.jpg";

/**
 * About / Our Story page for a gems company.
 * - Link your About button to:  /about#story  (will auto-scroll)
 * - Replace copy with your brand voice if needed.
 * - Pass brand prop to customize the name shown.
 */
export default function Story({ brand = "Varnick Gems" }) {
  // Simple reveal-on-scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // If user lands on /about#story, scroll there nicely
  useEffect(() => {
    const h = window.location.hash;
    if (h) {
      const t = document.querySelector(h);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <main className="about">
      {/* Hero */}
      <section className="about__hero">
        <div className="about__hero__bg" aria-hidden="true" />
        <div className="wrap hero__inner">
          <p className="eyebrow reveal">ABOUT {brand.toUpperCase()}</p>
          <h1 className="hero__title reveal">
            From Varnick Gems to <span>lasting brilliance</span>
          </h1>
          <p className="hero__lead reveal">
            We hand-select Sri Lankan gemstones, ethically sourced and master-cut
            to honor natural color and life—backed by transparent grading and
            certification options.
          </p>

          <div className="hero__stats reveal">
            <div className="stat">
              <strong>1500+</strong>
              <span>Stones curated</span>
            </div>
            <div className="stat">
              <strong>Ethical</strong>
              <span>Sourcing first</span>
            </div>
            <div className="stat">
              <strong>Certified</strong>
              <span>GIA / IGI / GRS / SSEF</span>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section id="story" className="wrap about__story">
        <div className="story__grid">
          <div className="story__copy reveal">
            <h2>Our Story</h2>
            <p>
              {brand} began with simple field visits to Ratnapura—the “City of
              Gems”—where we learned to read rough under river light and to value
              people as much as stones. We partnered closely with small mining
              families, paying fair rates and respecting the rhythm of their craft.
            </p>
            <p>
              As our eye sharpened, so did our promise: honest stones, honest
              words. Heat treatment—when used—is clearly declared. We cut for
              color and life, not just weight, so each gem carries its best self to
              the light.
            </p>
            <p>
              Today, we bring Sri Lanka’s legacy to collectors, jewelers, and
              first-time buyers worldwide—with video inspections, lab
              certifications, and friendly guidance at every step.
            </p>
          </div>

          <aside className="story__card reveal" aria-label="Key commitments">
            <h3>What we stand for</h3>
            <ul className="pill-list">
              <li>Ethical sourcing & fair pay</li>
              <li>Transparent disclosures</li>
              <li>Cutting that favors beauty</li>
              <li>Independent certification</li>
              <li>Careful packing & insured shipping</li>
            </ul>
          </aside>
        </div>

        {/* 🔹 NEW: Small 3-image mini gallery */}
        <div className="story__media reveal" aria-label="Our craft images">
          <figure className="sm-card">
            <img
              src={img1}
              alt="River panning in Ratnapura"
              loading="lazy"
              className="sm-card__img"
            />
            <figcaption className="sm-card__cap">River panning · Ratnapura</figcaption>
          </figure>
          <figure className="sm-card">
            <img
              src={img2}
              alt="Sorting rough gemstones"
              loading="lazy"
              className="sm-card__img"
            />
            <figcaption className="sm-card__cap">Sorting rough for color</figcaption>
          </figure>
          <figure className="sm-card">
            <img
              src={img3}
              alt="Precision cutting on a lapidary wheel"
              loading="lazy"
              className="sm-card__img"
            />
            <figcaption className="sm-card__cap">Precision cutting</figcaption>
          </figure>
        </div>
      </section>

      {/* Timeline */}
      <section className="about__timeline">
        <div className="wrap">
          <h2 className="reveal">How we grew</h2>
          <div className="tl rail">
            {[
              {
                title: "Roots in Ratnapura",
                text:
                  "Learning from miners and traders, respecting community and terrain.",
              },
              {
                title: "Craft Over Carat",
                text:
                  "We cut for color, symmetry, and life—weight never leads the story.",
              },
              {
                title: "Trusted Disclosures",
                text:
                  "Treatments declared plainly. What you see is what the lab will see.",
              },
              {
                title: "Global Buyers, Local Heart",
                text:
                  "Video previews, secure logistics, and personal guidance worldwide.",
              },
              {
                title: "Today & Ahead",
                text:
                  "Sustainable sourcing and education so more people buy gems with confidence.",
              },
            ].map((item, i) => (
              <article key={i} className="tl__item reveal">
                <div className="dot" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Craft process */}
      <section className="wrap about__process">
        <h2 className="reveal">From rough to radiance</h2>
        <div className="proc grid">
          {[
            {
              icon: PickaxeIcon,
              title: "Responsible Sourcing",
              text:
                "Rough is acquired directly and responsibly, prioritizing fair relationships.",
            },
            {
              icon: LoupeIcon,
              title: "Sorting & Planning",
              text:
                "We study crystal, color zoning, and tension to plan the most honest cut.",
            },
            {
              icon: FacetIcon,
              title: "Precision Cutting",
              text:
                "Angles and polish optimized for fire and face-up color—not just carat.",
            },
            {
              icon: CertificateIcon,
              title: "Certification",
              text:
                "GIA / IGI / GRS / SSEF available on request, matched to the stone.",
            },
            {
              icon: BoxIcon,
              title: "Secure Delivery",
              text:
                "Careful packing, insured shipping, and clear care guidance on arrival.",
            },
          ].map(({ icon: Icon, title, text }, i) => (
            <article key={i} className="proc__card reveal">
              <div className="proc__icon" aria-hidden="true">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="about__certs">
        <div className="wrap">
          <h2 className="reveal">Independent labs we work with</h2>
          <div className="certs rail reveal" role="list" aria-label="Lab logos">
            {["GIA", "IGI", "GRS", "SSEF", "Gübelin"].map((name) => (
              <div role="listitem" key={name} className="certs__item" aria-label={name}>
                <span>{name}</span>
              </div>
            ))}
          </div>
          <p className="certs__note reveal">
            Certificates are optional and quoted per stone. We advise the most
            suitable lab for each gem’s type and value.
          </p>
        </div>
      </section>

      {/* Why choose us */}
      <section className="wrap about__why">
        <h2 className="reveal">Why choose {brand}?</h2>
        <div className="why grid">
          {[
            {
              title: "Real Transparency",
              text:
                "Clear treatment disclosure, measurement details, and natural-light videos.",
            },
            {
              title: "Expert Guidance",
              text:
                "We’ll help you compare hue, tone, clarity, and cut—without pressure.",
            },
            {
              title: "Tailored Options",
              text:
                "Need a certain size or budget? We’ll shortlist stones that truly fit.",
            },
            {
              title: "Care That Lasts",
              text:
                "Cleaning tips, safe storage, and lifetime support for your purchase.",
            },
          ].map((x, i) => (
            <article key={i} className="why__card reveal">
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="about__cta">
        <div className="wrap cta reveal">
          <h2>Ready to find your stone?</h2>
          <p>
            Explore our curated selection or chat with a gem expert to compare
            options and see live videos.
          </p>
          <div className="cta__actions">
            <a className="btn btn--solid" href="/gems">
              Browse Collection
            </a>
            <a className="btn btn--ghost" href="/contact">
              Talk to an Expert
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ---------------- Icons (inline SVG, no deps) ---------------- */
function PickaxeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 8c6-6 12-6 18 0" />
      <path d="M12 7v13" />
      <path d="M9 20h6" />
    </svg>
  );
}
function LoupeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4-4" />
    </svg>
  );
}
function FacetIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6">
      <polygon points="12 3 3 9 12 21 21 9 12 3" />
      <path d="M3 9h18" />
      <path d="M12 3v18" />
    </svg>
  );
}
function CertificateIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="4" y="3" width="16" height="14" rx="2" />
      <path d="M8 7h8M8 11h5" />
      <path d="M12 17v4l2-1.2 2 1.2v-4" />
    </svg>
  );
}
function BoxIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 7l9 4 9-4" />
      <path d="M3 7v10l9 4 9-4V7" />
      <path d="M12 11v10" />
    </svg>
  );
}
