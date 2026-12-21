import { Link } from "react-router-dom";
import { Home, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="section">
      <div
        className="container"
        style={{ textAlign: "center", maxWidth: "600px", padding: "40px 24px" }}
      >
        <span className="eyebrow eyebrow-gold">404 • Page Not Found</span>
        <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>
          Oops! We couldn&apos;t find that page.
        </h1>
        <p style={{ marginBottom: "28px" }}>
          The page you are looking for may have moved or does not exist. Let&apos;s
          get you back to Dr. Avanthika&apos;s Dentistry.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
          <Link to="/" className="btn btn-primary">
            <Home size={18} />
            Back to Home
          </Link>
          <Link to="/services" className="btn btn-outline">
            View Services <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
