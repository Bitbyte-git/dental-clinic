import { FAQS } from "../data/clinicData";
import { Breadcrumbs, FaqAccordion, ContactCtaBanner } from "../components/SharedSections";

export default function FaqPage() {
  return (
    <>
      <section className="section">
        <div className="container" style={{ maxWidth: "860px" }}>
          <Breadcrumbs items={[{ label: "FAQ" }]} />
          <span className="eyebrow">Patient Guide</span>
          <h1 style={{ fontSize: "clamp(2rem, 3.6vw, 2.8rem)" }}>
            Frequently Asked Questions
          </h1>
          <p style={{ marginBottom: "28px" }}>
            Find quick answers about our clinic location, hours, Invisalign &amp;
            braces, and digital scanning in Hasthampatti, Salem.
          </p>
          <FaqAccordion items={FAQS} />
        </div>
      </section>
      <ContactCtaBanner />
    </>
  );
}
