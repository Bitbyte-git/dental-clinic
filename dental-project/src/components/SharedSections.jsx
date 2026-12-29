import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ChevronDown, Phone, MessageCircle, MapPin } from "lucide-react";
import { CLINIC } from "../data/clinicData";

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: "18px" }}>
      <ol
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "6px",
          listStyle: "none",
          padding: 0,
          margin: 0,
          fontSize: "0.88rem",
          fontWeight: 600,
        }}
      >
        <li>
          <Link to="/" style={{ color: "var(--blue)" }}>
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li
            key={item.label}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
          >
            <ChevronRight size={14} color="#183449" />
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} style={{ color: "var(--blue)" }}>
                {item.label}
              </Link>
            ) : (
              <span style={{ color: "var(--navy)" }}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ContactCtaBanner() {
  return (
    <section
      className="section section-navy"
      style={{
        borderRadius: "36px 36px 0 0",
        marginTop: "24px",
      }}
    >
      <div className="container">
        <div
          className="grid-2"
          style={{ alignItems: "center", gap: "36px" }}
        >
          <div>
            <span
              className="eyebrow"
              style={{
                backgroundColor: "rgba(255,255,255,0.14)",
                color: "var(--gold)",
              }}
            >
              Visit {CLINIC.name}
            </span>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.4rem)" }}>
              Ready for Gentle, Stress-Free Dental Care in Hasthampatti?
            </h2>
            <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: "540px" }}>
              Reach out to our friendly team by phone or WhatsApp to enquire
              about appointments, Invisalign consultations, or general dental
              check-ups.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "22px",
              }}
            >
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal"))}
                className="btn btn-gold header-cta-animated"
              >
                <MessageCircle size={18} />
                Book Appointment
              </button>
              <a
                href={CLINIC.phoneHref}
                className="btn btn-outline"
                style={{
                  backgroundColor: "transparent",
                  color: "#FFFFFF",
                  borderColor: "rgba(255,255,255,0.5)",
                }}
              >
                <Phone size={18} />
                Call {CLINIC.phoneDisplay}
              </a>
            </div>
          </div>

          <div
            style={{
              borderRadius: "24px",
              overflow: "hidden",
              border: "2px solid rgba(255,255,255,0.18)",
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.22)",
              height: "260px",
              backgroundColor: "#EAF6F8",
            }}
          >
            <iframe
              title="Dr. Avanthika's Dentistry Location Map"
              src="https://maps.google.com/maps?q=11.6740734,78.1615228%20(Dr.AVANTHIKA'S%20DENTISTRY)&t=&z=17&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqAccordion({ items }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            style={{
              backgroundColor: "var(--white)",
              borderRadius: "20px",
              boxShadow: "var(--shadow-soft)",
              overflow: "hidden",
              border: isOpen
                ? "2px solid var(--blue)"
                : "2px solid transparent",
            }}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                padding: "20px 24px",
                background: "none",
                border: "none",
                textAlign: "left",
                cursor: "pointer",
                fontFamily: "var(--font-display)",
                fontSize: "1.06rem",
                fontWeight: 600,
                color: "var(--navy)",
              }}
            >
              <span>{item.q}</span>
              <ChevronDown
                size={20}
                style={{
                  flexShrink: 0,
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>
            {isOpen && (
              <div
                style={{
                  padding: "0 24px 20px",
                  color: "var(--text)",
                  fontSize: "0.96rem",
                }}
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function InstagramIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={CLINIC.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        right: "20px",
        bottom: "20px",
        zIndex: 60,
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "12px 18px",
        borderRadius: "9999px",
        backgroundColor: "#2688CC",
        color: "#FFFFFF",
        fontWeight: 700,
        fontSize: "0.92rem",
        boxShadow: "0 10px 24px rgba(18, 63, 96, 0.28)",
      }}
    >
      <MessageCircle size={18} />
      <span>WhatsApp</span>
    </a>
  );
}
