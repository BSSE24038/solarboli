import * as React from "react";
import type { HowItWorksVisualId } from "@/content/how-it-works";

interface HowItWorksVisualProps {
  visualId: HowItWorksVisualId;
}

/** Custom 1.5px line-art SVG visuals for each of the 6 How-It-Works steps. */
export function HowItWorksVisual({ visualId }: HowItWorksVisualProps) {
  switch (visualId) {
    case "buyer-posts":
      return (
        <svg
          viewBox="0 0 420 280"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of a structured one-page homeowner solar request form with checked fields"
        >
          {/* Form sheet */}
          <rect
            x="92"
            y="26"
            width="236"
            height="228"
            rx="4"
            fill="#0F1F1B"
            stroke="#72BAA5"
            strokeWidth="1.5"
          />
          <line x1="92" y1="58" x2="328" y2="58" stroke="#72BAA5" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="114" y="38" width="96" height="8" rx="1.5" fill="#72BAA5" fillOpacity="0.45" />
          <circle cx="304" cy="42" r="4.5" fill="#D9A441" />

          {/* Four structured fields with ticking checkmarks */}
          {[0, 1, 2, 3].map((row) => {
            const y = 80 + row * 40;
            return (
              <g key={row}>
                <rect
                  x="114"
                  y={y}
                  width="20"
                  height="20"
                  rx="2"
                  fill="#3E7D6B"
                  fillOpacity="0.22"
                  stroke="#D9A441"
                  strokeWidth="1.5"
                />
                <path
                  d={`M${119} ${y + 10} L${123} ${y + 14} L${130} ${y + 6}`}
                  fill="none"
                  stroke="#D9A441"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="148"
                  y1={y + 6}
                  x2={row % 2 === 0 ? 276 : 246}
                  y2={y + 6}
                  stroke="#F6F3EC"
                  strokeOpacity="0.82"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line
                  x1="148"
                  y1={y + 16}
                  x2="218"
                  y2={y + 16}
                  stroke="#72BAA5"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </svg>
      );

    case "we-verify":
      return (
        <svg
          viewBox="0 0 420 280"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of a phone screen with a WhatsApp verification check"
        >
          {/* Smartphone frame */}
          <rect
            x="145"
            y="24"
            width="130"
            height="232"
            rx="12"
            fill="#0F1F1B"
            stroke="#72BAA5"
            strokeWidth="1.5"
          />
          <line x1="194" y1="38" x2="226" y2="38" stroke="#72BAA5" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="145" y1="52" x2="275" y2="52" stroke="#72BAA5" strokeOpacity="0.35" strokeWidth="1.5" />

          {/* Incoming chat bubble */}
          <rect
            x="160"
            y="72"
            width="86"
            height="36"
            rx="4"
            fill="#3E7D6B"
            fillOpacity="0.2"
            stroke="#72BAA5"
            strokeWidth="1.5"
          />
          <line x1="170" y1="86" x2="230" y2="86" stroke="#F6F3EC" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="170" y1="96" x2="212" y2="96" stroke="#72BAA5" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />

          {/* Verified reply bubble with WhatsApp-style double tick */}
          <rect
            x="174"
            y="126"
            width="86"
            height="42"
            rx="4"
            fill="#3E7D6B"
            fillOpacity="0.28"
            stroke="#D9A441"
            strokeWidth="1.5"
          />
          <line x1="184" y1="141" x2="246" y2="141" stroke="#F6F3EC" strokeOpacity="0.9" strokeWidth="1.5" strokeLinecap="round" />
          {/* Double check mark */}
          <path
            d="M228 156 L232 160 L240 151 M235 156 L239 160 L247 151"
            fill="none"
            stroke="#D9A441"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Verified seal at bottom */}
          <circle cx="210" cy="210" r="20" fill="#D9A441" fillOpacity="0.16" stroke="#D9A441" strokeWidth="1.5" />
          <path
            d="M202 210 L208 216 L219 204"
            fill="none"
            stroke="#D9A441"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "installers-unlock":
      return (
        <svg
          viewBox="0 0 420 280"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of three verified installer cards each receiving one credit coin, capped at three"
        >
          {[0, 1, 2].map((idx) => {
            const x = 32 + idx * 96;
            return (
              <g key={idx}>
                {/* Credit coin dropping above slot */}
                <circle
                  cx={x + 40}
                  cy="52"
                  r="15"
                  fill="#D9A441"
                  fillOpacity="0.22"
                  stroke="#D9A441"
                  strokeWidth="1.5"
                />
                <text
                  x={x + 40}
                  y="56"
                  textAnchor="middle"
                  fill="#D9A441"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  2K
                </text>
                <path
                  d={`M${x + 40} 72 V92 M${x + 35} 87 L${x + 40} 92 L${x + 45} 87`}
                  fill="none"
                  stroke="#D9A441"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Installer card */}
                <rect
                  x={x}
                  y="104"
                  width="80"
                  height="136"
                  rx="4"
                  fill="#0F1F1B"
                  stroke="#72BAA5"
                  strokeWidth="1.5"
                />
                <line x1={x + 12} y1="128" x2={x + 68} y2="128" stroke="#F6F3EC" strokeWidth="1.5" strokeLinecap="round" />
                <line x1={x + 12} y1="146" x2={x + 56} y2="146" stroke="#72BAA5" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
                <line x1={x + 12} y1="162" x2={x + 62} y2="162" stroke="#72BAA5" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" />
                <rect
                  x={x + 12}
                  y="198"
                  width="56"
                  height="24"
                  rx="2"
                  fill="#3E7D6B"
                  fillOpacity="0.25"
                  stroke="#D9A441"
                  strokeWidth="1.35"
                />
                <text
                  x={x + 40}
                  y="214"
                  textAnchor="middle"
                  fill="#F6F3EC"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {`#${idx + 1} / 3`}
                </text>
              </g>
            );
          })}

          {/* Locked 4th cap indicator */}
          <rect
            x="324"
            y="104"
            width="64"
            height="136"
            rx="4"
            fill="none"
            stroke="#72BAA5"
            strokeOpacity="0.35"
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          <line x1="340" y1="156" x2="372" y2="188" stroke="#B5483D" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="372" y1="156" x2="340" y2="188" stroke="#B5483D" strokeWidth="1.75" strokeLinecap="round" />
          <text
            x="356"
            y="214"
            textAnchor="middle"
            fill="#C4CEC7"
            fontSize="9"
            fontFamily="var(--font-mono)"
          >
            CAP: 3
          </text>
        </svg>
      );

    case "standard-offers":
      return (
        <svg
          viewBox="0 0 420 280"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of a standardized offer sheet with aligned fixed specification rows"
        >
          <rect
            x="56"
            y="24"
            width="308"
            height="232"
            rx="4"
            fill="#0F1F1B"
            stroke="#72BAA5"
            strokeWidth="1.5"
          />
          <rect x="74" y="40" width="130" height="9" rx="1.5" fill="#D9A441" fillOpacity="0.85" />
          <line x1="56" y1="62" x2="364" y2="62" stroke="#72BAA5" strokeOpacity="0.45" strokeWidth="1.5" />

          {[
            { label: "SIZE", valW: 92 },
            { label: "PANELS", valW: 118 },
            { label: "INVERTER", valW: 106 },
            { label: "PRICE", valW: 84 },
            { label: "NET BILL", valW: 72 },
            { label: "WARRANTY", valW: 124 },
          ].map((row, i) => {
            const y = 78 + i * 28;
            return (
              <g key={row.label}>
                <text
                  x="76"
                  y={y + 11}
                  fill="#72BAA5"
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {row.label}
                </text>
                <line
                  x1="158"
                  y1={y + 7}
                  x2={158 + row.valW}
                  y2={y + 7}
                  stroke="#F6F3EC"
                  strokeOpacity="0.85"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {i < 5 && (
                  <line
                    x1="74"
                    y1={y + 20}
                    x2="346"
                    y2={y + 20}
                    stroke="#72BAA5"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                )}
              </g>
            );
          })}
        </svg>
      );

    case "buyer-chooses":
      return (
        <svg
          viewBox="0 0 420 280"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of three comparable offer sheets side by side with one offer selected"
        >
          {[0, 1, 2].map((idx) => {
            const x = 36 + idx * 120;
            const selected = idx === 1;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={selected ? 34 : 50}
                  width="108"
                  height={selected ? 210 : 186}
                  rx="4"
                  fill={selected ? "#18332B" : "#0F1F1B"}
                  stroke={selected ? "#D9A441" : "#72BAA5"}
                  strokeOpacity={selected ? 1 : 0.55}
                  strokeWidth={selected ? 2 : 1.5}
                />
                <line
                  x1={x + 16}
                  y1={selected ? 64 : 74}
                  x2={x + 84}
                  y2={selected ? 64 : 74}
                  stroke="#F6F3EC"
                  strokeOpacity={selected ? 0.95 : 0.55}
                  strokeWidth="1.5"
                />
                {[0, 1, 2, 3].map((line) => (
                  <line
                    key={line}
                    x1={x + 16}
                    y1={(selected ? 96 : 102) + line * 22}
                    x2={x + (line % 2 === 0 ? 86 : 70)}
                    y2={(selected ? 96 : 102) + line * 22}
                    stroke="#72BAA5"
                    strokeOpacity={selected ? 0.85 : 0.4}
                    strokeWidth="1.5"
                  />
                ))}
                {selected && (
                  <g>
                    <circle cx={x + 54} cy="212" r="14" fill="#D9A441" />
                    <path
                      d={`M${x + 48} 212 L${x + 52} 216 L${x + 61} 207`}
                      fill="none"
                      stroke="#142822"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      );

    case "follow-up":
      return (
        <svg
          viewBox="0 0 420 280"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of a post-install rating and project signed confirmation prompt"
        >
          {/* Prompt card */}
          <rect
            x="64"
            y="38"
            width="292"
            height="204"
            rx="4"
            fill="#0F1F1B"
            stroke="#72BAA5"
            strokeWidth="1.5"
          />
          <text
            x="210"
            y="76"
            textAnchor="middle"
            fill="#F6F3EC"
            fontSize="13"
            fontFamily="var(--font-mono)"
          >
            PROJECT SIGNED?
          </text>

          {/* Yes / No pills */}
          <rect
            x="108"
            y="94"
            width="92"
            height="36"
            rx="3"
            fill="#3E7D6B"
            fillOpacity="0.28"
            stroke="#D9A441"
            strokeWidth="1.5"
          />
          <text
            x="154"
            y="116"
            textAnchor="middle"
            fill="#F6F3EC"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            YES
          </text>

          <rect
            x="220"
            y="94"
            width="92"
            height="36"
            rx="3"
            fill="none"
            stroke="#72BAA5"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <text
            x="266"
            y="116"
            textAnchor="middle"
            fill="#C4CEC7"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            NO
          </text>

          <line x1="92" y1="154" x2="328" y2="154" stroke="#72BAA5" strokeOpacity="0.3" strokeWidth="1" />

          {/* 5 star line-art rating */}
          {[0, 1, 2, 3, 4].map((starIdx) => {
            const cx = 114 + starIdx * 48;
            const cy = 192;
            const filled = starIdx < 4;
            return (
              <polygon
                key={starIdx}
                points={`${cx},${cy - 14} ${cx + 4},${cy - 5} ${cx + 14},${cy - 4} ${cx + 6},${cy + 3} ${cx + 8},${cy + 13} ${cx},${cy + 8} ${cx - 8},${cy + 13} ${cx - 6},${cy + 3} ${cx - 14},${cy - 4} ${cx - 4},${cy - 5}`}
                fill={filled ? "#D9A441" : "none"}
                fillOpacity={filled ? 0.25 : 0}
                stroke="#D9A441"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            );
          })}
        </svg>
      );
  }
}
