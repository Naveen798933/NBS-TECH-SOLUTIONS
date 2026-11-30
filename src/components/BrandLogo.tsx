// src/components/BrandLogo.tsx
import React, { useId } from "react";

type BrandLogoProps = {
  showWordmark?: boolean;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

/**
 * Transparent vector brand mark for NBS Tech Solutions that adapts to both dark and light themes.
 */
export default function BrandLogo({
  showWordmark = true,
  showTagline = true,
  size = "md",
  className = "",
}: BrandLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradMain = `nbs-grad-${uid}`;
  const gradLeaf = `nbs-leaf-${uid}`;

  const iconHeight = size === "sm" ? "h-7" : size === "lg" ? "h-10" : "h-8";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Vector NBS Ribbon + BS Monogram */}
      <svg
        viewBox="0 0 118 46"
        className={`${iconHeight} w-auto shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradMain} x1="4" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D56E8" />
            <stop offset="55%" stopColor="#2E6BFF" />
            <stop offset="100%" stopColor="#00D2FF" />
          </linearGradient>
          <linearGradient id={gradLeaf} x1="28" y1="2" x2="45" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2E6BFF" />
            <stop offset="60%" stopColor="#00D2FF" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>

        {/* Ribbon N left pillar */}
        <path
          d="M5 14C5 10.5 8 8 11.5 9.5L26 22V39.5C26 41.2 24 42.2 22.6 41.1L14 34V39.5C14 41.4 12.4 43 10.5 43H8.5C6.6 43 5 41.4 5 39.5V14Z"
          fill="#0F3DA8"
        />
        {/* Ribbon N diagonal stroke */}
        <path
          d="M5.5 13.5C5.5 10.2 9.4 8.4 12 10.5L36.5 34.5C39.2 37.1 37.4 41.8 33.6 41.8C31.7 41.8 29.9 41 28.6 39.7L7.1 17.9C6.1 16.8 5.5 15.2 5.5 13.5Z"
          fill={`url(#${gradMain})`}
        />
        {/* Leaf accent */}
        <path
          d="M28.5 19.5C27 11.5 33 5 43.5 3.5C44.5 13.5 38.5 20 31.2 23.2L28.5 19.5Z"
          fill={`url(#${gradLeaf})`}
        />

        {/* Stylized BS letters */}
        <text
          x="43"
          y="39"
          fill="currentColor"
          className="text-[var(--text-primary)]"
          fontFamily="var(--font-display), system-ui, sans-serif"
          fontWeight="800"
          fontSize="32"
          letterSpacing="-1.5"
        >
          BS
        </text>

        {/* Pixel spark squares */}
        <rect x="94" y="6" width="8.5" height="8.5" rx="2" fill={`url(#${gradMain})`} />
        <rect x="105" y="1.5" width="6" height="6" rx="1.5" fill={`url(#${gradLeaf})`} />
      </svg>

      {showWordmark && (
        <span className="flex flex-col text-left leading-none">
          <span className="font-display text-xs sm:text-sm font-extrabold tracking-tight text-[var(--text-primary)]">
            TECH SOLUTIONS
          </span>
          {showTagline && (
            <span className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)] mt-1">
              Innovate &bull; Develop &bull; Grow
            </span>
          )}
        </span>
      )}
    </span>
  );
}
