import { Link } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  ScanLine,
  HeartHandshake,
  CheckCircle2,
  MapPin,
  Clock,
} from "lucide-react";
import { CLINIC, DOCTOR_INFO, SERVICES, WHY_CHOOSE } from "../data/clinicData";
import heroImg from "../assets/Hero-section-BG.png";
import heroMobileImg from "../assets/hero-section-bg-mobile.png";
import aboutImg from "../assets/About-us-Image.png";
import { ContactCtaBanner } from "../components/SharedSections";

const FEATURE_STRIP = [
  {
    title: "Multispeciality Care",
    desc: "All dental treatments by specialists in one place.",
    bg: "var(--light-blue)",
    icon: Sparkles,
  },
  {
    title: "Intraoral Scanner",
    desc: "Accurate digital impressions with no messy moulds.",
    bg: "var(--mint)",
    icon: ScanLine,
  },
  {
    title: "100% Sterilization",
    desc: "Strict hygiene protocols for your complete safety.",
    bg: "var(--coral)",
    icon: ShieldCheck,
  },
  {
    title: "Caring Team",
    desc: "Trained, friendly assistants who put you at ease.",
    bg: "rgba(245, 189, 53, 0.25)",
    icon: HeartHandshake,
  },
];

const HERO_TITLE = "Gentle, Modern Dental Care for Every Smile";

export default function HomePage() {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <>
      {/* 2. Hero with Full-Width Background Image */}
      <section
        className="section"
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: "64px",
          paddingBottom: "72px",
        }}
      >
        <picture>
          <source media="(max-width: 768px)" srcSet={heroMobileImg} />
          <img
            src={heroImg}
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          />
        </picture>
        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <div style={{ maxWidth: "600px" }}>
            <span className="eyebrow eyebrow-gold hero-anim-1">
              {CLINIC.tagline}
            </span>
            <h1 style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.35rem)", marginBottom: "18px" }}>
              {HERO_TITLE.split("").map((char, idx) => {
                const isBlue = idx >= 15 && idx < 26;
                const delay = `${((idx * 0.17) % 2.4).toFixed(2)}s`;
                return (
                  <span
                    key={idx}
                    className="kilovolt-char"
                    style={{
                      color: isBlue ? "var(--blue)" : "var(--navy)",
                      animationDelay: delay,
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                );
              })}
            </h1>
            <p
              className="hero-anim-3"
              style={{
                fontSize: "1.08rem",
                fontWeight: 600,
                color: "var(--navy)",
                maxWidth: "540px",
                marginBottom: "28px",
              }}
            >
              A modern, spacious multispeciality dental clinic in Hasthampatti,
              Salem—designed for your comfort and safety. With advanced
              technology and expert care under one roof, we make every
              treatment painless, precise, and stress-free.
            </p>
            <div className="hero-anim-4" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <a
                href={CLINIC.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle size={18} />
                Book Appointment
              </a>
              <Link to="/services" className="btn btn-outline">
                Explore Services
                <ArrowRight size={18} />
              </Link>
            </div>
            <div
              className="hero-anim-5"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                marginTop: "24px",
                fontSize: "0.92rem",
                fontWeight: 600,
                color: "var(--navy)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Phone size={15} color="#2688CC" /> {CLINIC.phoneDisplay}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={15} color="#2688CC" /> Hasthampatti, Salem
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Four-Item Feature Strip */}
      <section className="section-sm section-pale">
        <div className="container">
          <div className="grid-4">
            {FEATURE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card"
                  style={{
                    padding: "22px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      borderRadius: "16px",
                      backgroundColor: item.bg,
                      display: "grid",
                      placeItems: "center",
                      color: "var(--navy)",
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.08rem", marginBottom: "6px" }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.9rem" }}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Dental Services Heading and Six Service Cards */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
              marginBottom: "36px",
            }}
          >
            <div>
              <span className="eyebrow">Our Treatments</span>
              <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", marginBottom: 0 }}>
                Comprehensive Dental Services
              </h2>
            </div>
            <Link to="/services" className="btn btn-outline">
              View All 12+ Services <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  textDecoration: "none",
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      padding: "5px 12px",
                      borderRadius: "9999px",
                      backgroundColor: service.accent,
                      color: "var(--navy)",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      marginBottom: "14px",
                    }}
                  >
                    {service.badge}
                  </span>
                  <h3 style={{ fontSize: "1.22rem", marginBottom: "10px" }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: "0.94rem", marginBottom: "18px" }}>
                    {service.shortDesc}
                  </p>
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
                  Learn more <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About Us Section */}
      <section className="section section-white">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "44px" }}>
            <img
              src={aboutImg}
              alt="Dr. Avanthika's Dentistry clinic and care"
              style={{
                width: "100%",
                borderRadius: "28px",
                boxShadow: "var(--shadow-card)",
                objectFit: "cover",
              }}
            />
            <div>
              <span className="eyebrow">About Our Clinic</span>
              <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.3rem)" }}>
                Expert Orthodontic &amp; Family Dental Care
              </h2>
              <p>{DOCTOR_INFO.bio}</p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "12px",
                  margin: "22px 0 26px",
                }}
              >
                {WHY_CHOOSE.slice(0, 4).map((w) => (
                  <div
                    key={w.title}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      fontWeight: 600,
                      fontSize: "0.92rem",
                      color: "var(--navy)",
                    }}
                  >
                    <CheckCircle2 size={18} color="#2688CC" style={{ flexShrink: 0 }} />
                    <span>{w.title}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link to="/aboutus" className="btn btn-navy">
                  About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Neutral Clinic Showcase Area (No fabricated before/afters) */}
      <section className="section section-pale">
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "660px", margin: "0 auto 36px" }}>
            <span className="eyebrow">Clinic Environment</span>
            <h2 style={{ fontSize: "clamp(1.75rem, 3vw, 2.3rem)" }}>
              Designed for Comfort, Hygiene &amp; Zero Waiting
            </h2>
            <p>
              Our spacious clinic in Hasthampatti features multiple dental
              chairs, an intraoral digital scanner, and strict 100%
              sterilization protocols.
            </p>
          </div>
          <div className="grid-3">
            <div className="card">
              <h3 style={{ fontSize: "1.15rem" }}>Multiple Dental Chairs</h3>
              <p style={{ margin: 0, fontSize: "0.93rem" }}>
                Spacious, modern operatories designed for faster appointments
                and minimal waiting time.
              </p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: "1.15rem" }}>Digital Intraoral Scanner</h3>
              <p style={{ margin: 0, fontSize: "0.93rem" }}>
                Comfortable 3D digital impressions for aligners, crowns, and
                bridges—without messy moulds.
              </p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: "1.15rem" }}>Open 7 Days a Week</h3>
              <p style={{ margin: 0, fontSize: "0.93rem" }}>
                <Clock size={14} style={{ verticalAlign: "middle", marginRight: 6 }} />
                Mon–Thu &amp; Sat: 10 AM–8 PM • Fri: 8 AM–8 PM • Sun: 10 AM–3 PM
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Dark Navy Curved Contact / Appointment Section */}
      <ContactCtaBanner />
    </>
  );
}
