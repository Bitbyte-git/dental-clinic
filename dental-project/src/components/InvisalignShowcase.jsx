import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  HeartHandshake,
  ScanLine,
  CheckCircle2,
} from "lucide-react";
import invisalign1 from "../assets/invisalign/invisalign-1.jpg";
import invisalign2 from "../assets/invisalign/invisalign-2.jpg";
import invisalign3 from "../assets/invisalign/invisalign-3.jpg";

const SLIDES = [
  {
    src: invisalign1,
    alt: "Clear Invisalign Aligner",
  },
  {
    src: invisalign2,
    alt: "Braces vs Clear Invisalign Aligners",
  },
  {
    src: invisalign3,
    alt: "Comfortable & Removable Clear Aligner",
  },
];

const BOTTOM_FEATURES = [
  { icon: Sparkles, label: "Virtually Invisible" },
  { icon: HeartHandshake, label: "Comfortable & Removable" },
  { icon: ScanLine, label: "3D Digital Scan" },
  { icon: CheckCircle2, label: "No Messy Moulds" },
];

export default function InvisalignShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const prevIdx = (active - 1 + SLIDES.length) % SLIDES.length;
  const nextIdx = (active + 1) % SLIDES.length;

  return (
    <section style={{ padding: "24px 0" }}>
      <div className="container" style={{ maxWidth: "1360px", padding: "0 20px" }}>
        <div
          style={{
            background:
              "linear-gradient(135deg, #FFFFFF 0%, #F4FAFD 50%, #DFF1F7 100%)",
            borderRadius: "28px",
            boxShadow: "var(--shadow-card)",
            border: "1px solid rgba(18, 63, 96, 0.08)",
            overflow: "hidden",
          }}
        >
          {/* Top 2-Column Area */}
          <div
            className="grid-2"
            style={{
              alignItems: "center",
              gap: "32px",
              padding: "36px 36px 28px",
            }}
          >
            {/* Left: Copy + CTA */}
            <div>
              <span className="eyebrow" style={{ marginBottom: "14px" }}>
                <Sparkles size={14} color="#2688CC" />
                Certified Invisalign Provider
              </span>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                  marginBottom: "12px",
                  lineHeight: 1.15,
                }}
              >
                Straighten Your Smile with{" "}
                <span
                  style={{
                    color: "var(--blue)",
                    display: "inline-block",
                    borderBottom: "3px solid rgba(38, 136, 204, 0.45)",
                    paddingBottom: "2px",
                  }}
                >
                  Invisalign
                </span>
              </h2>
              <p
                style={{
                  fontSize: "0.98rem",
                  maxWidth: "460px",
                  marginBottom: "22px",
                }}
              >
                A clear, comfortable, and removable aligner planned with our 3D
                intraoral scanner—no messy moulds.
              </p>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("open-booking-modal", {
                      detail: { service: "Invisalign / Invisible Aligners" },
                    })
                  )
                }
                className="btn btn-primary header-cta-animated"
              >
                Book Consultation <ArrowRight size={16} />
              </button>
            </div>

            {/* Right: Auto-Rotating 3-Card Tilted Carousel */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                minHeight: "230px",
              }}
            >
              <div
                className="invisalign-carousel-wrap"
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: "540px",
                  height: "240px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {SLIDES.map((slide, idx) => {
                  const isCenter = idx === active;
                  const isLeft = idx === prevIdx;
                  const isRight = idx === nextIdx;

                  let transform = "translateX(0) scale(0.7)";
                  let zIndex = 1;
                  let opacity = 0;
                  let boxShadow = "var(--shadow-soft)";

                  if (isCenter) {
                    transform = "translateX(0) translateY(-6px) scale(1.15) rotate(0deg)";
                    zIndex = 10;
                    opacity = 1;
                    boxShadow = "0 24px 48px rgba(18, 63, 96, 0.3)";
                  } else if (isLeft) {
                    transform = "translateX(-185px) scale(0.76) rotate(-6deg)";
                    zIndex = 2;
                    opacity = 0.92;
                  } else if (isRight) {
                    transform = "translateX(185px) scale(0.76) rotate(6deg)";
                    zIndex = 2;
                    opacity = 0.92;
                  }

                  return (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={slide.alt}
                      onClick={() => setActive(idx)}
                      style={{
                        position: "absolute",
                        width: "210px",
                        height: "190px",
                        objectFit: "cover",
                        borderRadius: "20px",
                        border: "4px solid #FFFFFF",
                        boxShadow,
                        transform,
                        opacity,
                        zIndex,
                        cursor: isCenter ? "default" : "pointer",
                        willChange: "transform, opacity",
                        transition:
                          "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease, box-shadow 0.7s ease",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom 4-Item Feature Strip */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.85)",
              borderTop: "1px solid rgba(18, 63, 96, 0.08)",
              padding: "18px 28px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "16px",
            }}
          >
            {BOTTOM_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="invisalign-feature-item"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    fontWeight: 700,
                    fontSize: "0.92rem",
                    color: "var(--navy)",
                    animationDelay: `${idx * 0.35}s`,
                  }}
                >
                  <span
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "10px",
                      backgroundColor: "var(--light-blue)",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={17} color="#2688CC" />
                  </span>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
