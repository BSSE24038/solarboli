import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1F3A33",
          borderRadius: "36px",
        }}
      >
        <svg
          width="132"
          height="132"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="3" y1="23" x2="29" y2="23" stroke="#F6F3EC" strokeWidth="1.8" />
          <path d="M6 23L9.5 18.5H16.5L13 23" stroke="#F6F3EC" strokeWidth="1.6" />
          <path
            d="M17.5 23C17.5 19.4101 20.4101 16.5 24 16.5C25.3 16.5 26.5 16.88 27.5 17.54"
            stroke="#D9A441"
            strokeWidth="1.8"
          />
          <circle cx="22" cy="11.5" r="3.5" fill="#D9A441" />
        </svg>
      </div>
    ),
    size,
  );
}
