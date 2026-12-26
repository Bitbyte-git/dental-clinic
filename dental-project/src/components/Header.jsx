import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { CLINIC } from "../data/clinicData";
import logoImg from "../assets/Logo.png";
import "./Header.css";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/aboutus" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contactus" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={() => setOpen(false)}>
          <img
            src={logoImg}
            alt={CLINIC.name}
            style={{
              height: "44px",
              width: "auto",
              objectFit: "contain",
            }}
          />
          <span className="brand-text">
            <span className="brand-name">{CLINIC.name}</span>
            <span className="brand-sub">Hasthampatti, Salem</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a href={CLINIC.phoneHref} className="header-phone" aria-label="Call clinic">
            <Phone size={16} />
            <span>{CLINIC.phoneDisplay}</span>
          </a>
          <Link
            to="/contactus"
            className="btn btn-primary header-cta header-cta-animated"
            onMouseEnter={() => window.dispatchEvent(new CustomEvent("open-booking-modal"))}
          >
            <Calendar size={16} />
            <span>Book Visit</span>
          </Link>
          <a
            href={CLINIC.phoneHref}
            className="mobile-phone-icon"
            aria-label="Call clinic"
          >
            <Phone size={20} />
          </a>
          <button
            type="button"
            className="mobile-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `mobile-link ${isActive ? "mobile-link-active" : ""}`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mobile-drawer-cta">
              <a href={CLINIC.phoneHref} className="btn btn-outline">
                <Phone size={16} /> Call {CLINIC.phoneDisplay}
              </a>
              <a
                href={CLINIC.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <Calendar size={16} /> Book via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
