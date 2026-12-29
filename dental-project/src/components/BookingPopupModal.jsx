import { useState, useEffect } from "react";
import { X } from "lucide-react";
import AppointmentForm from "./AppointmentForm";

export default function BookingPopupModal() {
  const [open, setOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setOpen(true);
    }, 10000);
    const handleOpen = (e) => {
      if (e?.detail?.service) {
        setDefaultService(e.detail.service);
      }
      setOpen(true);
    };
    window.addEventListener("open-booking-modal", handleOpen);
    return () => {
      clearTimeout(initialTimer);
      window.removeEventListener("open-booking-modal", handleOpen);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book an Appointment"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backgroundColor: "rgba(18, 63, 96, 0.55)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        className="card page-transition"
        style={{
          width: "100%",
          maxWidth: "520px",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          backgroundColor: "var(--cream)",
          padding: "28px",
        }}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close booking form"
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            width: "34px",
            height: "34px",
            borderRadius: "9999px",
            border: "1px solid rgba(18, 63, 96, 0.16)",
            backgroundColor: "var(--white)",
            color: "var(--navy)",
            display: "grid",
            placeItems: "center",
            cursor: "pointer",
          }}
        >
          <X size={18} />
        </button>

        <h2 style={{ fontSize: "1.45rem", marginBottom: "14px", paddingRight: "32px" }}>
          Book an Appointment
        </h2>

        <AppointmentForm defaultService={defaultService} />

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="btn btn-outline"
          style={{ width: "100%", marginTop: "10px" }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
