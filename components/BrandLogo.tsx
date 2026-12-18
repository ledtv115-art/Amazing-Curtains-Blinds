import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Architectural Drapery Monogram */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.25"
          y="1.25"
          width="37.5"
          height="37.5"
          rx="2"
          stroke={isLight ? "#C6AD86" : "#34443C"}
          strokeWidth="1.2"
        />
        <line
          x1="7"
          y1="9"
          x2="33"
          y2="9"
          stroke={isLight ? "#C6AD86" : "#C6AD86"}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M10 9C10 19 11.5 25 9.5 31"
          stroke={isLight ? "#F4EFE6" : "#34443C"}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M15.5 9C15.5 18 14 24 12.5 31"
          stroke={isLight ? "#C6AD86" : "#A69A89"}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M30 9C30 19 28.5 25 30.5 31"
          stroke={isLight ? "#F4EFE6" : "#34443C"}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M24.5 9C24.5 18 26 24 27.5 31"
          stroke={isLight ? "#C6AD86" : "#A69A89"}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-[20px] sm:text-[22px] font-semibold tracking-[0.12em] uppercase ${
            isLight ? "text-ivory" : "text-sage"
          }`}
        >
          Amazing
        </span>
        <span
          className={`font-nav text-[9px] sm:text-[10px] font-medium tracking-[0.26em] uppercase mt-1 ${
            isLight ? "text-champagne" : "text-taupe"
          }`}
        >
          Curtains &amp; Blinds
        </span>
      </div>
    </div>
  );
}
