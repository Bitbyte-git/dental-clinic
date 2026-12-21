export function HeroDentalIllustration() {
  return (
    <svg
      viewBox="0 0 480 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Friendly dental care illustration"
      style={{ width: "100%", height: "auto", maxWidth: "480px" }}
    >
      <circle cx="245" cy="215" r="175" fill="#DFF1F7" />
      <circle cx="115" cy="110" r="36" fill="#BCEBD9" opacity="0.8" />
      <circle cx="385" cy="315" r="28" fill="#F7C7CB" opacity="0.85" />
      <circle cx="375" cy="105" r="16" fill="#F5BD35" />

      {/* Tooth character */}
      <path
        d="M175 118C142 118 120 144 120 180C120 226 146 312 178 312C197 312 206 264 240 264C274 264 283 312 302 312C334 312 360 226 360 180C360 144 338 118 305 118C279 118 261 132 240 132C219 132 201 118 175 118Z"
        fill="#FFFFFF"
        stroke="#123F60"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* Friendly eyes */}
      <circle cx="208" cy="188" r="8" fill="#123F60" />
      <circle cx="272" cy="188" r="8" fill="#123F60" />
      <circle cx="211" cy="185" r="2.5" fill="#FFFFFF" />
      <circle cx="275" cy="185" r="2.5" fill="#FFFFFF" />
      {/* Rosy cheeks */}
      <ellipse cx="186" cy="206" rx="12" ry="7" fill="#F7C7CB" />
      <ellipse cx="294" cy="206" rx="12" ry="7" fill="#F7C7CB" />
      {/* Happy smile */}
      <path
        d="M214 212C223 228 257 228 266 212"
        stroke="#2688CC"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Sparkle stars */}
      <path
        d="M126 248L131 260L143 265L131 270L126 282L121 270L109 265L121 260L126 248Z"
        fill="#F5BD35"
      />
      <path
        d="M352 162L356 171L365 175L356 179L352 188L348 179L339 175L348 171L352 162Z"
        fill="#2688CC"
      />

      {/* Floating badge */}
      <rect
        x="262"
        y="300"
        width="176"
        height="64"
        rx="20"
        fill="#FFFFFF"
        stroke="#DFF1F7"
        strokeWidth="3"
      />
      <circle cx="294" cy="332" r="16" fill="#BCEBD9" />
      <path
        d="M287 332L292 337L302 327"
        stroke="#123F60"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="320"
        y="328"
        fill="#123F60"
        fontSize="13"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        4,000+ Cases
      </text>
      <text
        x="320"
        y="346"
        fill="#2688CC"
        fontSize="11"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        10+ Yrs Experience
      </text>
    </svg>
  );
}

export function ClinicVisualCard({ title = "Modern Multispeciality Care", subtitle = "Digital Intraoral Scanning • 100% Sterilization" }) {
  return (
    <div
      style={{
        background: "linear-gradient(145deg, #DFF1F7 0%, #EAF6F8 100%)",
        borderRadius: "28px",
        padding: "32px",
        border: "2px solid #FFFFFF",
        boxShadow: "var(--shadow-card)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "16px",
      }}
    >
      <svg width="160" height="140" viewBox="0 0 160 140" fill="none">
        <rect x="20" y="22" width="120" height="96" rx="22" fill="#FFFFFF" />
        <rect x="34" y="38" width="92" height="14" rx="7" fill="#DFF1F7" />
        <rect x="34" y="62" width="60" height="10" rx="5" fill="#BCEBD9" />
        <rect x="34" y="80" width="76" height="10" rx="5" fill="#EAF6F8" />
        <circle cx="118" cy="96" r="18" fill="#2688CC" />
        <path
          d="M111 96L116 101L126 91"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div>
        <h3 style={{ marginBottom: "6px", fontSize: "1.25rem" }}>{title}</h3>
        <p style={{ margin: 0, fontSize: "0.94rem", color: "#183449" }}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}
