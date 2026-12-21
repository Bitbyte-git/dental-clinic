import { CLINIC } from "../data/clinicData";
import { Breadcrumbs, ContactCtaBanner, InstagramIcon } from "../components/SharedSections";
import hospital1 from "../assets/hospital-gallery/hospital-1.png";
import hospital2 from "../assets/hospital-gallery/hospital-2.png";
import hospital3 from "../assets/hospital-gallery/hospital-3.png";
import pg1 from "../assets/patients-gallery/PG-1.png";
import pg2 from "../assets/patients-gallery/PG-2.png";
import pg3 from "../assets/patients-gallery/PG-3.png";
import pg4 from "../assets/patients-gallery/PG-4.png";

const PATIENT_IMAGES = [
  { src: pg1, alt: "Dr. Avanthika's Dentistry — Happy Patient Smile 1" },
  { src: pg2, alt: "Dr. Avanthika's Dentistry — Happy Patient Smile 2" },
  { src: pg3, alt: "Dr. Avanthika's Dentistry — Happy Patient Smile 3" },
  { src: pg4, alt: "Dr. Avanthika's Dentistry — Happy Patient Smile 4" },
];

const HOSPITAL_IMAGES = [
  {
    src: hospital1,
    alt: "Dr. Avanthika's Dentistry — Clinic Interior 1",
    caption: "Spacious & Modern Operatory",
  },
  {
    src: hospital2,
    alt: "Dr. Avanthika's Dentistry — Clinic Interior 2",
    caption: "Advanced Dental Equipment",
  },
  {
    src: hospital3,
    alt: "Dr. Avanthika's Dentistry — Clinic Interior 3",
    caption: "Welcoming Patient Care Area",
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="section" style={{ paddingBottom: "40px" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <span className="eyebrow">Clinic Showcase</span>
          <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
            Inside {CLINIC.name}
          </h1>
          <p style={{ maxWidth: "660px", marginBottom: "36px" }}>
            Explore our modern, spacious multispeciality dental clinic in
            Hasthampatti, Salem.
          </p>

          {/* Section 1: Hospital Gallery */}
          <div style={{ marginBottom: "56px" }}>
            <h2 style={{ fontSize: "1.65rem", marginBottom: "18px" }}>
              Hospital Gallery
            </h2>
            <div className="grid-3">
              {HOSPITAL_IMAGES.map((img) => (
                <div
                  key={img.caption}
                  className="card"
                  style={{ padding: "14px", overflow: "hidden" }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    style={{
                      width: "100%",
                      height: "260px",
                      objectFit: "cover",
                      borderRadius: "18px",
                    }}
                  />
                  <p
                    style={{
                      margin: "12px 6px 4px",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      color: "var(--navy)",
                    }}
                  >
                    {img.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Patients Gallery */}
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                marginBottom: "18px",
              }}
            >
              <div>
                <h2 style={{ fontSize: "1.65rem", marginBottom: "4px" }}>
                  Patients Gallery
                </h2>
                <p style={{ margin: 0, fontSize: "0.95rem" }}>
                  Authentic, consented patient smiles from {CLINIC.name}.
                </p>
              </div>
              <a
                href={CLINIC.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <InstagramIcon size={18} />
                @dr.avanthika_dentistry
              </a>
            </div>

            <div className="grid-4">
              {PATIENT_IMAGES.map((img) => (
                <div
                  key={img.alt}
                  className="card"
                  style={{ padding: "12px", overflow: "hidden" }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    style={{
                      width: "100%",
                      height: "240px",
                      objectFit: "cover",
                      borderRadius: "16px",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ContactCtaBanner />
    </>
  );
}
