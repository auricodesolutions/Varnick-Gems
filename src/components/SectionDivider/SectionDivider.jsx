import React from "react";
import "./SectionDivider.css";

/**
 * Props
 * - title (string, required)
 * - eyebrow (string)    small label above the title
 * - caption (string)    optional tiny text below
 * - align: "center" | "left"   (default: "center")
 * - variant: "band" | "line"   (default: "band")
 * - marginY (number px)        vertical margin around the divider (default: 40)
 * - paddingY (number px)       vertical padding inside when variant="band" (default: 18)
 * - id (string)                anchor id
 */
export default function SectionDivider({
  title,
  eyebrow,
  caption,
  align = "center",
  variant = "band",
  marginY = 40,
  paddingY = 18,
  id,
}) {
  const cls = [
    "sd",
    `sd--${variant}`,
    align === "left" ? "sd--left" : "sd--center",
  ].join(" ");

  return (
    <section
      id={id}
      className={cls}
      style={{ "--sd-my": `${marginY}px`, "--sd-py": `${paddingY}px` }}
      aria-label={title}
    >
      <div className="sd__inner">
        {eyebrow && <p className="sd__eyebrow">{eyebrow}</p>}
        <h2 className="sd__title">
          <span className="sd__titleText">{title}</span>
          {/* diamond icon between lines */}
          <span className="sd__diamond" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path
                d="M12 3 20 9l-8 12L4 9l8-6Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </h2>
        {caption && <p className="sd__caption">{caption}</p>}
      </div>
    </section>
  );
}
