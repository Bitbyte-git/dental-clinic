import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CLINIC, DOCTOR_INFO, WHY_CHOOSE } from "../data/clinicData";
import { Breadcrumbs, ContactCtaBanner } from "../components/SharedSections";
import aboutImg from "../assets/About-us-Image.png";

export default function AboutPage() {
  return (
    <>
      <section className="section" style={{ paddingBottom: "36px" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="grid-2" style={{ alignItems: "center", gap: "40px" }}>
            <div>
              <span className="eyebrow">About {CLINIC.name}</span>
              <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
                A Modern, Spacious Multispeciality Dental Clinic in Salem
              </h1>
              <p style={{ fontSize: "1.05rem" }}>
                With advanced technology and expert care under one roof, we make
                every treatment painless, precise, and stress-free for patients
                of all age groups.
              </p>
              <p>{DOCTOR_INFO.bio}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "20px" }}>
                <Link to="/services" className="btn btn-primary">
                  Explore Services <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <img
              src={aboutImg}
              alt="Dr. Avanthika's Dentistry in Hasthampatti, Salem"
              style={{
                width: "100%",
                borderRadius: "28px",
                boxShadow: "var(--shadow-card)",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </section>

      <section className="section section-pale">
        <div className="container">
          <div style={{ maxWidth: "660px", marginBottom: "32px" }}>
            <span className="eyebrow">Why Choose Us</span>
            <h2>Why Choose Dr. Avanthika&apos;s Dentistry?</h2>
          </div>
          <div className="grid-3">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="card">
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "14px",
                    backgroundColor: item.accent,
                    display: "grid",
                    placeItems: "center",
                    marginBottom: "14px",
                  }}
                >
                  <CheckCircle2 size={22} color="#123F60" />
                </div>
                <h3 style={{ fontSize: "1.15rem" }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: "0.94rem" }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaBanner />
    </>
  );
}
