import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F3EC",
          color: "#1F3A33",
          padding: "64px 72px",
          border: "16px solid #1F3A33",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "2px solid rgba(31, 58, 51, 0.2)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <line x1="3" y1="23" x2="29" y2="23" stroke="#1F3A33" strokeWidth="1.6" />
              <path d="M6 23L9.5 18.5H16.5L13 23" stroke="#1F3A33" strokeWidth="1.4" />
              <path d="M17.5 23C17.5 19.4101 20.4101 16.5 24 16.5C25.3 16.5 26.5 16.88 27.5 17.54" stroke="#D9A441" strokeWidth="1.6" />
              <circle cx="22" cy="11.5" r="3.4" fill="#D9A441" />
            </svg>
            <span style={{ fontSize: "38px", letterSpacing: "-0.02em" }}>
              SolarBoli
            </span>
          </div>

          <span
            style={{
              fontFamily: "monospace",
              fontSize: "20px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#4A524D",
            }}
          >
            Pilot opening in Lahore
          </span>
        </div>

        {/* Center editorial headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "88px",
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "#1F3A33",
            }}
          >
            One request.
          </div>
          <div
            style={{
              fontSize: "88px",
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "#1F3A33",
            }}
          >
            Comparable solar offers.
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid rgba(31, 58, 51, 0.2)",
            paddingTop: "20px",
            fontFamily: "sans-serif",
            fontSize: "22px",
            color: "#4A524D",
          }}
        >
          <span>Up to 3 verified installers · Standard offer format</span>
          <span style={{ fontFamily: "monospace", color: "#1F3A33" }}>
            solarboli.pk
          </span>
        </div>
      </div>
    ),
    size,
  );
}
