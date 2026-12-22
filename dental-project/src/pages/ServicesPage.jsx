import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { CLINIC, SERVICES, EXTRA_SPECIALTIES } from "../data/clinicData";
import { Breadcrumbs, ContactCtaBanner } from "../components/SharedSections";

const CATEGORIES = [
  "All",
  "Preventive & Routine Care",
  "Preventive Care",
  "Orthodontics",
  "Restorative Care",
  "Endodontics",
  "Prosthodontics",
  "Implantology",
  "Cosmetic Care",
  "Oral Surgery",
  "Pediatric Care",
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <>
      <section className="section" style={{ paddingBottom: "40px" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Dental Services" }]} />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "20px",
              marginBottom: "28px",
            }}
          >
            <div>
              <span className="eyebrow eyebrow-gold">
                <Sparkles size={14} /> Multispeciality Care
              </span>
              <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.9rem)", marginBottom: "10px" }}>
                Dental Services Under One Roof
              </h1>
              <p style={{ maxWidth: "680px", fontSize: "1.05rem", margin: 0 }}>
                From routine check-ups and child speciality dentistry to
                Invisalign, braces, single-day RCTs, and dental implants—all
                delivered with 100% sterilization and digital precision.
              </p>
            </div>
            <a
              href={CLINIC.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={18} />
              Book Consultation
            </a>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter dental services by category"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "32px",
            }}
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    border: isActive
                      ? "2px solid var(--navy)"
                      : "1px solid rgba(18, 63, 96, 0.14)",
                    backgroundColor: isActive ? "var(--navy)" : "var(--white)",
                    color: isActive ? "var(--white)" : "var(--navy)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: "0.86rem",
                    cursor: "pointer",
                    transition: "all 0.18s ease",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Services Grid */}
          <div className="grid-3">
            {filteredServices.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  textDecoration: "none",
                  border: "1px solid rgba(18, 63, 96, 0.06)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "14px",
                    }}
                  >
                    <span
                      style={{
                        display: "inline-block",
                        padding: "5px 12px",
                        borderRadius: "9999px",
                        backgroundColor: service.accent,
                        color: "var(--navy)",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                      }}
                    >
                      {service.badge}
                    </span>
                    <span
                      style={{
                        fontSize: "0.76rem",
                        fontWeight: 600,
                        color: "var(--blue)",
                        textAlign: "right",
                      }}
                    >
                      {service.category}
                    </span>
                  </div>

                  <h2 style={{ fontSize: "1.26rem", marginBottom: "10px" }}>
                    {service.title}
                  </h2>
                  <p style={{ fontSize: "0.94rem", marginBottom: "16px" }}>
                    {service.shortDesc}
                  </p>

                  {service.highlights?.[0] && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                        fontSize: "0.85rem",
                        color: "var(--navy)",
                        fontWeight: 600,
                        marginTop: "auto",
                        marginBottom: "18px",
                        padding: "10px 12px",
                        borderRadius: "12px",
                        backgroundColor: "var(--pale-blue)",
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        color="#2688CC"
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                      <span>{service.highlights[0]}</span>
                    </div>
                  )}
                </div>

                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "var(--blue)",
                  }}
                >
                  View Treatment Details <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm section-pale">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              marginBottom: "18px",
            }}
          >
            <div>
              <h2 style={{ fontSize: "1.5rem", marginBottom: "4px" }}>
                Additional Specialized Procedures
              </h2>
              <p style={{ margin: 0, fontSize: "0.94rem" }}>
                Also available at {CLINIC.name}, Hasthampatti, Salem.
              </p>
            </div>
            <a
              href={CLINIC.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Enquire Now
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {EXTRA_SPECIALTIES.map((item) => (
              <span
                key={item}
                style={{
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  backgroundColor: "var(--white)",
                  color: "var(--navy)",
                  fontWeight: 600,
                  fontSize: "0.92rem",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner />
    </>
  );
}
