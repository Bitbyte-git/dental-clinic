import { useState } from "react";
import { Calendar, Clock, MessageCircle, User, Phone, Stethoscope } from "lucide-react";
import { SERVICES, EXTRA_SPECIALTIES } from "../data/clinicData";

const TIME_SLOTS = [
  "08:00 AM – 10:00 AM (Fri only)",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 02:00 PM",
  "02:00 PM – 04:00 PM",
  "04:00 PM – 06:00 PM",
  "06:00 PM – 08:00 PM (Mon–Sat)",
];

const ALL_SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  ...EXTRA_SPECIALTIES,
];

export default function AppointmentForm({ defaultService = "" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [service, setService] = useState(defaultService || ALL_SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState("");

  const today = new Date().toISOString().split("T")[0];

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
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            required
            placeholder="e.g. 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={inputStyle}
          />
        </div>
      </div>

      <div>
        <label htmlFor="appt-service" style={labelStyle}>
          <Stethoscope size={15} color="#2688CC" /> Select Service *
        </label>
        <select
          id="appt-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          style={inputStyle}
        >
          {ALL_SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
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
            {TIME_SLOTS.map((slot) => (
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
