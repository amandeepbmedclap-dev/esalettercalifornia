"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";

interface DeckleCardProps {
  children: React.ReactNode;
  bgColor?: string;
  borderColor?: string;
  strokeWidth?: number;
  className?: string;
}

function generateDecklePath(width: number, height: number): string {
  const margin = 5;
  const x0 = margin;
  const y0 = margin;
  const x1 = Math.max(margin + 40, width - margin);
  const y1 = Math.max(margin + 40, height - margin);
  const r = 16;
  const amp = 3.2;
  const targetStep = 15;

  const lx = Math.max(20, (x1 - r) - (x0 + r));
  const nx = Math.max(2, Math.round(lx / targetStep));
  const stepX = lx / nx;

  const ly = Math.max(20, (y1 - r) - (y0 + r));
  const ny = Math.max(2, Math.round(ly / targetStep));
  const stepY = ly / ny;

  let d = `M ${(x0 + r).toFixed(2)} ${y0.toFixed(2)}`;

  // 1. Top Edge (left to right)
  for (let i = 0; i < nx; i++) {
    const xa = x0 + r + i * stepX;
    const xb = x0 + r + (i + 1) * stepX;
    const xm = (xa + xb) / 2;
    const ym = y0 - amp;
    d += ` Q ${xm.toFixed(2)} ${ym.toFixed(2)}, ${xb.toFixed(2)} ${y0.toFixed(2)}`;
  }

  // 2. Top-Right Corner
  d += ` A ${r} ${r} 0 0 1 ${x1.toFixed(2)} ${(y0 + r).toFixed(2)}`;

  // 3. Right Edge (top to bottom)
  for (let j = 0; j < ny; j++) {
    const ya = y0 + r + j * stepY;
    const yb = y0 + r + (j + 1) * stepY;
    const ym = (ya + yb) / 2;
    const xm = x1 + amp;
    d += ` Q ${xm.toFixed(2)} ${ym.toFixed(2)}, ${x1.toFixed(2)} ${yb.toFixed(2)}`;
  }

  // 4. Bottom-Right Corner
  d += ` A ${r} ${r} 0 0 1 ${(x1 - r).toFixed(2)} ${y1.toFixed(2)}`;

  // 5. Bottom Edge (right to left)
  for (let i = 0; i < nx; i++) {
    const xa = (x1 - r) - i * stepX;
    const xb = (x1 - r) - (i + 1) * stepX;
    const xm = (xa + xb) / 2;
    const ym = y1 + amp;
    d += ` Q ${xm.toFixed(2)} ${ym.toFixed(2)}, ${xb.toFixed(2)} ${y1.toFixed(2)}`;
  }

  // 6. Bottom-Left Corner
  d += ` A ${r} ${r} 0 0 1 ${x0.toFixed(2)} ${(y1 - r).toFixed(2)}`;

  // 7. Left Edge (bottom to top)
  for (let j = 0; j < ny; j++) {
    const ya = (y1 - r) - j * stepY;
    const yb = (y1 - r) - (j + 1) * stepY;
    const ym = (ya + yb) / 2;
    const xm = x0 - amp;
    d += ` Q ${xm.toFixed(2)} ${ym.toFixed(2)}, ${x0.toFixed(2)} ${yb.toFixed(2)}`;
  }

  // 8. Top-Left Corner
  d += ` A ${r} ${r} 0 0 1 ${(x0 + r).toFixed(2)} ${y0.toFixed(2)}`;
  d += " Z";

  return d;
}

export function DeckleCard({
  children,
  bgColor = "#E4D5FB",
  borderColor = "#8B5CF6",
  strokeWidth = 2.5,
  className = "",
}: DeckleCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 360, height: 490 });

  useEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setSize({
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          });
        }
      }
    };

    updateSize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateSize);
      ro.observe(containerRef.current);
    }

    return () => {
      if (ro) ro.disconnect();
    };
  }, []);

  const pathD = useMemo(() => {
    return generateDecklePath(size.width, size.height);
  }, [size.width, size.height]);

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex flex-col justify-between p-6 sm:p-8 transition-all duration-300 hover:-translate-y-2 group cursor-pointer ${className}`}
    >
      {/* Handcrafted Deckle / Postage-Stamp Wavy Edge Backdrop */}
      <svg
        className="absolute inset-0 w-full h-full -z-10 pointer-events-none overflow-visible drop-shadow-[0_4px_14px_rgba(43,27,61,0.08)] group-hover:drop-shadow-[0_16px_28px_rgba(43,27,61,0.16)] transition-all duration-300"
        viewBox={`0 0 ${size.width} ${size.height}`}
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={pathD}
          fill={bgColor}
          stroke={borderColor}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Card Content sits inside the deckled frame */}
      {children}
    </div>
  );
}
