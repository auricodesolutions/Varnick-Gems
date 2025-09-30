import React, { useEffect, useRef } from "react";
import "./AssuranceGrid.css";

/* Icons (keep your paths) */
import icTrust from "../../assets/icons/Trusticon.png";
import icGlobe from "../../assets/icons/WorldwideShipping.png";
import icTruck from "../../assets/icons/LocalDelivery.png";
import icMicroscope from "../../assets/icons/GIACertified.png";
import icDiamond from "../../assets/icons/gemicon.png";
import icUsers from "../../assets/icons/Happy&Satisfied.png";

/* Content (unchanged text) */
const ITEMS = [
  { title: "25 Years of Trust",        desc: "100% Purity Guaranteed",                      src: icTrust },
  { title: "Worldwide Shipping",       desc: "Totally FREE Shipping from Sri Lanka",        src: icGlobe },
  { title: "Local Delivery",           desc: "Totally Free Delivery within Sri Lanka",      src: icTruck },
  { title: "GIA Certified Gemstones",  desc: "Unheated and Untreated",                      src: icMicroscope },
  { title: "Direct from Mines",        desc: "to our Customers",                             src: icDiamond },
  { title: "Happy & Satisfied",        desc: "10,000+ Worldwide Customers",                 src: icUsers },
];

export default function AssuranceGrid() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    root.querySelectorAll(".ux-card").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="assurances" className="ux-assure" aria-label="Assurances">
      <div className="ux-wrap" ref={ref}>
        <header className="ux-head">
          <p className="ux-eyebrow">Why choose us</p>
          <h2 className="ux-title">
            Assurances that <span>build confidence</span>
          </h2>
          <p className="ux-sub">
            Natural Ceylon stones, transparent pricing, and service you can trust—delivered worldwide.
          </p>
        </header>

        <ul className="ux-grid" role="list">
          {ITEMS.map(({ title, desc, src }) => (
            <li key={title} className="ux-card" role="listitem" tabIndex={0}>
              <div className="ux-media" aria-hidden="true">
                <img src={src} alt="" loading="lazy" />
              </div>
              <div className="ux-body">
                <h3 className="ux-cardTitle">{title}</h3>
                <p className="ux-cardDesc">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
