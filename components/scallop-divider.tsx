"use client";

import React from "react";

interface ScallopDividerProps {
  color: string;
  bgColor?: string;
  flip?: boolean;
  className?: string;
  height?: number;
}

// Organic, non-uniform cloud wave perimeter spanning 1440px with 21 varied lobes
// Hand-crafted with varying widths (40px-106px), varying depths (24px-37px), and undulating cusps (10px-15px)
const ORGANIC_CLOUD_PATH =
  "M 0 0 L 0 12 C 15.8 30.0, 56.2 30.0, 72.0 12 C 82.1 36.0, 107.9 36.0, 118.0 14 C 137.4 24.0, 186.6 24.0, 206.0 10 C 218.3 32.0, 249.7 32.0, 262.0 13 C 283.6 26.0, 338.4 26.0, 360.0 11 C 370.6 35.0, 397.4 35.0, 408.0 15 C 426.0 25.0, 472.0 25.0, 490.0 12 C 503.6 34.0, 538.4 34.0, 552.0 14 C 572.7 27.0, 625.3 27.0, 646.0 10 C 655.2 36.0, 678.8 36.0, 688.0 13 C 704.7 28.0, 747.3 28.0, 764.0 11 C 775.9 33.0, 806.1 33.0, 818.0 15 C 841.3 24.0, 900.7 24.0, 924.0 10 C 934.6 35.0, 961.4 35.0, 972.0 14 C 990.5 26.0, 1037.5 26.0, 1056.0 12 C 1065.7 37.0, 1090.3 37.0, 1100.0 13 C 1115.4 29.0, 1154.6 29.0, 1170.0 11 C 1191.1 25.0, 1244.9 25.0, 1266.0 12 C 1278.8 33.0, 1311.2 33.0, 1324.0 14 C 1340.7 26.0, 1383.3 26.0, 1400.0 11 C 1408.8 31.0, 1431.2 31.0, 1440.0 12 L 1440 0 Z";

export function ScallopDivider({
  color,
  bgColor,
  flip = false,
  className = "",
  height = 36,
}: ScallopDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none relative z-10 ${
        flip ? "rotate-180 -mt-[1px]" : "-mb-[1px]"
      } ${className}`}
      style={{ height: `${height}px` }}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full block"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {bgColor && <rect width="1440" height="40" fill={bgColor} />}
        <path d={ORGANIC_CLOUD_PATH} fill={color} />
      </svg>
    </div>
  );
}
