import { MessageCircle, Award, CheckCircle2 } from "lucide-react";
import { CLINIC, DOCTOR_INFO } from "../data/clinicData";
import { Breadcrumbs, ContactCtaBanner } from "../components/SharedSections";
import aboutImg from "../assets/About-us-Image.png";

export default function OurDentistPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Our Dentist" }]} />
          <div className="grid-2" style={{ alignItems: "center", gap: "40px" }}>
            <img
              src={aboutImg}
              alt="Dr. Avanthika — Specialist Orthodontist and Certified Invisalign Provider"
              style={{
                width: "100%",
                borderRadius: "28px",
                boxShadow: "var(--shadow-card)",
                objectFit: "cover",
              }}
            />
            <div>
              <span className="eyebrow eyebrow-gold">Lead Specialist</span>
              <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
                {DOCTOR_INFO.name}
              </h1>
              <p style={{ fontWeight: 700, color: "var(--blue)", fontSize: "1.05rem" }}>
                {DOCTOR_INFO.role}
              </p>
              <p>{DOCTOR_INFO.bio}</p>
              <p style={{ fontSize: "0.9rem", color: "#4b6478" }}>
                {DOCTOR_INFO.qualificationsNote}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                  margin: "20px 0 26px",
                }}
              >
                <span className="eyebrow" style={{ margin: 0 }}>
                  <Award size={15} /> {DOCTOR_INFO.experience}
                </span>
                <span
                  className="eyebrow"
                  style={{ margin: 0, backgroundColor: "var(--mint)" }}
                >
                  <CheckCircle2 size={15} /> {DOCTOR_INFO.cases}
                </span>
              </div>

              <a
                href={CLINIC.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} />
                Book a Consultation
              </a>
            </div>
          </div>
        </div>
      </section>
      <ContactCtaBanner />
    </>
  );
}
