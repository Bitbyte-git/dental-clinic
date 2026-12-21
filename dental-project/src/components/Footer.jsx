import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Camera, ExternalLink } from "lucide-react";
import { CLINIC, SERVICES } from "../data/clinicData";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <div className="footer-brand">
            <span className="footer-brand-title">{CLINIC.name}</span>
            <p className="footer-desc">
              A modern, spacious multispeciality dental clinic in Hasthampatti,
              Salem—designed for gentle, precise, and stress-free dental care for
              all age groups.
            </p>
          </div>
          <div className="footer-socials">
            <a
              href={CLINIC.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="footer-pill"
            >
              <Camera size={16} />
              <span>@dr.avanthika_dentistry</span>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/aboutus">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contactus">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Popular Services</h4>
          <ul className="footer-links">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link to={s.path}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Visit &amp; Hours</h4>
          <div className="footer-contact-list">
            <a
              href={CLINIC.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="footer-contact-item"
            >
              <MapPin size={18} />
              <span>
                {CLINIC.address} <ExternalLink size={12} />
              </span>
            </a>
            <a href={CLINIC.phoneHref} className="footer-contact-item">
              <Phone size={18} />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
            <div className="footer-contact-item">
              <Clock size={18} />
              <div>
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

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} {CLINIC.name}. All rights reserved.
          </span>
          <span>Hasthampatti, Salem, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
