import { Camera } from "lucide-react";
import { CLINIC } from "../data/clinicData";
import { Breadcrumbs, ContactCtaBanner } from "../components/SharedSections";

const GALLERY_HIGHLIGHTS = [
  {
    title: "Spacious Reception & Waiting Lounge",
    desc: "Designed for a calm, welcoming experience with minimal wait times.",
    bg: "var(--light-blue)",
  },
  {
    title: "Multiple Modern Dental Chairs",
    desc: "Equipped for multispeciality care and faster appointments.",
    bg: "var(--mint)",
  },
  {
    title: "Digital Intraoral Scanner",
    desc: "3D digital impressions for Invisalign, braces, and crowns—no messy moulds.",
    bg: "var(--pale-blue)",
  },
  {
    title: "100% Sterilization Zone",
    desc: "Strict hygiene and instrument sterilization protocols for your safety.",
    bg: "var(--coral)",
  },
];

export default function GalleryPage() {
  return (
    <>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <span className="eyebrow">Clinic Showcase</span>
          <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
            Inside {CLINIC.name}
          </h1>
          <p style={{ maxWidth: "660px" }}>
            Take a look at our clinic facilities in Hasthampatti, Salem. Authentic
            clinic updates and announcements are shared on our official Instagram
            page.
          </p>

          <div className="grid-2" style={{ marginTop: "28px" }}>
            {GALLERY_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="card"
                style={{
                  backgroundColor: item.bg,
                  minHeight: "190px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
              >
                <h2 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>
                  {item.title}
                </h2>
                <p style={{ margin: 0, fontSize: "0.95rem" }}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "32px" }}>
            <a
              href={CLINIC.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Camera size={18} />
              Follow @dr.avanthika_dentistry on Instagram
            </a>
          </div>
        </div>
      </section>
      <ContactCtaBanner />
    </>
  );
}
