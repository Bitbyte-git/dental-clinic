import { Link } from "react-router-dom";
import { CheckCircle2, MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { CLINIC, SERVICES } from "../data/clinicData";
import { Breadcrumbs, ContactCtaBanner } from "../components/SharedSections";

export default function ServiceDetailPage({ slug }) {
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return null;
  }

  const related = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="section" style={{ paddingBottom: "40px" }}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Services", to: "/services" },
              { label: service.title },
            ]}
          />

          <div className="grid-2" style={{ gap: "40px", alignItems: "start" }}>
            <div>
              <span
                className="eyebrow"
                style={{ backgroundColor: service.accent }}
              >
                {service.category} • {service.badge}
              </span>
              <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
                {service.title}
              </h1>
              <p style={{ fontSize: "1.06rem" }}>{service.overview}</p>

              <h2 style={{ fontSize: "1.3rem", marginTop: "28px" }}>
                What to Expect
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {service.highlights.map((h) => (
                  <li
                    key={h}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      fontSize: "0.98rem",
                    }}
                  >
                    <CheckCircle2
                      size={20}
                      color="#2688CC"
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal"))}
                  className="btn btn-primary header-cta-animated"
                >
                  <MessageCircle size={18} />
                  Book Appointment
                </button>
                <a href={CLINIC.phoneHref} className="btn btn-outline">
                  <Phone size={18} />
                  Call {CLINIC.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="card" style={{ backgroundColor: "var(--pale-blue)" }}>
              <h3 style={{ fontSize: "1.2rem" }}>Visit {CLINIC.name}</h3>
              <p style={{ fontSize: "0.94rem" }}>{CLINIC.address}</p>
              <div style={{ fontSize: "0.92rem", marginBottom: "18px" }}>
                {CLINIC.hours.map((h) => (
                  <div key={h.days} style={{ marginBottom: "4px" }}>
                    <strong>{h.days}:</strong> {h.time}
                  </div>
                ))}
              </div>
              <Link
                to="/services"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontWeight: 700,
                }}
              >
                <ArrowLeft size={16} /> Back to All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm section-pale">
        <div className="container">
          <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
            Other Dental Services
          </h2>
          <div className="grid-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={item.path}
                className="card"
                style={{ textDecoration: "none" }}
              >
                <h3 style={{ fontSize: "1.12rem" }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: "0.9rem" }}>{item.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner />
    </>
  );
}
