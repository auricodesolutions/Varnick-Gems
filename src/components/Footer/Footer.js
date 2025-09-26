import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer({ theme = "dark" }) {
  const year = new Date().getFullYear();

  return (
    <footer className={`footer theme-${theme}`}>
      <div className="footer__wrap">
        {/* Brand */}
        <div className="col brand">
          <h3 className="brand__title">
            Varnick <span>Gems</span>
          </h3>
          <p className="brand__tag">Sri Lankan gemstones • Ceylon sapphires</p>

          <address className="brand__addr">
            123 Gem Street, Ratnapura, Sri Lanka
            <br />
            <a href="tel:+94700000000" className="link">+94 70 000 0000</a> ·{" "}
            <a href="mailto:hello@varnickgems.com" className="link">hello@varnickgems.com</a>
          </address>

          <ul className="social">
            <li>
              <a className="ico" href="https://wa.me/94700000000" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.485 15.314L2 22l4.84-1.422A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-3.89 15.02l-.28-.14-2.88.847.83-2.92-.14-.27A8 8 0 0 1 12 4Zm4.64 9.7c-.07-.11-.26-.18-.55-.32s-1.68-.83-1.94-.92-.45-.14-.64.14c-.19.27-.74.92-.91 1.11-.17.18-.34.2-.63.07a6.46 6.46 0 0 1-1.9-1.17 7.24 7.24 0 0 1-1.33-1.65c-.2-.34 0-.52.15-.7.15-.17.34-.45.51-.67s.23-.38.35-.64a.55.55 0 0 0 0-.52c-.07-.14-.63-1.52-.86-2.07s-.46-.47-.64-.48h-.55a1.06 1.06 0 0 0-.77.36 3.26 3.26 0 0 0-1 2.43 5.7 5.7 0 0 0 1.2 3.03 13.06 13.06 0 0 0 5.06 4.75c.71.31 1.26.49 1.69.63a4.06 4.06 0 0 0 1.87.12 3.06 3.06 0 0 0 2-1.4 2.51 2.51 0 0 0 .18-1.44Z"/></svg>
              </a>
            </li>
            <li>
              <a className="ico" href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm0 8a3 3 0 1 1 3-3 3 3 0 0 1-3 3Zm6.5-8.94a1.16 1.16 0 1 0 1.16 1.16 1.16 1.16 0 0 0-1.16-1.16ZM12 2c3.26 0 3.67 0 4.95.07a6 6 0 0 1 4.24 1.74 6 6 0 0 1 1.74 4.24C23 9.33 23 9.74 23 13s0 3.67-.07 4.95a6 6 0 0 1-1.74 4.24 6 6 0 0 1-4.24 1.74C15.67 24 15.26 24 12 24s-3.67 0-4.95-.07a6 6 0 0 1-4.24-1.74A6 6 0 0 1 1.07 18C1 16.67 1 16.26 1 13s0-3.67.07-4.95a6 6 0 0 1 1.74-4.24A6 6 0 0 1 7.05 2.07C8.33 2 8.74 2 12 2Zm0 2C8.78 4 8.41 4 7.14 4.07A4 4 0 0 0 4.07 7.14C4 8.41 4 8.78 4 12s0 3.59.07 4.86a4 4 0 0 0 3.07 3.07C8.41 20 8.78 20 12 20s3.59 0 4.86-.07a4 4 0 0 0 3.07-3.07C20 15.59 20 15.22 20 12s0-3.59-.07-4.86a4 4 0 0 0-3.07-3.07C15.59 4 15.22 4 12 4Z"/></svg>
              </a>
            </li>
            <li>
              <a className="ico" href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 22v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2h-3a5 5 0 0 0-5 5v3H6v4h3v8Z"/></svg>
              </a>
            </li>
          </ul>
        </div>

        {/* Links */}
        <div className="col links">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/#collection">Collection</Link></li>
            <li><Link to="/our-story">Our Story</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="col links">
          <h4>Visitor info</h4>
          <ul>
            <li><Link to="/our-story#promise">Authenticity</Link></li>
            <li><Link to="/our-story#process">How we work</Link></li>
            <li><Link to="/contact">Shipping & export</Link></li>
          </ul>
        </div>

        {/* Highlights (chips only — no subscribe) */}
        <div className="col highlights">
          <h4>Highlights</h4>
          <div className="chips">
            <span>Tourism friendly</span>
            <span>Worldwide shipping</span>
            <span>100% natural</span>
          </div>
        </div>
      </div>

      {/* Trust row */}
      <div className="footer__trust">
        <span>✓ Secure checkout</span>
        <span>✓ Certificates on request</span>
        <span>✓ Honest pricing</span>
      </div>

      {/* Bottom bar */}
      <div className="footer__bar">
        <small>© {year} Varnick Gems — All rights reserved.</small>
        <button
          className="top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          ↑ Back to top
        </button>
      </div>
    </footer>
  );
}
