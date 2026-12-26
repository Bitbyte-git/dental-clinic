import { MapPin, Phone } from "lucide-react";
import { CLINIC } from "../data/clinicData";
import { InstagramIcon } from "./SharedSections";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-compact">
        <div className="footer-brand-inline">
          <span className="footer-brand-title">{CLINIC.name}</span>
          <span className="footer-sub">Hasthampatti, Salem</span>
        </div>

        <div className="footer-inline-contact">
          <a href={CLINIC.phoneHref} className="footer-pill">
            <Phone size={14} />
            <span>{CLINIC.phoneDisplay}</span>
          </a>
          <a
            href={CLINIC.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="footer-pill"
          >
            <MapPin size={14} />
            <span>Directions</span>
          </a>
          <a
            href={CLINIC.instagramHref}
            target="_blank"
            rel="noreferrer"
            className="footer-pill"
            aria-label="Instagram @dr.avanthika_dentistry"
          >
            <InstagramIcon size={14} />
            <span>@dr.avanthika_dentistry</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} Designed, Developed, Hosted and Maintained by{" "}
            <a
              href="https://bitbytetech.org"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--gold)", fontWeight: 600, whiteSpace: "nowrap" }}
            >
              Bit Byte Technologies
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
