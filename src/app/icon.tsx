import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: "4px",
        }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line x1="3" y1="23" x2="29" y2="23" stroke="#F6F3EC" strokeWidth="2" />
          <path d="M6 23L9.5 18.5H16.5L13 23" stroke="#F6F3EC" strokeWidth="1.7" />
          <circle cx="22" cy="12" r="3.8" fill="#D9A441" />
        </svg>
      </div>
    ),
    size,
  );
}
