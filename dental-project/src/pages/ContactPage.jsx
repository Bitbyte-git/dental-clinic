import { MapPin, Phone, Clock, MessageCircle, Camera, ExternalLink } from "lucide-react";
import { CLINIC } from "../data/clinicData";
import { Breadcrumbs } from "../components/SharedSections";
import AppointmentForm from "../components/AppointmentForm";

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />
        <span className="eyebrow">Get in Touch</span>
        <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
          Contact {CLINIC.name}
        </h1>
        <p style={{ maxWidth: "640px", marginBottom: "32px" }}>
          Call us or message us on WhatsApp to enquire about appointments,
          orthodontic consultations, or general dental care in Hasthampatti,
          Salem.
        </p>

        <div className="grid-2" style={{ gap: "28px", alignItems: "start" }}>
          <div className="card">
            <h2 style={{ fontSize: "1.35rem", marginBottom: "18px" }}>
              Clinic Details
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", gap: "12px" }}>
                <MapPin size={20} color="#2688CC" style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong>Address</strong>
                  <p style={{ margin: "4px 0 6px" }}>{CLINIC.address}</p>
                  <a
                    href={CLINIC.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontWeight: 700, fontSize: "0.9rem" }}
                  >
                    Open in Google Maps <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <Phone size={20} color="#2688CC" style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong>Phone</strong>
                  <p style={{ margin: "4px 0 0" }}>
                    <a href={CLINIC.phoneHref} style={{ fontWeight: 700 }}>
                      {CLINIC.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                <Clock size={20} color="#2688CC" style={{ flexShrink: 0, marginTop: 3 }} />
                <div>
                  <strong>Clinic Hours</strong>
                  <div style={{ marginTop: "4px", fontSize: "0.94rem" }}>
                    {CLINIC.hours.map((h) => (
                      <div key={h.days}>
                        <strong>{h.days}:</strong> {h.time}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="card"
            id="book"
            style={{
              backgroundColor: "var(--pale-blue)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <h2 style={{ fontSize: "1.35rem", marginBottom: "2px" }}>
              Book an Appointment
            </h2>
            <p style={{ margin: "0 0 6px", fontSize: "0.92rem" }}>
              Select your preferred date, time, and service—your request will
              open directly in WhatsApp.
            </p>
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>
  );
}
