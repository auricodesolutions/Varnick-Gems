import React, { useEffect } from "react";
import "./SriLankanGems.css";

/* Reuse a few images at larger size for the page header & body */
import headerImg from "../../assets/1.png";
import pitImg from "../../assets/2.png";
import riverImg from "../../assets/3.png";
import trayImg from "../../assets/4.png";

export default function SriLankanGems() {
  // Effect for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // Optional: animate only once
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "-50px", // Start animation a bit early
      }
    );

    const elementsToAnimate = document.querySelectorAll(".animate-on-scroll");
    elementsToAnimate.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="sl-page">
      <header className="sl-hero">
        <div className="sl-hero__media" style={{ backgroundImage: `url(${headerImg})` }} />
        <div className="sl-hero__scrim" />
        <div className="sl-hero__inner">
          <p className="eyebrow animate-fade-in">Sri Lankan Gems</p>
          <h1 className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            History, tradition, and the value of our gemstones
          </h1>
          <p className="lead animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            For over two millennia Sri Lanka—<em>Ratna-Dweepa</em>, the Island of Gems—has supplied the world with sapphires and many other precious stones. This page shares how our gems are discovered, cared for, and why they are so respected.
          </p>
        </div>
      </header>

      <section className="sl-section animate-on-scroll">
        <h2>Where the story begins</h2>
        <p>
          Most Sri Lankan gems come from ancient river beds and weathered gravels. As mountains eroded, heavy minerals settled in layers called <b>illam</b>. Families and small village teams locate these layers and recover stones by hand. This human scale is part of the value—each gem is found with patience and skill, not heavy machinery.
        </p>
        <div className="sl-split">
          <div className="sl-split__media animate-on-scroll">
            <img src={pitImg} alt="Inside a timber-braced gem pit" />
          </div>
          <div className="sl-split__text animate-on-scroll" style={{ animationDelay: '0.2s' }}>
            <h3>Pit mining</h3>
            <p>
              In safe locations, miners open narrow shafts with timber supports. Gravel is lifted in buckets and washed. The method is slow but careful—it protects the soil, allows easy refilling, and reduces impact on nearby fields and homes.
            </p>
            <ul className="ticks">
              <li>Timber braces for safety</li>
              <li>Gravel lifted by rope & basket</li>
              <li>Sites restored when work ends</li>
            </ul>
          </div>
        </div>

        <div className="sl-split flip">
          <div className="sl-split__media animate-on-scroll">
            <img src={riverImg} alt="Panning gemstones in a forest stream" />
          </div>
          <div className="sl-split__text animate-on-scroll" style={{ animationDelay: '0.2s' }}>
            <h3>River panning</h3>
            <p>
              In streams around Ratnapura, Elahera, and other fields, miners pan gravel with woven trays. Heavy stones settle at the bottom; with a trained eye, the miner spots the flashes of sapphire, spinel, zircon, garnet, or cat’s-eye chrysoberyl.
            </p>
            <p>
              Water is returned to the stream after washing. This low-tech process has been used for generations and remains effective today.
            </p>
          </div>
        </div>

        <div className="sl-split">
          <div className="sl-split__media animate-on-scroll">
            <img src={trayImg} alt="Rough stones on a rattan tray" />
          </div>
          <div className="sl-split__text animate-on-scroll" style={{ animationDelay: '0.2s' }}>
            <h3>From rough to brilliance</h3>
            <p>
              After selection, rough stones are sorted, weighed, and cut by lapidarists. Sri Lanka is known for precision cutting that favors color and life. Heat treatment—when used—is openly declared. The goal is honesty: a beautiful gem with clear provenance.
            </p>
          </div>
        </div>
      </section>

      <section className="sl-section animate-on-scroll">
        <h2>Why collectors choose Sri Lankan gems</h2>
        <ul className="pill-grid">
          <li className="animate-on-scroll"><b>Color</b> – vivid royal blues, delicate pastel sapphires, famous padparadscha.</li>
          <li className="animate-on-scroll" style={{ animationDelay: '0.1s' }}><b>Clarity</b> – cleaner crystals with lively light return.</li>
          <li className="animate-on-scroll" style={{ animationDelay: '0.2s' }}><b>Craft</b> – careful cutting and trusted disclosure practices.</li>
          <li className="animate-on-scroll" style={{ animationDelay: '0.3s' }}><b>Variety</b> – sapphire, ruby, spinel, garnet, tourmaline, alexandrite, zircon, cat’s-eye.</li>
          <li className="animate-on-scroll" style={{ animationDelay: '0.4s' }}><b>Heritage</b> – documented trade since ancient ports like Mantai & Galle.</li>
        </ul>
        <p>
          Among all, <b>Ceylon sapphire</b> holds a special place. Its bright, open color—often described as “cornflower” or “royal blue”—has adorned crowns and jewelry across the world. Sri Lanka also produces the rare <b>padparadscha sapphire</b>, a delicate mix of pink and orange, plus superb <b>cat’s-eye chrysoberyl</b> with a sharp moving line.
        </p>
      </section>

      <section className="sl-section animate-on-scroll">
        <h2>Buying with confidence</h2>
        <p>
          When you buy from us, you receive full details: weight, measurements, treatment disclosure, and origin opinion when available. We also support respected labs for certification when needed. Our promise is simple—genuine stones, transparent information, and friendly service.
        </p>
      </section>
    </main>
  );
}