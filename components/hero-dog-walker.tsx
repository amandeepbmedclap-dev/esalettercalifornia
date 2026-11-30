"use client";

import React, { useEffect, useRef } from "react";

export function HeroDogWalker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dogElRef = useRef<SVGGElement>(null);
  const catElRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const el = dogElRef.current;
    const catEl = catElRef.current;
    const path = pathRef.current;
    if (!el || !catEl || !path) return;

    const P = (n: string) => el.querySelector(`[data-p="${n}"]`) as SVGElement | null;
    const CP = (n: string) => catEl.querySelector(`[data-cp="${n}"]`) as SVGElement | null;

    const LEG = {
      lh: { up: P("lhUp"), lo: P("lhLo"), x: 61, y: 72, hind: 1 },
      lf: { up: P("lfUp"), lo: P("lfLo"), x: 103, y: 72, hind: 0 },
      rh: { up: P("rhUp"), lo: P("rhLo"), x: 57, y: 70, hind: 1 },
      rf: { up: P("rfUp"), lo: P("rfLo"), x: 99, y: 70, hind: 0 },
    };

    const CAT_LEG = {
      lh: { up: CP("lhUp"), lo: CP("lhLo"), x: 56, y: 70, hind: 1 },
      lf: { up: CP("lfUp"), lo: CP("lfLo"), x: 96, y: 70, hind: 0 },
      rh: { up: CP("rhUp"), lo: CP("rhLo"), x: 52, y: 68, hind: 1 },
      rf: { up: CP("rfUp"), lo: CP("rfLo"), x: 92, y: 68, hind: 0 },
    };

    const WALK_OFF = { lh: 0, rf: 0.25, rh: 0.5, lf: 0.75 };
    const TROT_OFF = { lh: 0, rf: 0, rh: 0.5, lf: 0.5 };
    const STAND: Record<string, [number, number]> = {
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

    const side = P("side");
    const body = P("body");
    const head = P("head");
    const tail = P("tail");
    const jaw = P("jaw");
    const ear = P("ear");
    const eye = P("eye");
    const shadow = P("shadow");
    const front = P("front");

    // Cat elements
    const catBody = CP("body");
    const catHead = CP("head");
    const catTail = CP("tail");
    const catEar = CP("ear");
    const catEye = CP("eye");
    const catShadow = CP("shadow");

    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const sm = (k: number) => k * k * (3 - 2 * k);

    function gait(k: string, ph: number, trot: boolean) {
      const off = (trot ? TROT_OFF : WALK_OFF)[k as keyof typeof WALK_OFF];
      const q = (((ph + off) % 1) + 1) % 1;
      const st = trot ? 0.5 : 0.60;
      const A = trot ? 19 : 14;
      const leg = LEG[k as keyof typeof LEG];
      const [b0, b1] = STAND[k];
      if (q < st) {
        const u = q / st;
        return [b0 + lerp(-A, A, u), b1 + (leg.hind ? 3 : -2) * Math.sin(u * Math.PI)];
      }
      const u = (q - st) / (1 - st);
      return [
        b0 + lerp(A, -A, sm(u)),
        b1 + (leg.hind ? (trot ? 20 : 15) : (trot ? 22 : 16)) * Math.sin(u * Math.PI),
      ];
    }

    function catGait(k: string, ph: number, trot: boolean) {
      const off = (trot ? TROT_OFF : WALK_OFF)[k as keyof typeof WALK_OFF];
      const q = (((ph + off) % 1) + 1) % 1;
      const st = trot ? 0.52 : 0.62;
      const A = trot ? 17 : 12;
      const leg = CAT_LEG[k as keyof typeof CAT_LEG];
      const [b0, b1] = CAT_STAND[k];
      if (q < st) {
        const u = q / st;
        return [b0 + lerp(-A, A, u), b1 + (leg.hind ? 2.5 : -1.5) * Math.sin(u * Math.PI)];
      }
      const u = (q - st) / (1 - st);
      return [
        b0 + lerp(A, -A, sm(u)),
        b1 + (leg.hind ? (trot ? 18 : 13) : (trot ? 19 : 15)) * Math.sin(u * Math.PI),
      ];
    }

    // Continuous walking state along the full track
    let currentPct = 0.38; // Start in the sweet spot of the hero ribbon
    let scrollBoost = 0;
    let ph = 0;
    let catPh = 0.2;
    let m = 1;
    let trot = 0;
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let t = 0;
    let blink = 0;
    let nextBlink = 2;
    let catBlink = 0;
    let nextCatBlink = 3.2;
    let animId: number;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const delta = Math.abs(scrollY - lastScrollY);
      // Boost speed when scrolling so dog and cat trot along the track with scroll
      scrollBoost = Math.min(scrollBoost + delta * 0.008, 0.16);
      lastScrollY = scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    let lastTime = performance.now();

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      t += dt;

      // Base stroll speed + scroll acceleration
      const baseSpeed = 0.032;
      scrollBoost *= 0.93;
      const effectiveSpeed = baseSpeed + scrollBoost;

      // Advance continuously forward across the hero track
      currentPct += effectiveSpeed * dt;
      if (currentPct >= 1.0) {
        currentPct -= 1.0;
      }

      const totalLen = path.getTotalLength() || 1580;

      // ==========================================
      // 1. DOG (LEADER)
      // ==========================================
      const currentDist = currentPct * totalLen;
      const pt = path.getPointAtLength(currentDist);

      const nextDist = Math.min(currentDist + 6, totalLen);
      const prevDist = Math.max(currentDist - 6, 0);
      const ptNext = path.getPointAtLength(nextDist);
      const ptPrev = path.getPointAtLength(prevDist);
      const dx = ptNext.x - ptPrev.x;
      const dy = ptNext.y - ptPrev.y;

      const slopeDeg = Math.atan2(dy, dx) * (180 / Math.PI);
      const clampedSlope = Math.max(-18, Math.min(18, slopeDeg));
      const uprightTilt = clampedSlope * 0.65;

      const isTrotting = effectiveSpeed > 0.055;
      trot = lerp(trot, isTrotting ? 1 : 0, Math.min(1, dt * 4));
      const stridePx = lerp(38, 52, trot);
      ph += (effectiveSpeed * totalLen / stridePx) * dt;
      m = lerp(m, 1, Math.min(1, dt * 6));

      // Blinking
      if (t > nextBlink) {
        blink = t;
        nextBlink = t + 2.5 + Math.random() * 3;
      }
      const b = t - blink;
      const bl = b < 0.14 ? Math.sin((b / 0.14) * Math.PI) : 0;

      // Ground dog firmly on top of ribbon
      el.setAttribute(
        "transform",
        `translate(${(pt.x - 60).toFixed(2)}, ${(pt.y - 94).toFixed(2)}) rotate(${uprightTilt.toFixed(2)} 60 82.5) scale(0.75)`
      );

      for (const k in LEG) {
        const g = gait(k, ph, trot > 0.5);
        const st = STAND[k];
        const a = lerp(st[0], g[0], m);
        const bJoint = lerp(st[1], g[1], m);

        const leg = LEG[k as keyof typeof LEG];
        leg.up?.setAttribute(
          "transform",
          `translate(${leg.x} ${leg.y}) rotate(${a.toFixed(2)})`
        );
        leg.lo?.setAttribute(
          "transform",
          `translate(0 ${k[1] === "h" ? 20 : 19}) rotate(${bJoint.toFixed(2)})`
        );
      }

      const bob =
        m * (trot > 0.5 ? Math.abs(Math.sin(ph * Math.PI * 2)) * -2.2 : Math.sin(ph * Math.PI * 4) * -1.0);
      const pitch = m * Math.sin(ph * Math.PI * 2) * 0.8;
      const breathe = 1 + Math.sin(t * 3.0) * 0.015;

      body?.setAttribute(
        "transform",
        `translate(0 ${bob.toFixed(2)}) rotate(${pitch.toFixed(2)} 84 72) translate(84 72) scale(1 ${breathe.toFixed(4)}) translate(-84 -72)`
      );

      const nod =
        m * Math.sin(ph * Math.PI * 4 + 1) * (trot > 0.5 ? 2.2 : 3.4);
      head?.setAttribute("transform", `rotate(${nod.toFixed(2)} 112 54)`);
      jaw?.setAttribute("transform", `rotate(${(trot > 0.5 ? 6 : 3).toFixed(2)} 133 51)`);
      ear?.setAttribute(
        "transform",
        `rotate(${(m * Math.sin(ph * Math.PI * 4) * 7 + Math.sin(t * 1.5) * 2).toFixed(2)} 116 25)`
      );
      eye?.setAttribute("transform", `translate(0 ${36 * bl * 0.9}) scale(1 ${1 - bl * 0.9})`);

      const wagSpeed = trot > 0.5 ? 14 : 9;
      const wagAmp = trot > 0.5 ? 16 : 10;
      tail?.setAttribute(
        "transform",
        `translate(52 60) rotate(${(Math.sin(t * wagSpeed) * wagAmp).toFixed(2)})`
      );
      shadow?.setAttribute("rx", (42).toFixed(1));
      side?.setAttribute("opacity", "1");
      front?.setAttribute("opacity", "0");

      // ==========================================
      // 2. WHITE CAT (WALKING RIGHT BEHIND THE DOG)
      // ==========================================
      const catPct = (currentPct - 0.10 + 1.0) % 1.0;
      const catDist = catPct * totalLen;
      const ptCat = path.getPointAtLength(catDist);

      const catNextDist = Math.min(catDist + 6, totalLen);
      const catPrevDist = Math.max(catDist - 6, 0);
      const ptCatNext = path.getPointAtLength(catNextDist);
      const ptCatPrev = path.getPointAtLength(catPrevDist);
      const catDx = ptCatNext.x - ptCatPrev.x;
      const catDy = ptCatNext.y - ptCatPrev.y;

      const catSlopeDeg = Math.atan2(catDy, catDx) * (180 / Math.PI);
      const catClampedSlope = Math.max(-18, Math.min(18, catSlopeDeg));
      const catUprightTilt = catClampedSlope * 0.65;

      // Feline stride sync (physically locked to ribbon travel)
      const catStridePx = lerp(32, 44, trot);
      catPh += (effectiveSpeed * totalLen / catStridePx) * dt;

      // Cat blinking
      if (t > nextCatBlink) {
        catBlink = t;
        nextCatBlink = t + 2.8 + Math.random() * 3.5;
      }
      const cb = t - catBlink;
      const cbl = cb < 0.14 ? Math.sin((cb / 0.14) * Math.PI) : 0;

      // Ground white cat firmly on top of ribbon behind dog
      catEl.setAttribute(
        "transform",
        `translate(${(ptCat.x - 52).toFixed(2)}, ${(ptCat.y - 85).toFixed(2)}) rotate(${catUprightTilt.toFixed(2)} 52 74) scale(0.70)`
      );

      // Cat legs
      for (const k in CAT_LEG) {
        const cg = catGait(k, catPh, trot > 0.5);
        const cst = CAT_STAND[k];
        const ca = lerp(cst[0], cg[0], m);
        const cbJoint = lerp(cst[1], cg[1], m);

        const cleg = CAT_LEG[k as keyof typeof CAT_LEG];
        cleg.up?.setAttribute(
          "transform",
          `translate(${cleg.x} ${cleg.y}) rotate(${ca.toFixed(2)})`
        );
        cleg.lo?.setAttribute(
          "transform",
          `translate(0 ${k[1] === "h" ? 18 : 17}) rotate(${cbJoint.toFixed(2)})`
        );
      }

      // Cat slinky feline body motion
      const catBob = Math.sin(catPh * Math.PI * 4) * -1.0;
      const catPitch = Math.sin(catPh * Math.PI * 2) * 1.1;
      const catBreathe = 1 + Math.sin(t * 2.6) * 0.015;

      catBody?.setAttribute(
        "transform",
        `translate(0 ${catBob.toFixed(2)}) rotate(${catPitch.toFixed(2)} 56 70) scale(1 ${catBreathe.toFixed(4)})`
      );

      // Cat head and ears
      const catNod = Math.sin(catPh * Math.PI * 4 + 1) * 1.8;
      catHead?.setAttribute("transform", `rotate(${catNod.toFixed(2)} 116 37)`);
      catEar?.setAttribute(
        "transform",
        `rotate(${(Math.sin(t * 2.2) * 2.5 + Math.sin(catPh * Math.PI * 4) * 3).toFixed(2)} 110 20)`
      );
      catEye?.setAttribute("transform", `translate(0 ${31 * cbl * 0.9}) scale(1 ${1 - cbl * 0.9})`);

      // Cat graceful S-curved tail swish
      const catTailSwish = Math.sin(t * 5.5) * 14 + Math.sin(catPh * Math.PI * 2) * 6;
      catTail?.setAttribute(
        "transform",
        `translate(46 58) rotate(${catTailSwish.toFixed(2)})`
      );
      catShadow?.setAttribute("rx", (36).toFixed(1));
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Dog Fur & Feature Gradients */}
          <linearGradient id="gFur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F3C56C" />
            <stop offset="0.55" stopColor="#E5AA4F" />
            <stop offset="1" stopColor="#CF8F38" />
          </linearGradient>
          <linearGradient id="gFurD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8973F" />
            <stop offset="1" stopColor="#B77526" />
          </linearGradient>
          <linearGradient id="gLeg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#DDA046" />
            <stop offset="0.5" stopColor="#EDB65C" />
            <stop offset="1" stopColor="#D49440" />
          </linearGradient>
          <linearGradient id="gEar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C98731" />
            <stop offset="1" stopColor="#A9681F" />
          </linearGradient>
          <radialGradient id="gMuz" cx="0.35" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#FCE7BC" />
            <stop offset="1" stopColor="#EFC985" />
          </radialGradient>
          <radialGradient id="gHead" cx="0.4" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#F6CC78" />
            <stop offset="1" stopColor="#DFA14A" />
          </radialGradient>

          {/* Cat Gradients (Snow-White Cat with Soft Pearl Shading) */}
          <linearGradient id="catGFur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.6" stopColor="#F8F8FD" />
            <stop offset="1" stopColor="#E9E7F4" />
          </linearGradient>
          <linearGradient id="catGFurD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E4E1F0" />
            <stop offset="1" stopColor="#D2CEE2" />
          </linearGradient>
          <linearGradient id="catGLeg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ECE9F7" />
            <stop offset="0.5" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#DFDBEC" />
          </linearGradient>
          <linearGradient id="catGEar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFC5D3" />
            <stop offset="1" stopColor="#FFAEC0" />
          </linearGradient>
          <radialGradient id="catGMuz" cx="0.4" cy="0.4" r="0.8">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#F2F0F8" />
          </radialGradient>
          <radialGradient id="catGHead" cx="0.4" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#ECEAF5" />
          </radialGradient>

          {/* Ribbon Gradient */}
          <linearGradient id="heroRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7E7FEA" />
            <stop offset="50%" stopColor="#8C8DFB" />
            <stop offset="100%" stopColor="#797AE8" />
          </linearGradient>
        </defs>

        {/* 1. Full-Bleed Continuous Curved Ribbon Path (Sweeping all across Hero) */}
        <path
          d="M -40 412 
             C 180 435, 300 272, 540 262 
             C 770 252, 900 482, 1120 462 
             C 1270 448, 1370 405, 1490 422"
          stroke="#5556B8"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.2"
        />

        <path
          ref={pathRef}
          d="M -40 406 
             C 180 430, 300 265, 540 255 
             C 770 245, 900 475, 1120 455 
             C 1270 440, 1370 398, 1490 415"
          stroke="url(#heroRibbonGrad)"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M -40 401 
             C 180 425, 300 260, 540 250 
             C 770 240, 900 470, 1120 450 
             C 1270 435, 1370 393, 1490 410"
          stroke="#B5B6FF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.75"
        />

        {/* 2. Procedural Walking Dog on Track */}
        <g ref={dogElRef} transform="translate(1050, 360)">
          <ellipse data-p="shadow" cx="84" cy="113" rx="46" ry="4.5" fill="#1A3D4F" opacity="0.16" />

          {/* ============ SIDE VIEW ============ */}
          <g data-p="side">
            <g data-p="body">
              <g data-p="rhUp" transform="translate(57 70)">
                <path d="M -9.5 0 C -10 -7, -5 -11, 0 -11 C 5 -11, 9.5 -7, 9 0 C 8.5 6, 6.5 13, 4.8 20 A 4.8 4.8 0 0 1 -4.8 20 C -6.8 13, -9 6, -9.5 0 Z" fill="url(#gFurD)" />
                <circle cx="0" cy="20" r="4.8" fill="url(#gFurD)" />
                <g data-p="rhLo" transform="translate(0 20)">
                  <circle cx="0" cy="0" r="4.8" fill="url(#gFurD)" />
                  <path d="M -4.8 0 A 4.8 4.8 0 0 1 4.8 0 C 4.6 6, 4.2 12, 4.0 17 L -3.8 17 C -3.8 12, -4.4 6, -4.8 0 Z" fill="url(#gFurD)" />
                  <ellipse cx="1.2" cy="18" rx="6.2" ry="3.6" fill="#C98C3C" />
                </g>
              </g>

              <g data-p="rfUp" transform="translate(99 70)">
                <path d="M -6.8 0 C -7 -6.5, -4 -9.5, 0 -9.5 C 4 -9.5, 7 -6.5, 6.8 0 C 6.6 6, 5.5 13, 4.6 19 A 4.6 4.6 0 0 1 -4.6 19 C -5.5 13, -6.6 6, -6.8 0 Z" fill="url(#gFurD)" />
                <circle cx="0" cy="19" r="4.6" fill="url(#gFurD)" />
                <g data-p="rfLo" transform="translate(0 19)">
                  <circle cx="0" cy="0" r="4.6" fill="url(#gFurD)" />
                  <path d="M -4.6 0 A 4.6 4.6 0 0 1 4.6 0 C 4.4 6, 4.2 12, 4.0 18 L -3.8 18 C -4.0 12, -4.3 6, -4.6 0 Z" fill="url(#gFurD)" />
                  <ellipse cx="1.6" cy="19" rx="6.4" ry="3.6" fill="#C98C3C" />
                </g>
              </g>

              <g data-p="tail" transform="translate(52 60)">
                <path d="M3-1C-5-6-13-13-18-24C-20-29-25-28-24-23C-22-13-15-4-4 5C0 6 3 3 3-1Z" fill="url(#gFur)" />
                <path d="M-6-3C-11-8-15-14-18-21" stroke="#F8DA9A" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
              </g>

              <path d="M52 60C52 50 62 47 74 48L95 48C107 48 115 55 116 65C117 75 111 84 100 86C92 87 86 85 80 85L70 85C62 87 55 85 51 78C48 72 50 66 52 60Z" fill="url(#gFur)" />
              <path d="M96 83C105 85 113 79 115 70C116 79 110 87 100 88Z" fill="#F7D99A" opacity="0.85" />
              <path d="M62 51C72 48 84 48 94 49" stroke="#F9DC9C" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.55" />
              <path d="M100 58C103 47 110 39 118 37L131 49C127 57 118 63 110 67Z" fill="url(#gFur)" />

              {/* Collar & Bell */}
              <path d="M107 57Q115 61 123 53" stroke="#595AE4" strokeWidth="5" fill="none" strokeLinecap="round" />
              <circle cx="114.5" cy="62" r="3" fill="#E8B92C" />

              <g data-p="head">
                <ellipse cx="124" cy="40" rx="18" ry="17" fill="url(#gHead)" />
                <path d="M118 26Q124 23 130 26" stroke="#F9DC9C" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
                <path d="M130 37C139 36 146 38 148.5 42C150 47 146 51 139 52L129 51Z" fill="url(#gMuz)" />
                <g data-p="jaw">
                  <path d="M131 50C137 52 143 52 146.5 50C144.5 55 139 57 134 56Z" fill="#EFC985" />
                  <path d="M138.5 53C139.5 59 143.5 60 145 55Z" fill="#EE8F8F" />
                </g>
                <path d="M133 51.5Q140 54 146.5 50.5" stroke="#3A2E2A" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                <ellipse cx="148.3" cy="41.8" rx="4" ry="3.2" fill="#2B2730" />
                <circle cx="147.2" cy="40.8" r="0.9" fill="#fff" opacity="0.6" />
                <g data-p="eye">
                  <ellipse cx="133.5" cy="36" rx="2.9" ry="3.1" fill="#2B2730" />
                  <circle cx="134.5" cy="34.8" r="1" fill="#fff" />
                </g>
                <path d="M130 31.5Q133.5 29.5 137 31" stroke="#B9782C" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                <circle cx="136.5" cy="45.5" r="3.2" fill="#F2A39A" opacity="0.45" />
                <g data-p="ear">
                  <path d="M117 24C107 25 103 38 104 50C105 57 112 60 116 53C119 45 120 32 117 24Z" fill="url(#gEar)" />
                  <path d="M113 30C110 37 109 44 110 50" stroke="#D99A45" strokeWidth="1.2" fill="none" opacity="0.6" />
                </g>
              </g>

              <g data-p="lhUp" transform="translate(61 72)">
                <path d="M -9.5 0 C -10 -7, -5 -11, 0 -11 C 5 -11, 9.5 -7, 9 0 C 8.5 6, 6.5 13, 4.8 20 A 4.8 4.8 0 0 1 -4.8 20 C -6.8 13, -9 6, -9.5 0 Z" fill="url(#gLeg)" />
                <path d="M -8 1 C -10 7, -8 13, -5 17" stroke="#F7D99A" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
                <circle cx="0" cy="20" r="4.8" fill="url(#gLeg)" />
                <g data-p="lhLo" transform="translate(0 20)">
                  <circle cx="0" cy="0" r="4.8" fill="url(#gLeg)" />
                  <path d="M -4.8 0 A 4.8 4.8 0 0 1 4.8 0 C 4.6 6, 4.2 12, 4.0 17 L -3.8 17 C -3.8 12, -4.4 6, -4.8 0 Z" fill="url(#gLeg)" />
                  <ellipse cx="1.2" cy="18" rx="6.2" ry="3.6" fill="#F3D08E" />
                </g>
              </g>

              <g data-p="lfUp" transform="translate(103 72)">
                <path d="M -6.8 0 C -7 -6.5, -4 -9.5, 0 -9.5 C 4 -9.5, 7 -6.5, 6.8 0 C 6.6 6, 5.5 13, 4.6 19 A 4.6 4.6 0 0 1 -4.6 19 C -5.5 13, -6.6 6, -6.8 0 Z" fill="url(#gLeg)" />
                <circle cx="0" cy="19" r="4.6" fill="url(#gLeg)" />
                <g data-p="lfLo" transform="translate(0 19)">
                  <circle cx="0" cy="0" r="4.6" fill="url(#gLeg)" />
                  <path d="M -4.6 0 A 4.6 4.6 0 0 1 4.6 0 C 4.4 6, 4.2 12, 4.0 18 L -3.8 18 C -4.0 12, -4.3 6, -4.6 0 Z" fill="url(#gLeg)" />
                  <ellipse cx="1.6" cy="19" rx="6.4" ry="3.6" fill="#F3D08E" />
                </g>
              </g>
            </g>
          </g>

          {/* ============ FRONT VIEW ============ */}
          <g data-p="front" opacity="0">
            <g data-p="fwhole">
              <g data-p="ftail" transform="translate(98 104)">
                <path d="M0 0C10-3 21-12 24-27C25-31 22-32 20-29C17-19 10-12-1-8Z" fill="url(#gFur)" />
              </g>
              <ellipse cx="62" cy="103" rx="13" ry="9" fill="url(#gFurD)" />
              <ellipse cx="98" cy="103" rx="13" ry="9" fill="url(#gFurD)" />
              <g data-p="fbody">
                <path d="M60 112C55 94 59 70 80 63C101 70 105 94 100 112Z" fill="url(#gFur)" />
                <path d="M69 70C73 82 87 82 91 70C93 82 89 97 80 101C71 97 67 82 69 70Z" fill="#F7DCA2" />
                <path d="M76 84l4 6 4-6M74 92l6 6 6-6" stroke="#F9E4B8" strokeWidth="1.3" fill="none" opacity="0.8" />
              </g>
              <g>
                <rect x="83" y="83" width="10" height="27" rx="5" fill="url(#gLeg)" />
                <ellipse cx="88" cy="111" rx="6.6" ry="3.6" fill="#F3D08E" />
              </g>
              <g data-p="fpaw" transform="translate(72 85)">
                <rect x="-5" y="-2" width="10" height="27" rx="5" fill="url(#gLeg)" />
                <ellipse cx="0" cy="26" rx="6.6" ry="3.6" fill="#F3D08E" />
              </g>
              <path d="M65 64Q80 73 95 64" stroke="#595AE4" strokeWidth="5" fill="none" strokeLinecap="round" />
              <circle cx="80" cy="70.5" r="3.1" fill="#E8B92C" />
              <g data-p="fhead" transform="translate(0 0)">
                <path d="M65 28C56 30 53 45 55 56C57 63 64 63 66 56C68 46 68 35 65 28Z" fill="url(#gEar)" />
                <path d="M95 28C104 30 107 45 105 56C103 63 96 63 94 56C92 46 92 35 95 28Z" fill="url(#gEar)" />
                <ellipse cx="80" cy="40" rx="17" ry="16" fill="url(#gHead)" />
                <path d="M74 27Q80 24 86 27" stroke="#F9DC9C" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
                <ellipse cx="80" cy="51" rx="10" ry="7.8" fill="url(#gMuz)" />
                <g data-p="fjaw">
                  <path d="M76.5 55.5C76.5 62 83.5 62 83.5 55.5Z" fill="#EE8F8F" />
                </g>
                <path d="M73.5 54Q77 57.5 80 54.5Q83 57.5 86.5 54" stroke="#3A2E2A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                <ellipse cx="80" cy="47.5" rx="4.8" ry="3.5" fill="#2B2730" />
                <circle cx="78.6" cy="46.5" r="1" fill="#fff" opacity="0.6" />
                <g data-p="feye">
                  <ellipse cx="72.5" cy="38.5" rx="2.7" ry="2.9" fill="#2B2730" />
                  <ellipse cx="87.5" cy="38.5" rx="2.7" ry="2.9" fill="#2B2730" />
                  <circle cx="73.4" cy="37.4" r="0.9" fill="#fff" />
                  <circle cx="88.4" cy="37.4" r="0.9" fill="#fff" />
                </g>
                <path d="M69.5 34Q72.5 32 75.5 33.5M84.5 33.5Q87.5 32 90.5 34" stroke="#B9782C" strokeWidth="1.3" fill="none" strokeLinecap="round" />
                <circle cx="69" cy="47" r="3" fill="#F2A39A" opacity="0.45" />
                <circle cx="91" cy="47" r="3" fill="#F2A39A" opacity="0.45" />
              </g>
            </g>
          </g>
        </g>

        {/* 3. Procedural Walking White Kitten (Following in Line Behind the Dog) */}
        <g ref={catElRef} transform="translate(680, 360)">
          <ellipse data-cp="shadow" cx="74" cy="104" rx="40" ry="4" fill="#1A3D4F" opacity="0.14" />

          <g data-cp="body">
            {/* Right Hind Leg (Background) */}
            <g data-cp="rhUp" transform="translate(52 68)">
              <path d="M -8.5 0 C -9 -7, -4 -9.5, 0 -9.5 C 4 -9.5, 8.5 -7, 8 0 C 7.5 5, 5.8 11, 4.0 18 A 4.0 4.0 0 0 1 -4.0 18 C -5.8 11, -8 5, -8.5 0 Z" fill="url(#catGFurD)" />
              <circle cx="0" cy="18" r="4.0" fill="url(#catGFurD)" />
              <g data-cp="rhLo" transform="translate(0 18)">
                <circle cx="0" cy="0" r="4.0" fill="url(#catGFurD)" />
                <path d="M -4.0 0 A 4.0 4.0 0 0 1 4.0 0 C 3.8 5, 3.6 10, 3.4 16 L -3.4 16 C -3.6 10, -3.8 5, -4.0 0 Z" fill="url(#catGFurD)" />
                <ellipse cx="1" cy="17" rx="5.5" ry="3.4" fill="#FFFFFF" />
              </g>
            </g>

            {/* Right Front Leg (Background) */}
            <g data-cp="rfUp" transform="translate(92 68)">
              <path d="M -6.5 0 C -7 -6, -3.5 -8.5, 0 -8.5 C 3.5 -8.5, 7 -6, 6.5 0 C 6.2 5, 5.2 11, 3.8 17 A 3.8 3.8 0 0 1 -3.8 17 C -5.2 11, -6.2 5, -6.5 0 Z" fill="url(#catGFurD)" />
              <circle cx="0" cy="17" r="3.8" fill="url(#catGFurD)" />
              <g data-cp="rfLo" transform="translate(0 17)">
                <circle cx="0" cy="0" r="3.8" fill="url(#catGFurD)" />
                <path d="M -3.8 0 A 3.8 3.8 0 0 1 3.8 0 C 3.6 5, 3.5 10, 3.3 16 L -3.3 16 C -3.5 10, -3.6 5, -3.8 0 Z" fill="url(#catGFurD)" />
                <ellipse cx="1" cy="17" rx="5.5" ry="3.4" fill="#FFFFFF" />
              </g>
            </g>

            {/* Graceful Fluffy White Kitten Tail */}
            <g data-cp="tail" transform="translate(46 58)">
              <path
                d="M 2 0 C -6 -8 -14 -20 -11 -34 C -8 -44 1 -50 7 -54 C 10 -56 6 -59 2 -57 C -7 -52 -16 -41 -16 -28 C -16 -15 -8 -3 2 0 Z"
                fill="url(#catGFur)"
              />
              <path
                d="M -2 -6 C -8 -14 -11 -24 -9 -34"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.9"
              />
              <circle cx="2" cy="-51" r="3.2" fill="#FFFFFF" />
            </g>

            {/* Chubby, Cuddly Kitten Torso */}
            <path
              d="M 46 58 C 46 47 56 42 68 44 L 88 44 C 98 44 106 50 108 60 C 110 70 104 80 94 82 C 86 83 80 81 74 81 L 64 81 C 56 83 49 81 45 74 C 42 68 44 63 46 58 Z"
              fill="url(#catGFur)"
            />
            {/* Top Backline Highlight */}
            <path
              d="M 56 46 C 66 43 78 43 88 44"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.95"
            />
            {/* Tummy Fluff */}
            <path
              d="M 88 78 C 96 80 102 74 104 66 C 105 74 100 81 92 82 Z"
              fill="#FFFFFF"
              opacity="0.85"
            />
            {/* Soft Organic Neck Connection */}
            <path
              d="M 92 54 C 95 44 102 38 110 36 L 120 48 C 116 55 108 60 101 64 Z"
              fill="url(#catGFur)"
            />

            {/* Coral-Red Ribbon Collar with Gold Bell */}
            <path d="M 98 52 Q 106 57 114 48" stroke="#FF5470" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="106" cy="56" r="2.8" fill="#FFD166" />
            <circle cx="105.5" cy="55.5" r="0.8" fill="#FFF" />

            {/* Kitten Head */}
            <g data-cp="head" transform="translate(0 0)">
              {/* Cute Pointed Cat Ears */}
              <g data-cp="ear">
                <path d="M 104 26 L 100 10 L 112 18 Z" fill="url(#catGFur)" />
                <path d="M 104 23 L 102 14 L 110 18 Z" fill="url(#catGEar)" />
                <path d="M 118 20 L 128 8 L 131 23 Z" fill="url(#catGFur)" />
                <path d="M 119 20 L 126 12 L 129 22 Z" fill="url(#catGEar)" />
              </g>

              {/* Head Base (Chubby Cute Cheeks) */}
              <ellipse cx="116" cy="37" rx="16.5" ry="15" fill="url(#catGHead)" />
              <path d="M 110 24 Q 116 21 122 24" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.9" />

              {/* Cheeks & Muzzle */}
              <ellipse cx="123" cy="40" rx="8" ry="6.2" fill="#FFFFFF" />
              {/* Tiny Cute Pink Nose */}
              <path d="M 125 36.5 L 129 36.5 L 127 39 Z" fill="#FF8BA0" />
              {/* Sweet Cat Smile Line */}
              <path d="M 124 40.5 Q 126 42.5 127.5 40.5 Q 129 42.5 131 40.5" stroke="#7E7292" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              {/* Soft Pink Cheek Blush */}
              <circle cx="120" cy="42" r="3.2" fill="#FFBCC9" opacity="0.5" />

              {/* Sparkling Sapphire Kitten Eyes */}
              <g data-cp="eye">
                <ellipse cx="119" cy="32" rx="3.6" ry="4.2" fill="#1C8CE2" />
                <ellipse cx="119.3" cy="32" rx="1.6" ry="3.4" fill="#0C3D66" />
                <circle cx="120.2" cy="30.2" r="1.3" fill="#FFFFFF" />
                <circle cx="117.8" cy="33.8" r="0.7" fill="#FFFFFF" />
              </g>
              <path d="M 115 27 Q 119 25 123 27.5" stroke="#9A92AB" strokeWidth="1.2" strokeLinecap="round" fill="none" />

              {/* Fine White Whiskers */}
              <path
                d="M 126 39 L 140 37 M 126 41 L 142 42 M 126 43 L 139 46 M 117 39 L 105 37 M 117 41 L 103 42 M 117 43 L 106 46"
                stroke="#FFFFFF"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.95"
              />
            </g>

            {/* Left Hind Leg (Foreground) */}
            <g data-cp="lhUp" transform="translate(56 70)">
              <path d="M -8.5 0 C -9 -7, -4 -9.5, 0 -9.5 C 4 -9.5, 8.5 -7, 8 0 C 7.5 5, 5.8 11, 4.0 18 A 4.0 4.0 0 0 1 -4.0 18 C -5.8 11, -8 5, -8.5 0 Z" fill="url(#catGFur)" />
              <path d="M -8 1 C -10 6, -9 11, -6 15" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
              <circle cx="0" cy="18" r="4.0" fill="url(#catGFur)" />
              <g data-cp="lhLo" transform="translate(0 18)">
                <circle cx="0" cy="0" r="4.0" fill="url(#catGFur)" />
                <path d="M -4.0 0 A 4.0 4.0 0 0 1 4.0 0 C 3.8 5, 3.6 10, 3.4 16 L -3.4 16 C -3.6 10, -3.8 5, -4.0 0 Z" fill="url(#catGFur)" />
                <ellipse cx="1" cy="17" rx="5.8" ry="3.5" fill="#FFFFFF" />
              </g>
            </g>

            {/* Left Front Leg (Foreground) */}
            <g data-cp="lfUp" transform="translate(96 70)">
              <path d="M -6.5 0 C -7 -6, -3.5 -8.5, 0 -8.5 C 3.5 -8.5, 7 -6, 6.5 0 C 6.2 5, 5.2 11, 3.8 17 A 3.8 3.8 0 0 1 -3.8 17 C -5.2 11, -6.2 5, -6.5 0 Z" fill="url(#catGFur)" />
              <circle cx="0" cy="17" r="3.8" fill="url(#catGFur)" />
              <g data-cp="lfLo" transform="translate(0 17)">
                <circle cx="0" cy="0" r="3.8" fill="url(#catGFur)" />
                <path d="M -3.8 0 A 3.8 3.8 0 0 1 3.8 0 C 3.6 5, 3.5 10, 3.3 16 L -3.3 16 C -3.5 10, -3.6 5, -3.8 0 Z" fill="url(#catGFur)" />
                <ellipse cx="1" cy="17" rx="5.8" ry="3.5" fill="#FFFFFF" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
