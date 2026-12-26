import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { FloatingWhatsApp } from "./components/SharedSections";
import BookingPopupModal from "./components/BookingPopupModal";
import { SERVICES } from "./data/clinicData";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import FaqPage from "./pages/FaqPage";
import NotFoundPage from "./pages/NotFoundPage";

const PAGE_SEO = {
  "/": {
    title: "Dentist in Salem | Dr. Avanthika's Dentistry",
    description:
      "Looking for a dental clinic in Salem? Visit Dr. Avanthika's Dentistry for personalised dental care, general dentistry, cosmetic treatments and clear aligner consultations. Contact us for an appointment.",
    keywords:
      "Dental clinic in Salem, Dentist in Salem, Best dentist in Salem, Dental clinic in Hasthampatti, Dentist near Hasthampatti, Dental care in Salem",
  },
  "/aboutus": {
    title: "About Dr. Avanthika | Dental Clinic in Salem",
    description:
      "Get to know Dr. Avanthika and learn about her professional background, dental experience and approach to providing personalised dental care in Salem.",
    keywords:
      "Dr. Avanthika dentist Salem, Dentist in Hasthampatti, Experienced dentist in Salem, Dental doctor in Salem, Dr. Avanthika's Dentistry",
  },
  "/services": {
    title: "Dental Services in Salem | Dr. Avanthika's Dentistry",
    description:
      "Explore dental services at Dr. Avanthika's Dentistry in Salem, including general dentistry, Invisalign consultations, clear aligners, cosmetic dentistry, root canal and preventive dental care.",
    keywords:
      "Dental services in Salem, Dental treatments in Salem, Invisalign treatment Salem, Cosmetic dentistry Salem, Root canal treatment Salem, Dental care Hasthampatti",
  },
  "/contactus": {
    title: "Contact Dr. Avanthika's Dentistry | Salem",
    description:
      "Contact Dr. Avanthika's Dentistry in Hasthampatti, Salem, for dental consultations and appointments. Call +91 99433 14747 to enquire or plan your visit.",
    keywords:
      "Dental clinic in Hasthampatti, Dentist near me Salem, Dentist in Hasthampatti, Dental clinic near Hasthampatti, Dental clinic in Salem",
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const seo = PAGE_SEO[pathname] || PAGE_SEO["/"];
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", seo.description);
    const kwEl = document.querySelector('meta[name="keywords"]');
    if (kwEl) kwEl.setAttribute("content", seo.keywords);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) {
      canonEl.setAttribute(
        "href",
        `https://www.dravanthikasdentistry.in${pathname === "/" ? "/" : pathname}`
      );
    }
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-transition">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aboutus" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        {SERVICES.map((service) => (
          <Route
            key={service.slug}
            path={service.path}
            element={<ServiceDetailPage slug={service.slug} />}
          />
        ))}
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contactus" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header />
        <main style={{ flex: 1 }}>
          <AnimatedRoutes />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <BookingPopupModal />
      </div>
    </BrowserRouter>
  );
}
