import { useState, useRef, useEffect } from "react";
import { Calendar, Clock, MessageCircle, User, Phone, Stethoscope, ChevronDown } from "lucide-react";
import { SERVICES, EXTRA_SPECIALTIES } from "../data/clinicData";

const WEEKDAY_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 02:00 PM",
  "02:00 PM – 04:00 PM",
  "04:00 PM – 06:00 PM",
  "06:00 PM – 08:00 PM",
];

const SUNDAY_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 02:00 PM",
  "02:00 PM – 03:00 PM",
];

const ALL_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  ...EXTRA_SPECIALTIES,
];

export default function AppointmentForm({ defaultService = "" }) {
  const today = new Date().toISOString().split("T")[0];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(today);
  const isSunday = date ? new Date(`${date}T00:00:00`).getDay() === 0 : false;
  const availableSlots = isSunday ? SUNDAY_SLOTS : WEEKDAY_SLOTS;
  const [time, setTime] = useState(availableSlots[0]);
  const [service, setService] = useState(defaultService || ALL_SERVICE_OPTIONS[0]);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    if (!availableSlots.includes(time)) {
      setTime(availableSlots[0]);
    }
  }, [date, availableSlots, time]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServiceOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  useEffect(() => {
    if (!availableSlots.includes(time)) {
      setTime(availableSlots[0]);
    }
  }, [date, availableSlots, time]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      "Hello Dr. Avanthika's Dentistry, I would like to request an appointment:",
      `• Patient Name: ${name}`,
      `• Phone: ${phone}`,
      `• Service: ${service}`,
      `• Preferred Date: ${date}`,
      `• Preferred Time: ${time}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/919943314747?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "12px",
    border: "1px solid rgba(18, 63, 96, 0.18)",
    backgroundColor: "var(--white)",
    fontFamily: "var(--font-body)",
    fontSize: "0.94rem",
    color: "var(--navy)",
    outline: "none",
  };

  const labelStyle = {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.86rem",
    fontWeight: 700,
    color: "var(--navy)",
    marginBottom: "6px",
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div className="grid-2" style={{ gap: "12px" }}>
        <div>
          <label htmlFor="appt-name" style={labelStyle}>
            <User size={15} color="#2688CC" /> Patient Name *
          </label>
          <input
            id="appt-name"
            type="text"
            required
            pattern="[A-Za-z\s.]{2,}"
            title="Please enter letters only"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value.replace(/[^a-zA-Z\s.]/g, ""))}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="appt-phone" style={labelStyle}>
            <Phone size={15} color="#2688CC" /> Phone Number *
          </label>
          <input
            id="appt-phone"
            type="tel"
            inputMode="numeric"
            required
            pattern="\d{10}"
            title="Please enter a 10-digit mobile number"
            minLength={10}
            maxLength={10}
            placeholder="e.g. 9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            style={inputStyle}
          />
        </div>
      </div>

      <div ref={dropdownRef} style={{ position: "relative" }}>
        <label htmlFor="appt-service-btn" style={labelStyle}>
          <Stethoscope size={15} color="#2688CC" /> Select Service *
        </label>
        <button
          id="appt-service-btn"
          type="button"
          aria-expanded={serviceOpen}
          onClick={() => setServiceOpen((o) => !o)}
          style={{
            ...inputStyle,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span>{service}</span>
          <ChevronDown
            size={16}
            color="#123F60"
            style={{
              transform: serviceOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
            }}
          />
        </button>

        {serviceOpen && (
          <ul
            role="listbox"
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              marginTop: "6px",
              padding: "6px",
              listStyle: "none",
              backgroundColor: "var(--white)",
              border: "1px solid rgba(18, 63, 96, 0.16)",
              borderRadius: "14px",
              boxShadow: "var(--shadow-card)",
              maxHeight: "220px",
              overflowY: "auto",
              zIndex: 30,
            }}
          >
            {ALL_SERVICE_OPTIONS.map((opt) => {
              const selected = opt === service;
              return (
                <li key={opt}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setService(opt);
                      setServiceOpen(false);
                    }}
                    style={{
                      width: "100%",
                      textAlign: "left",
                      padding: "9px 12px",
                      borderRadius: "10px",
                      border: "none",
                      backgroundColor: selected ? "var(--light-blue)" : "transparent",
                      color: "var(--navy)",
                      fontFamily: "var(--font-body)",
                      fontWeight: selected ? 700 : 500,
                      fontSize: "0.92rem",
                      cursor: "pointer",
                    }}
                  >
                    {opt}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="grid-2" style={{ gap: "12px" }}>
        <div>
          <label htmlFor="appt-date" style={labelStyle}>
            <Calendar size={15} color="#2688CC" /> Preferred Date *
          </label>
          <input
            id="appt-date"
            type="date"
            required
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="appt-time" style={labelStyle}>
            <Clock size={15} color="#2688CC" /> Preferred Time *
          </label>
          <select
            id="appt-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={inputStyle}
          >
            {availableSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="appt-notes" style={labelStyle}>
          Additional Notes (Optional)
        </label>
        <textarea
          id="appt-notes"
          rows={2}
          placeholder="Any specific concern or preferred doctor note..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>

      <button type="submit" className="btn btn-primary" style={{ marginTop: "4px" }}>
        <MessageCircle size={18} />
        Request Appointment via WhatsApp
      </button>
    </form>
  );
}
