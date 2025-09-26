import React, { useEffect, useRef } from "react";
import "./Story.css";
import heroImg from "../../assets/storyheroimg.jpg";
import gemImg from "../../assets/gems.jpg"; // secondary image for gallery (optional)

export default function Story({ theme = "light" }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Intersection Observer for .reveal elements
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            // count-up numbers once visible
            if (e.target.dataset.countTo && !e.target.dataset.done) {
              e.target.dataset.done = "1";
              const to = parseInt(e.target.dataset.countTo, 10);
              animateCount(e.target, to, 900);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    // Scroll progress + hero parallax
    const onScroll = () => {
      const sh = document.documentElement.scrollHeight - window.innerHeight;
      const p = sh > 0 ? Math.min(1, window.scrollY / sh) : 0;
      document.documentElement.style.setProperty("--story-progress", `${p}`);

      const hero = root.querySelector(".storyA__hero-media");
      if (hero) {
        const y = Math.min(80, window.scrollY * 0.25);
        hero.style.transform = `translateY(${y}px) scale(1.05)`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main className={`storyA theme-${theme}`} ref={rootRef}>
      {/* Reading progress bar */}
      <div className="storyA__progress" />

      {/* Hero */}
      <header className="storyA__hero">
        <div
          className="storyA__hero-media"
          style={{ backgroundImage: `url(${heroImg})` }}
          aria-hidden="true"
        />
        <div className="storyA__hero-scrim" />
        <div className="storyA__hero-inner">
          <p className="eyebrow reveal">Our Founder & Legacy</p>
          <h1 className="reveal delay-1">
            Tourism friendly • Traditional craft • True gemstones
          </h1>
          <p className="lead reveal delay-2">
            Varnick Gems is a traditional Sri Lankan family business. We believe
            Sri Lanka is one of the best places for natural gemstones—especially
            Ceylon sapphires—valued for rich color and clarity.
          </p>
        </div>
      </header>

      {/* Promise cards */}
      <section className="storyA__strip">
        <div className="card reveal">
          <span className="ico">💎</span>
          <h3>Natural Stones</h3>
          <p>Real Sri Lankan gems with receipts and details.</p>
        </div>
        <div className="card reveal delay-1">
          <span className="ico">🤝</span>
          <h3>Tourist Friendly</h3>
          <p>Clear explanations—origin, cut, color, and price.</p>
        </div>
        <div className="card reveal delay-2">
          <span className="ico">✈️</span>
          <h3>Worldwide</h3>
          <p>Certificates, secure packing, and global delivery.</p>
        </div>
      </section>

      {/* Timeline */}
      <section className="storyA__timeline">
        <div className="tl reveal">
          <div className="dot" />
          <div className="content">
            <h4>1998 — Our beginning</h4>
            <p>
              Started as a small family shop in Sri Lanka with a focus on
              honest pricing and careful workmanship.
            </p>
          </div>
        </div>

        <div className="tl reveal delay-1">
          <div className="dot" />
          <div className="content">
            <h4>2008 — Exports</h4>
            <p>
              Began helping visitors ship stones safely with insurance options
              and documentation.
            </p>
          </div>
        </div>

        <div className="tl reveal delay-2">
          <div className="dot" />
          <div className="content">
            <h4>Today — Custom craft</h4>
            <p>
              Modern finishing with traditional values. Rings, pendants, and
              bracelets made to order.
            </p>
          </div>
        </div>

        <div className="stats">
          <div className="stat reveal" data-count-to="25">
            <strong className="num">0</strong>
            <span>Years in Craft</span>
          </div>
          <div className="stat reveal delay-1" data-count-to="1500">
            <strong className="num">0</strong>
            <span>Happy Clients</span>
          </div>
          <div className="stat reveal delay-2" data-count-to="40">
            <strong className="num">0</strong>
            <span>Countries Shipped</span>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="storyA__gallery">
        <figure className="tile reveal">
          <img src={heroImg} alt="Gemstones assortment" />
        </figure>
        <figure className="tile reveal delay-1">
          <img src={gemImg} alt="Ceylon gemstone" />
        </figure>
        <figure className="tile reveal delay-2">
          <img src={heroImg} alt="Workshop and finishing" />
        </figure>
        <figure className="tile reveal delay-3">
          <img src={gemImg} alt="Selected stones" />
        </figure>
      </section>

      {/* Process */}
      <section className="storyA__process">
        <h2 className="reveal">Our simple process</h2>
        <ol className="steps">
          <li className="reveal"><span>1</span> Share your idea and budget</li>
          <li className="reveal delay-1"><span>2</span> Select the right stone (we guide you)</li>
          <li className="reveal delay-2"><span>3</span> Choose a classic or modern design</li>
          <li className="reveal delay-3"><span>4</span> Careful crafting & finishing</li>
          <li className="reveal delay-4"><span>5</span> Certification & export if needed</li>
        </ol>
      </section>

      {/* CTA */}
      <section className="storyA__cta reveal">
        <div className="card">
          <h3>Visit our showroom</h3>
          <p>
            See stones in person and talk with our team. We’ll help you choose
            the right gem—honest advice and fair prices.
          </p>
          <div className="btns">
            <a href="#contact" className="btn btn--primary">Contact us</a>
            <a href="/" className="btn btn--ghost">Back to home</a>
          </div>
        </div>
      </section>
    </main>
  );
}

/* Helpers */
function animateCount(el, to, duration) {
  const start = performance.now();
  const from = 0;
  const fmt = (n) => (to >= 1000 ? n.toLocaleString() : n.toString());

  function step(t) {
    const p = Math.min(1, (t - start) / duration);
    const val = Math.round(from + (to - from) * easeOutCubic(p));
    el.querySelector(".num").textContent = fmt(val);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
