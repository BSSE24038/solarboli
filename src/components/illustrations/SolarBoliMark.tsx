import * as React from "react";
import { cn } from "@/lib/utils";

interface SolarBoliMarkProps {
  className?: string;
  size?: number;
}

/** Custom geometric sun-over-rooftop mark in forest/solar green and sun gold. */
export function SolarBoliMark({ className, size = 28 }: SolarBoliMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {/* Horizon / flat Lahore rooftop rule */}
      <line
        x1="3"
        y1="23"
        x2="29"
        y2="23"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      {/* Angled solar array silhouette */}
      <path
        d="M6 23L9.5 18.5H16.5L13 23"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Sun arc & disc in warm sun gold */}
      <path
        d="M17.5 23C17.5 19.4101 20.4101 16.5 24 16.5C25.3 16.5 26.5 16.88 27.5 17.54"
        stroke="#D9A441"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="22" cy="11.5" r="3.25" fill="#D9A441" />
      {/* Minimal editorial sun rays */}
      <line x1="22" y1="5" x2="22" y2="6.6" stroke="#D9A441" strokeWidth="1.35" strokeLinecap="round" />
      <line x1="27.2" y1="7.2" x2="26.1" y2="8.3" stroke="#D9A441" strokeWidth="1.35" strokeLinecap="round" />
      <line x1="16.8" y1="7.2" x2="17.9" y2="8.3" stroke="#D9A441" strokeWidth="1.35" strokeLinecap="round" />
      {/* Rooftop parapet tick */}
      <line
        x1="5"
        y1="26.5"
        x2="27"
        y2="26.5"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.1"
      />
    </svg>
  );
}
