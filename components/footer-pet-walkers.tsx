"use client";

import React, { useEffect, useRef } from "react";

export function FooterPetWalkers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dogPathRef = useRef<SVGPathElement>(null);
  const catPathRef = useRef<SVGPathElement>(null);
  const dogElRef = useRef<SVGGElement>(null);
  const catElRef = useRef<SVGGElement>(null);
  const heartElRef = useRef<SVGGElement>(null);
  const dogBubbleRef = useRef<SVGGElement>(null);
  const catBubbleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const dogEl = dogElRef.current;
    const catEl = catElRef.current;
    const dogPath = dogPathRef.current;
    const catPath = catPathRef.current;
    const heartEl = heartElRef.current;
    const dogBubble = dogBubbleRef.current;
    const catBubble = catBubbleRef.current;
    if (!dogEl || !catEl || !dogPath || !catPath) return;

    const DP = (n: string) => dogEl.querySelector(`[data-p="${n}"]`) as SVGElement | null;
    const CP = (n: string) => catEl.querySelector(`[data-cp="${n}"]`) as SVGElement | null;

    // Dog limb references
    const DOG_LEG = {
      lh: { up: DP("lhUp"), lo: DP("lhLo"), x: 61, y: 72, hind: 1 },
      lf: { up: DP("lfUp"), lo: DP("lfLo"), x: 103, y: 72, hind: 0 },
      rh: { up: DP("rhUp"), lo: DP("rhLo"), x: 57, y: 70, hind: 1 },
      rf: { up: DP("rfUp"), lo: DP("rfLo"), x: 99, y: 70, hind: 0 },
    };

    // Cat limb references
    const CAT_LEG = {
      lh: { up: CP("lhUp"), lo: CP("lhLo"), x: 56, y: 70, hind: 1 },
      lf: { up: CP("lfUp"), lo: CP("lfLo"), x: 96, y: 70, hind: 0 },
      rh: { up: CP("rhUp"), lo: CP("rhLo"), x: 52, y: 68, hind: 1 },
      rf: { up: CP("rfUp"), lo: CP("rfLo"), x: 92, y: 68, hind: 0 },
    };

    // Smooth quadruped diagonal walking offsets
    const WALK_OFF = { lh: 0, rf: 0.25, rh: 0.5, lf: 0.75 };
    const DOG_STAND: Record<string, [number, number]> = {
      lh: [-10, 18],
      rh: [-8, 16],
      lf: [2, -2],
      rf: [4, -3],
    };
    const CAT_STAND: Record<string, [number, number]> = {
      lh: [-8, 16],
      rh: [-6, 14],
      lf: [2, -2],
      rf: [4, -3],
    };

    const dogBody = DP("body");
    const dogHead = DP("head");
    const dogTail = DP("tail");
    const dogEar = DP("ear");
    const dogEye = DP("eye");

    const catBody = CP("body");
    const catHead = CP("head");
    const catTail = CP("tail");
    const catEar = CP("ear");
    const catEye = CP("eye");

    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const sm = (k: number) => k * k * (3 - 2 * k);

    function dogGait(k: string, ph: number) {
      const off = WALK_OFF[k as keyof typeof WALK_OFF];
      const q = (((ph + off) % 1) + 1) % 1;
      const st = 0.60;
      const A = 14;
      const leg = DOG_LEG[k as keyof typeof DOG_LEG];
      const [b0, b1] = DOG_STAND[k];
      if (q < st) {
        const u = q / st;
        return [b0 + lerp(-A, A, u), b1 + (leg.hind ? 3 : -2) * Math.sin(u * Math.PI)];
      }
      const u = (q - st) / (1 - st);
      return [
        b0 + lerp(A, -A, sm(u)),
        b1 + (leg.hind ? 15 : 16) * Math.sin(u * Math.PI),
      ];
    }

    function catGait(k: string, ph: number) {
      const off = WALK_OFF[k as keyof typeof WALK_OFF];
      const q = (((ph + off) % 1) + 1) % 1;
      const st = 0.62;
      const A = 13;
      const leg = CAT_LEG[k as keyof typeof CAT_LEG];
      const [b0, b1] = CAT_STAND[k];
      if (q < st) {
        const u = q / st;
        return [b0 + lerp(-A, A, u), b1 + (leg.hind ? 2.5 : -1.5) * Math.sin(u * Math.PI)];
      }
      const u = (q - st) / (1 - st);
      return [
        b0 + lerp(A, -A, sm(u)),
        b1 + (leg.hind ? 14 : 15) * Math.sin(u * Math.PI),
      ];
    }

    // Both pets start from the far outer edges:
    // progress = 0.0 -> Dog is at far left (-120), Cat is at far right (+1560)
    // progress = 0.5 -> Both meet in the exact middle (720) and say "Hi!" while the heart increases in size
    // progress = 1.0 -> Dog arrives at far right, Cat arrives at far left
    let progress = 0.0;
    const cycleDuration = 18; // 18 seconds for full traversal
    let dogPh = 0;
    let catPh = 0.35;
    let t = 0;
    let blink = 0;
    let nextBlink = 2;
    let catBlink = 0;
    let nextCatBlink = 2.8;
    let animId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      t += dt;

      progress = (progress + dt / cycleDuration) % 1.0;

      const dogLen = dogPath.getTotalLength() || 1680;
      const catLen = catPath.getTotalLength() || 1680;

      // ==========================================
      // 1. DOG (FROM FAR LEFT TO FAR RIGHT)
      // ==========================================
      const dogDist = progress * dogLen;
      const ptDog = dogPath.getPointAtLength(dogDist);
      const ptDogNext = dogPath.getPointAtLength(Math.min(dogDist + 6, dogLen));
      const ptDogPrev = dogPath.getPointAtLength(Math.max(dogDist - 6, 0));
      const dogSlope = Math.atan2(ptDogNext.y - ptDogPrev.y, ptDogNext.x - ptDogPrev.x) * (180 / Math.PI);
      const clampedDogSlope = Math.max(-16, Math.min(16, dogSlope)) * 0.6;

      dogPh += (dogLen / (cycleDuration * 34)) * dt;

      // Dog facing RIGHT (scaleX = +0.72)
      dogEl.setAttribute(
        "transform",
        `translate(${(ptDog.x - 55).toFixed(2)}, ${(ptDog.y - 88).toFixed(2)}) rotate(${clampedDogSlope.toFixed(2)} 60 82.5) scale(0.72)`
      );

      for (const k in DOG_LEG) {
        const g = dogGait(k, dogPh);
        const leg = DOG_LEG[k as keyof typeof DOG_LEG];
        leg.up?.setAttribute("transform", `translate(${leg.x} ${leg.y}) rotate(${g[0].toFixed(2)})`);
        leg.lo?.setAttribute("transform", `translate(0 ${k[1] === "h" ? 20 : 19}) rotate(${g[1].toFixed(2)})`);
      }

      const dogBob = Math.sin(dogPh * Math.PI * 4) * -0.9;
      const dogPitch = Math.sin(dogPh * Math.PI * 2) * 0.7;
      dogBody?.setAttribute(
        "transform",
        `translate(0 ${dogBob.toFixed(2)}) rotate(${dogPitch.toFixed(2)} 84 72)`
      );
      dogHead?.setAttribute("transform", `rotate(${(Math.sin(dogPh * Math.PI * 4 + 1) * 2.2).toFixed(2)} 112 54)`);
      dogTail?.setAttribute("transform", `translate(52 60) rotate(${(Math.sin(t * 8) * 11).toFixed(2)})`);

      // Dog blink
      if (t > nextBlink) {
        blink = t;
        nextBlink = t + 2.5 + Math.random() * 3;
      }
      const db = t - blink;
      const dbl = db < 0.14 ? Math.sin((db / 0.14) * Math.PI) : 0;
      dogEye?.setAttribute("transform", `translate(0 ${36 * dbl * 0.9}) scale(1 ${1 - dbl * 0.9})`);

      // ==========================================
      // 2. CAT (FROM FAR RIGHT TO FAR LEFT)
      // ==========================================
      const catDist = progress * catLen;
      const ptCat = catPath.getPointAtLength(catDist);
      const ptCatNext = catPath.getPointAtLength(Math.min(catDist + 6, catLen));
      const ptCatPrev = catPath.getPointAtLength(Math.max(catDist - 6, 0));
      const catSlope = Math.atan2(ptCatNext.y - ptCatPrev.y, ptCatNext.x - ptCatPrev.x) * (180 / Math.PI);
      const clampedCatSlope = Math.max(-16, Math.min(16, catSlope)) * 0.6;

      catPh += (catLen / (cycleDuration * 30)) * dt;

      // Cat facing LEFT (scaleX = -0.68)
      catEl.setAttribute(
        "transform",
        `translate(${(ptCat.x + 50).toFixed(2)}, ${(ptCat.y - 82).toFixed(2)}) rotate(${(-clampedCatSlope).toFixed(2)} 52 74) scale(-0.68, 0.68)`
      );

      for (const k in CAT_LEG) {
        const cg = catGait(k, catPh);
        const cleg = CAT_LEG[k as keyof typeof CAT_LEG];
        cleg.up?.setAttribute("transform", `translate(${cleg.x} ${cleg.y}) rotate(${cg[0].toFixed(2)})`);
        cleg.lo?.setAttribute("transform", `translate(0 ${k[1] === "h" ? 18 : 17}) rotate(${cg[1].toFixed(2)})`);
      }

      const catBob = Math.sin(catPh * Math.PI * 4) * -0.8;
      const catPitch = Math.sin(catPh * Math.PI * 2) * 0.7;
      catBody?.setAttribute("transform", `translate(0 ${catBob.toFixed(2)}) rotate(${catPitch.toFixed(2)} 56 70)`);
      catHead?.setAttribute("transform", `rotate(${(Math.sin(catPh * Math.PI * 4 + 1) * 1.6).toFixed(2)} 116 37)`);
      catTail?.setAttribute("transform", `translate(46 58) rotate(${(Math.sin(t * 6) * 12).toFixed(2)})`);

      // Cat blink
      if (t > nextCatBlink) {
        catBlink = t;
        nextCatBlink = t + 2.8 + Math.random() * 3.5;
      }
      const ccb = t - catBlink;
      const ccbl = ccb < 0.14 ? Math.sin((ccb / 0.14) * Math.PI) : 0;
      catEye?.setAttribute("transform", `translate(0 ${31 * ccbl * 0.9}) scale(1 ${1 - ccbl * 0.9})`);

      // ==========================================
      // 3. SAYING "HI!" & HEART SIZE INCREASES
      // ==========================================
      const distance = Math.abs(ptDog.x - ptCat.x);

      // Speech bubbles trigger when they approach each other within 140px
      if (dogBubble && catBubble) {
        if (distance < 140) {
          const bubbleAlpha = Math.min(1, Math.max(0, (140 - distance) / 35));
          const bubbleScale = 0.75 + bubbleAlpha * 0.35;

          const dogBubbleX = ptDog.x + 36;
          const dogBubbleY = ptDog.y - 72;
          dogBubble.setAttribute(
            "transform",
            `translate(${dogBubbleX.toFixed(1)} ${dogBubbleY.toFixed(1)}) scale(${bubbleScale.toFixed(2)})`
          );
          dogBubble.setAttribute("opacity", bubbleAlpha.toFixed(2));

          const catBubbleX = ptCat.x - 36;
          const catBubbleY = ptCat.y - 68;
          catBubble.setAttribute(
            "transform",
            `translate(${catBubbleX.toFixed(1)} ${catBubbleY.toFixed(1)}) scale(${bubbleScale.toFixed(2)})`
          );
          catBubble.setAttribute("opacity", bubbleAlpha.toFixed(2));
        } else {
          dogBubble.setAttribute("opacity", "0");
          catBubble.setAttribute("opacity", "0");
        }
      }

      // Heart expands dramatically in size as they cross each other
      if (heartEl) {
        if (distance < 120) {
          const proximity = Math.max(0, 1 - distance / 120);
          // Heart starts at ~0.8 and INCREASES up to ~2.2x scale at the peak meeting!
          const heartScale = 0.8 + Math.pow(proximity, 0.7) * 1.4 + Math.sin(t * 12) * 0.12;
          const midX = (ptDog.x + ptCat.x) / 2;
          const midY = Math.min(ptDog.y, ptCat.y) - 64 - proximity * 18;

          heartEl.setAttribute(
            "transform",
            `translate(${midX.toFixed(1)} ${midY.toFixed(1)}) scale(${heartScale.toFixed(2)})`
          );
          heartEl.setAttribute("opacity", Math.min(1, proximity * 1.6).toFixed(2));
        } else {
          heartEl.setAttribute("opacity", "0");
        }
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full relative h-[140px] sm:h-[160px] overflow-hidden select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 1440 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Dog Fur & Feature Gradients */}
          <linearGradient id="ftFur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F3C56C" />
            <stop offset="0.55" stopColor="#E5AA4F" />
            <stop offset="1" stopColor="#CF8F38" />
          </linearGradient>
          <linearGradient id="ftFurD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8973F" />
            <stop offset="1" stopColor="#B77526" />
          </linearGradient>
          <linearGradient id="ftLeg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#DDA046" />
            <stop offset="0.5" stopColor="#EDB65C" />
            <stop offset="1" stopColor="#D49440" />
          </linearGradient>
          <linearGradient id="ftEar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C98731" />
            <stop offset="1" stopColor="#A9681F" />
          </linearGradient>
          <radialGradient id="ftMuz" cx="0.35" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#FCE7BC" />
            <stop offset="1" stopColor="#EFC985" />
          </radialGradient>
          <radialGradient id="ftHead" cx="0.4" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#F6CC78" />
            <stop offset="1" stopColor="#DFA14A" />
          </radialGradient>

          {/* Cat Gradients (Snow-White Kitten with Pearlescent Shading) */}
          <linearGradient id="ftCatFur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#F8F8FD" />
            <stop offset="1" stopColor="#E9E7F4" />
          </linearGradient>
          <linearGradient id="ftCatFurD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E4E1F0" />
            <stop offset="1" stopColor="#D2CEE2" />
          </linearGradient>
        </defs>

        {/* Invisible Mathematical Paths for Traversal */}
        {/* Left-to-Right track for the Dog (starts off-screen left at -120 to off-screen right 1560) */}
        <path
          ref={dogPathRef}
          d="M -120 144 C 280 156, 540 128, 720 128 C 900 128, 1160 156, 1560 144"
          fill="none"
        />
        {/* Right-to-Left track for the Cat (starts off-screen right at 1560 to off-screen left -120) */}
        <path
          ref={catPathRef}
          d="M 1560 144 C 1160 156, 900 128, 720 128 C 540 128, 280 156, -120 144"
          fill="none"
        />

        {/* 1. Speech Bubble for Dog saying "Hi! 🐶" */}
        <g ref={dogBubbleRef} opacity="0" className="pointer-events-none">
          <path
            d="M -22 -14 L 22 -14 Q 28 -14 28 -8 L 28 8 Q 28 14 22 14 L 2 14 L 8 22 L -2 14 L -22 14 Q -28 14 -28 8 L -28 -8 Q -28 -14 -22 -14 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="2.2"
            strokeLinejoin="round"
            filter="drop-shadow(0 3px 6px rgba(0,0,0,0.14))"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill="#2B1B3D"
            fontSize="12"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            Hi! 🐶
          </text>
        </g>

        {/* 2. Speech Bubble for Cat saying "Hi! 🐱" */}
        <g ref={catBubbleRef} opacity="0" className="pointer-events-none">
          <path
            d="M -22 -14 L 22 -14 Q 28 -14 28 -8 L 28 8 Q 28 14 22 14 L 2 14 L -8 22 L -2 14 L -22 14 Q -28 14 -28 8 L -28 -8 Q -28 -14 -22 -14 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="2.2"
            strokeLinejoin="round"
            filter="drop-shadow(0 3px 6px rgba(0,0,0,0.14))"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill="#2B1B3D"
            fontSize="12"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            Hi! 🐱
          </text>
        </g>

        {/* 3. Glowing Sweet Heart Bubble with Expanding Size */}
        <g ref={heartElRef} opacity="0" className="pointer-events-none">
          <ellipse
            cx="0"
            cy="0"
            rx="16"
            ry="16"
            fill="#FFFFFF"
            stroke="#FF4B72"
            strokeWidth="2"
            filter="drop-shadow(0 4px 12px rgba(255,75,114,0.4))"
          />
          <path
            d="M 0 6 C -8 -2 -11 -7 -6 -9.5 C -2.5 -11 0 -9 0 -6.5 C 0 -9 2.5 -11 6 -9.5 C 11 -7 8 -2 0 6 Z"
            fill="#FF4B72"
          />
          <circle cx="-3" cy="-6" r="1.2" fill="#FFFFFF" opacity="0.8" />
          {/* Floating Sparkle Stars */}
          <path d="M -18 -8 Q -15 -8 -15 -11 Q -15 -8 -12 -8 Q -15 -8 -15 -5 Q -15 -8 -18 -8 Z" fill="#FBBF24" />
          <path d="M 14 -10 Q 17 -10 17 -13 Q 17 -10 20 -10 Q 17 -10 17 -7 Q 17 -10 14 -10 Z" fill="#FBBF24" />
        </g>

        {/* 4. Golden Retriever (Coming from Left side, walking Right) */}
        <g ref={dogElRef} transform="translate(-100, 100)">
          <ellipse cx="84" cy="113" rx="42" ry="4" fill="#0E3841" opacity="0.18" />

          <g data-p="body">
            {/* Right Hind Leg (Background) */}
            <g data-p="rhUp" transform="translate(57 70)">
              <path d="M -9.5 0 C -10 -7, -5 -11, 0 -11 C 5 -11, 9.5 -7, 9 0 C 8.5 6, 6.5 13, 4.8 20 A 4.8 4.8 0 0 1 -4.8 20 C -6.8 13, -9 6, -9.5 0 Z" fill="url(#ftFurD)" />
              <circle cx="0" cy="20" r="4.8" fill="url(#ftFurD)" />
              <g data-p="rhLo" transform="translate(0 20)">
                <circle cx="0" cy="0" r="4.8" fill="url(#ftFurD)" />
                <path d="M -4.8 0 A 4.8 4.8 0 0 1 4.8 0 C 4.6 6, 4.2 12, 4.0 17 L -3.8 17 C -3.8 12, -4.4 6, -4.8 0 Z" fill="url(#ftFurD)" />
                <ellipse cx="1.2" cy="18" rx="6.2" ry="3.6" fill="#C98C3C" />
              </g>
            </g>

            {/* Right Front Leg (Background) */}
            <g data-p="rfUp" transform="translate(99 70)">
              <path d="M -6.8 0 C -7 -6.5, -4 -9.5, 0 -9.5 C 4 -9.5, 7 -6.5, 6.8 0 C 6.6 6, 5.5 13, 4.6 19 A 4.6 4.6 0 0 1 -4.6 19 C -5.5 13, -6.6 6, -6.8 0 Z" fill="url(#ftFurD)" />
              <circle cx="0" cy="19" r="4.6" fill="url(#ftFurD)" />
              <g data-p="rfLo" transform="translate(0 19)">
                <circle cx="0" cy="0" r="4.6" fill="url(#ftFurD)" />
                <path d="M -4.6 0 A 4.6 4.6 0 0 1 4.6 0 C 4.4 6, 4.2 12, 4.0 18 L -3.8 18 C -4.0 12, -4.3 6, -4.6 0 Z" fill="url(#ftFurD)" />
                <ellipse cx="1.6" cy="19" rx="6.4" ry="3.6" fill="#C98C3C" />
              </g>
            </g>

            {/* Tail */}
            <g data-p="tail" transform="translate(52 60)">
              <path d="M3-1C-5-6-13-13-18-24C-20-29-25-28-24-23C-22-13-15-4-4 5C0 6 3 3 3-1Z" fill="url(#ftFur)" />
            </g>

            {/* Torso */}
            <path d="M52 60C52 50 62 47 74 48L95 48C107 48 115 55 116 65C117 75 111 84 100 86C92 87 86 85 80 85L70 85C62 87 55 85 51 78C48 72 50 66 52 60Z" fill="url(#ftFur)" />
            <path d="M96 83C105 85 113 79 115 70C116 79 110 87 100 88Z" fill="#F7D99A" opacity="0.85" />
            <path d="M100 58C103 47 110 39 118 37L131 49C127 57 118 63 110 67Z" fill="url(#ftFur)" />

            {/* Royal Blue Collar & Golden Bell */}
            <path d="M107 57Q115 61 123 53" stroke="#595AE4" strokeWidth="5" fill="none" strokeLinecap="round" />
            <circle cx="114.5" cy="62" r="3" fill="#E8B92C" />

            {/* Head */}
            <g data-p="head">
              <ellipse cx="124" cy="40" rx="18" ry="17" fill="url(#ftHead)" />
              <path d="M130 37C139 36 146 38 148.5 42C150 47 146 51 139 52L129 51Z" fill="url(#ftMuz)" />
              <ellipse cx="148.3" cy="41.8" rx="4" ry="3.2" fill="#2B2730" />
              <circle cx="147.2" cy="40.8" r="0.9" fill="#fff" opacity="0.6" />
              <g data-p="eye">
                <ellipse cx="133.5" cy="36" rx="2.9" ry="3.1" fill="#2B2730" />
                <circle cx="134.5" cy="34.8" r="1" fill="#fff" />
              </g>
              <circle cx="136.5" cy="45.5" r="3.2" fill="#F2A39A" opacity="0.45" />
              <g data-p="ear">
                <path d="M117 24C107 25 103 38 104 50C105 57 112 60 116 53C119 45 120 32 117 24Z" fill="url(#ftEar)" />
              </g>
            </g>

            {/* Left Hind Leg (Foreground) */}
            <g data-p="lhUp" transform="translate(61 72)">
              <path d="M -9.5 0 C -10 -7, -5 -11, 0 -11 C 5 -11, 9.5 -7, 9 0 C 8.5 6, 6.5 13, 4.8 20 A 4.8 4.8 0 0 1 -4.8 20 C -6.8 13, -9 6, -9.5 0 Z" fill="url(#ftLeg)" />
              <circle cx="0" cy="20" r="4.8" fill="url(#ftLeg)" />
              <g data-p="lhLo" transform="translate(0 20)">
                <circle cx="0" cy="0" r="4.8" fill="url(#ftLeg)" />
                <path d="M -4.8 0 A 4.8 4.8 0 0 1 4.8 0 C 4.6 6, 4.2 12, 4.0 17 L -3.8 17 C -3.8 12, -4.4 6, -4.8 0 Z" fill="url(#ftLeg)" />
                <ellipse cx="1.2" cy="18" rx="6.2" ry="3.6" fill="#F3D08E" />
              </g>
            </g>

            {/* Left Front Leg (Foreground) */}
            <g data-p="lfUp" transform="translate(103 72)">
              <path d="M -6.8 0 C -7 -6.5, -4 -9.5, 0 -9.5 C 4 -9.5, 7 -6.5, 6.8 0 C 6.6 6, 5.5 13, 4.6 19 A 4.6 4.6 0 0 1 -4.6 19 C -5.5 13, -6.6 6, -6.8 0 Z" fill="url(#ftLeg)" />
              <circle cx="0" cy="19" r="4.6" fill="url(#ftLeg)" />
              <g data-p="lfLo" transform="translate(0 19)">
                <circle cx="0" cy="0" r="4.6" fill="url(#ftLeg)" />
                <path d="M -4.6 0 A 4.6 4.6 0 0 1 4.6 0 C 4.4 6, 4.2 12, 4.0 18 L -3.8 18 C -4.0 12, -4.3 6, -4.6 0 Z" fill="url(#ftLeg)" />
                <ellipse cx="1.6" cy="19" rx="6.4" ry="3.6" fill="#F3D08E" />
              </g>
            </g>
          </g>
        </g>

        {/* 5. Snow-White Kitten (Coming from Right side, walking Left) */}
        <g ref={catElRef} transform="translate(1500, 100) scale(-0.68, 0.68)">
          <ellipse cx="76" cy="108" rx="36" ry="3.8" fill="#0E3841" opacity="0.18" />

          <g data-cp="body">
            {/* Right Hind Leg (Background) */}
            <g data-cp="rhUp" transform="translate(52 68)">
              <path d="M -8.5 0 C -9 -7, -4 -9.5, 0 -9.5 C 4 -9.5, 8.5 -7, 8 0 C 7.5 5, 5.8 11, 4.0 18 A 4.0 4.0 0 0 1 -4.0 18 C -5.8 11, -8 5, -8.5 0 Z" fill="url(#ftCatFurD)" />
              <circle cx="0" cy="18" r="4.0" fill="url(#ftCatFurD)" />
              <g data-cp="rhLo" transform="translate(0 18)">
                <circle cx="0" cy="0" r="4.0" fill="url(#ftCatFurD)" />
                <path d="M -4.0 0 A 4.0 4.0 0 0 1 4.0 0 C 3.8 5, 3.6 10, 3.4 16 L -3.4 16 C -3.6 10, -3.8 5, -4.0 0 Z" fill="url(#ftCatFurD)" />
                <ellipse cx="1" cy="17" rx="5.8" ry="3.5" fill="#D2CEE2" />
              </g>
            </g>

            {/* Right Front Leg (Background) */}
            <g data-cp="rfUp" transform="translate(92 68)">
              <path d="M -6.5 0 C -7 -6, -3.5 -8.5, 0 -8.5 C 3.5 -8.5, 7 -6, 6.5 0 C 6.2 5, 5.2 11, 3.8 17 A 3.8 3.8 0 0 1 -3.8 17 C -5.2 11, -6.2 5, -6.5 0 Z" fill="url(#ftCatFurD)" />
              <circle cx="0" cy="17" r="3.8" fill="url(#ftCatFurD)" />
              <g data-cp="rfLo" transform="translate(0 17)">
                <circle cx="0" cy="0" r="3.8" fill="url(#ftCatFurD)" />
                <path d="M -3.8 0 A 3.8 3.8 0 0 1 3.8 0 C 3.6 5, 3.5 10, 3.3 16 L -3.3 16 C -3.5 10, -3.6 5, -3.8 0 Z" fill="url(#ftCatFurD)" />
                <ellipse cx="1" cy="17" rx="5.8" ry="3.5" fill="#D2CEE2" />
              </g>
            </g>

            {/* Kitten Tail */}
            <g data-cp="tail" transform="translate(46 58)">
              <path
                d="M 2 0 C -6 -8 -14 -20 -11 -34 C -8 -44 1 -50 7 -54 C 10 -56 6 -59 2 -57 C -7 -52 -16 -41 -16 -28 C -16 -15 -8 -3 2 0 Z"
                fill="url(#ftCatFur)"
              />
              <circle cx="2" cy="-51" r="3.2" fill="#FFFFFF" />
            </g>

            {/* Kitten Torso */}
            <path
              d="M 46 58 C 46 47 56 42 68 44 L 88 44 C 98 44 106 50 108 60 C 110 70 104 80 94 82 C 86 83 80 81 74 81 L 64 81 C 56 83 49 81 45 74 C 42 68 44 63 46 58 Z"
              fill="url(#ftCatFur)"
            />

            {/* Soft Pink Inner Ears */}
            <g data-cp="ear">
              <path d="M 104 31 L 98 12 L 115 24 Z" fill="#FFAEC0" />
              <path d="M 117 26 L 126 10 L 130 26 Z" fill="#FFAEC0" />
            </g>

            {/* Head Base */}
            <ellipse cx="116" cy="37" rx="16.5" ry="15" fill="url(#ftCatFur)" />
            <ellipse cx="123" cy="40" rx="8" ry="6.2" fill="#FFFFFF" />
            {/* Tiny Cute Pink Nose */}
            <path d="M 125 36.5 L 129 36.5 L 127 39 Z" fill="#FF8BA0" />

            {/* Cat Eyes */}
            <g data-cp="eye">
              <ellipse cx="119" cy="32" rx="3.6" ry="4.2" fill="#1C8CE2" />
              <ellipse cx="119.3" cy="32" rx="1.6" ry="3.4" fill="#0C3D66" />
              <circle cx="120.2" cy="30.2" r="1.3" fill="#FFFFFF" />
            </g>

            {/* Left Hind Leg (Foreground) */}
            <g data-cp="lhUp" transform="translate(56 70)">
              <path d="M -8.5 0 C -9 -7, -4 -9.5, 0 -9.5 C 4 -9.5, 8.5 -7, 8 0 C 7.5 5, 5.8 11, 4.0 18 A 4.0 4.0 0 0 1 -4.0 18 C -5.8 11, -8 5, -8.5 0 Z" fill="url(#ftCatFur)" />
              <circle cx="0" cy="18" r="4.0" fill="url(#ftCatFur)" />
              <g data-cp="lhLo" transform="translate(0 18)">
                <circle cx="0" cy="0" r="4.0" fill="url(#ftCatFur)" />
                <path d="M -4.0 0 A 4.0 4.0 0 0 1 4.0 0 C 3.8 5, 3.6 10, 3.4 16 L -3.4 16 C -3.6 10, -3.8 5, -4.0 0 Z" fill="url(#ftCatFur)" />
                <ellipse cx="1" cy="17" rx="5.8" ry="3.5" fill="#FFFFFF" />
              </g>
            </g>

            {/* Left Front Leg (Foreground) */}
            <g data-cp="lfUp" transform="translate(96 70)">
              <path d="M -6.5 0 C -7 -6, -3.5 -8.5, 0 -8.5 C 3.5 -8.5, 7 -6, 6.5 0 C 6.2 5, 5.2 11, 3.8 17 A 3.8 3.8 0 0 1 -3.8 17 C -5.2 11, -6.2 5, -6.5 0 Z" fill="url(#ftCatFur)" />
              <circle cx="0" cy="17" r="3.8" fill="url(#ftCatFur)" />
              <g data-cp="lfLo" transform="translate(0 17)">
                <circle cx="0" cy="0" r="3.8" fill="url(#ftCatFur)" />
                <path d="M -3.8 0 A 3.8 3.8 0 0 1 3.8 0 C 3.6 5, 3.5 10, 3.3 16 L -3.3 16 C -3.5 10, -3.6 5, -3.8 0 Z" fill="url(#ftCatFur)" />
                <ellipse cx="1" cy="17" rx="5.8" ry="3.5" fill="#FFFFFF" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
