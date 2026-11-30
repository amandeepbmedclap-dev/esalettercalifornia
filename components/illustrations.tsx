"use client";

import React from "react";

export function DaisyFlower({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g stroke="#2B1B3D" strokeWidth="1.3" strokeLinejoin="round">
        <circle cx="12" cy="4.5" r="3.2" fill="#FFFFFF" />
        <circle cx="17.3" cy="6.7" r="3.2" fill="#FFFFFF" />
        <circle cx="19.5" cy="12" r="3.2" fill="#FFFFFF" />
        <circle cx="17.3" cy="17.3" r="3.2" fill="#FFFFFF" />
        <circle cx="12" cy="19.5" r="3.2" fill="#FFFFFF" />
        <circle cx="6.7" cy="17.3" r="3.2" fill="#FFFFFF" />
        <circle cx="4.5" cy="12" r="3.2" fill="#FFFFFF" />
        <circle cx="6.7" cy="6.7" r="3.2" fill="#FFFFFF" />
        <circle cx="12" cy="12" r="3.8" fill="#FBBF24" />
      </g>
    </svg>
  );
}

// 1. Hero Puppy Illustration (Handcrafted SVG with sticker border)
export function HeroDogIllustration({ className = "w-full max-w-lg" }: { className?: string }) {
  return (
    <div className={`relative ${className} select-none`}>
      <svg
        viewBox="0 0 440 330"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-2xl"
      >
        <defs>
          <filter id="hero-dog-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#2B1B3D" floodOpacity="0.18" />
          </filter>
        </defs>

        <g filter="url(#hero-dog-shadow)">
          {/* Thick White Sticker Border Path */}
          <path
            d="M 110 270 
               C 65 275, 30 250, 40 215 
               C 45 185, 65 170, 85 155 
               C 70 120, 105 85, 145 80 
               C 185 75, 220 90, 235 115 
               C 275 80, 340 90, 360 140 
               C 385 100, 420 120, 410 160 
               C 425 185, 420 225, 395 255 
               C 370 280, 330 280, 290 275 
               C 255 285, 160 285, 110 270 Z"
            fill="#FFFFFF"
          />

          {/* Golden Yellow Patches on Back & Hip */}
          <path
            d="M 230 135 
               C 260 120, 330 130, 360 190 
               C 370 215, 355 250, 325 250 
               C 300 250, 285 210, 250 180 
               C 235 165, 225 145, 230 135 Z"
            fill="#F59E0B"
          />

          {/* Playful Upright Tail */}
          <path
            d="M 345 155 
               C 365 105, 395 85, 400 95 
               C 410 115, 385 170, 360 175 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Golden tip on tail */}
          <path
            d="M 385 100 C 395 90 402 98 398 112 C 390 115 385 108 385 100 Z"
            fill="#F59E0B"
          />

          {/* Dog Body */}
          <path
            d="M 220 150 
               C 265 140, 355 160, 355 230 
               C 355 255, 325 260, 285 255 
               C 270 225, 245 215, 215 230 
               C 205 185, 210 160, 220 150 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Back Paw */}
          <path
            d="M 320 235 C 335 235 348 245 340 258 C 330 265 310 265 305 252 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="3.5"
          />

          {/* Left Floppy Golden Ear (Viewer's left) */}
          <path
            d="M 120 145 C 90 140 85 180 95 210 C 105 225 125 225 130 205 C 135 180 130 155 120 145 Z"
            fill="#F59E0B"
            stroke="#2B1B3D"
            strokeWidth="4"
          />

          {/* Right Raised Golden Ear (Viewer's right) */}
          <path
            d="M 205 135 C 235 130 250 165 240 190 C 230 205 215 205 205 190 C 198 170 195 150 205 135 Z"
            fill="#F59E0B"
            stroke="#2B1B3D"
            strokeWidth="4"
          />

          {/* Big Puppy Head */}
          <path
            d="M 125 155 
               C 118 125, 155 98, 195 105 
               C 235 112, 252 145, 245 185 
               C 238 225, 185 240, 148 220 
               C 125 208, 120 180, 125 155 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Happy Puppy Eyes with Highlights */}
          <ellipse cx="152" cy="154" rx="5.5" ry="7.5" fill="#2B1B3D" />
          <ellipse cx="196" cy="156" rx="5.5" ry="7.5" fill="#2B1B3D" />
          <circle cx="150" cy="151" r="2" fill="#FFFFFF" />
          <circle cx="194" cy="153" r="2" fill="#FFFFFF" />

          {/* Cute Black Button Nose */}
          <path
            d="M 164 172 C 167 167 179 167 182 172 C 182 178 173 183 173 183 C 173 183 164 178 164 172 Z"
            fill="#2B1B3D"
          />

          {/* Smiling Mouth */}
          <path
            d="M 156 184 Q 173 196 190 184"
            stroke="#2B1B3D"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Pink Tongue Hanging Out */}
          <path
            d="M 166 188 C 163 205 178 216 186 204 C 190 197 185 187 180 186 Z"
            fill="#FB7185"
            stroke="#2B1B3D"
            strokeWidth="3"
          />

          {/* Soft Rosy Cheeks */}
          <ellipse cx="135" cy="175" rx="6" ry="4" fill="#FDA4AF" opacity="0.75" />
          <ellipse cx="212" cy="177" rx="6" ry="4" fill="#FDA4AF" opacity="0.75" />

          {/* Front Paws Reaching Forward */}
          <path
            d="M 142 235 C 136 258 160 270 182 264 C 192 258 190 245 184 235 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="3.8"
          />
          <path
            d="M 190 240 C 202 264 228 270 246 258 C 252 246 240 234 230 234 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="3.8"
          />

          {/* Toe divisions */}
          <path d="M 154 255 L 157 263" stroke="#2B1B3D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 168 257 L 171 264" stroke="#2B1B3D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 212 257 L 215 264" stroke="#2B1B3D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 226 255 L 229 262" stroke="#2B1B3D" strokeWidth="2.8" strokeLinecap="round" />

          {/* White Fluffy Cloud Puffs Around Paws */}
          <path
            d="M 115 268 
               Q 128 255 140 264 
               Q 158 252 172 268 
               Q 192 254 210 266 
               Q 228 252 245 268 
               Q 262 255 275 266"
            stroke="#2B1B3D"
            strokeWidth="3.2"
            fill="#FFFFFF"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

// 2. Running Puppy in Subscription Banner (Handcrafted SVG)
export function RunningDogIllustration({ className = "w-full max-w-sm" }: { className?: string }) {
  return (
    <div className={`relative ${className} select-none`}>
      <svg
        viewBox="0 0 360 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-2xl"
      >
        <defs>
          <filter id="run-dog-shadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#14532D" floodOpacity="0.2" />
          </filter>
        </defs>

        <g filter="url(#run-dog-shadow)">
          {/* White Sticker Contour */}
          <path
            d="M 55 140 
               C 35 90, 85 40, 130 65 
               C 175 40, 235 50, 255 95 
               C 290 105, 305 165, 270 200 
               C 245 245, 185 255, 130 245 
               C 85 245, 45 190, 55 140 Z"
            fill="#FFFFFF"
          />

          {/* Flying Tail */}
          <path
            d="M 75 125 C 50 80 80 55 92 72 C 104 90 98 125 86 142 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Golden Patch on Back */}
          <path
            d="M 95 145 C 112 132 165 138 182 168 C 176 185 148 190 120 178 Z"
            fill="#F59E0B"
          />

          {/* Body in Running Leap */}
          <path
            d="M 90 145 C 118 132 190 150 202 195 C 196 222 150 234 112 216 C 90 205 80 172 90 145 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Back Paws Kicking Back */}
          <path
            d="M 102 210 C 85 225 68 232 68 220 C 68 208 85 198 102 198 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="3.5"
          />

          {/* Golden Ears Blown in the Wind */}
          <path
            d="M 152 110 C 130 98 122 128 135 145 C 146 156 164 150 164 132 Z"
            fill="#F59E0B"
            stroke="#2B1B3D"
            strokeWidth="3.5"
          />
          <path
            d="M 215 116 C 238 105 255 122 248 138 C 242 155 225 155 215 138 Z"
            fill="#F59E0B"
            stroke="#2B1B3D"
            strokeWidth="3.5"
          />

          {/* Happy Head */}
          <path
            d="M 158 132 C 152 105 192 88 225 100 C 258 112 265 145 252 178 C 240 210 192 218 165 194 C 148 176 152 154 158 132 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="4"
          />

          {/* Joyful Big Eyes */}
          <ellipse cx="192" cy="144" rx="5" ry="7" fill="#2B1B3D" />
          <ellipse cx="232" cy="150" rx="5" ry="7" fill="#2B1B3D" />
          <circle cx="190" cy="142" r="1.8" fill="#FFFFFF" />
          <circle cx="230" cy="148" r="1.8" fill="#FFFFFF" />

          {/* Black Nose */}
          <ellipse cx="214" cy="162" rx="6.5" ry="5" fill="#2B1B3D" />

          {/* Open Mouth with Tongue */}
          <path
            d="M 204 172 C 204 188 230 192 238 176"
            fill="#2B1B3D"
            stroke="#2B1B3D"
            strokeWidth="3"
          />
          <path
            d="M 212 178 C 210 192 226 200 232 188 Z"
            fill="#FB7185"
          />

          {/* Front Running Legs Stretched Forward */}
          <path
            d="M 186 205 C 192 238 214 250 226 244 C 232 232 220 216 204 205 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="3.5"
          />
          <path
            d="M 215 205 C 226 232 248 244 260 238 C 264 226 252 214 238 205 Z"
            fill="#FFFFFF"
            stroke="#2B1B3D"
            strokeWidth="3.5"
          />

          {/* Golden speed streaks below paws */}
          <path d="M 65 245 L 125 245" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 45 255 L 95 255" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

// 3. Sitting Puppy Mascot for Footer (Handcrafted SVG)
export function SittingDogIllustration({ className = "w-40 h-40" }: { className?: string }) {
  return (
    <div className={`relative ${className} select-none`}>
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-xl"
      >
        {/* Daisy on the left */}
        <g transform="translate(18, 125)">
          <DaisyFlower className="w-11 h-11" />
        </g>

        {/* White Sticker Border */}
        <path
          d="M 75 130 
             C 65 75, 115 42, 158 48 
             C 202 54, 222 88, 218 142 
             C 218 185, 205 230, 155 235 
             C 100 235, 72 195, 75 130 Z"
          fill="#FFFFFF"
        />

        {/* Golden Floppy Ears */}
        <path
          d="M 96 86 C 80 80 74 118 90 140 C 102 150 112 140 112 118 Z"
          fill="#F59E0B"
          stroke="#2B1B3D"
          strokeWidth="3.5"
        />
        <path
          d="M 178 92 C 195 86 206 118 195 140 C 184 150 172 140 172 118 Z"
          fill="#F59E0B"
          stroke="#2B1B3D"
          strokeWidth="3.5"
        />

        {/* Head */}
        <circle cx="144" cy="115" r="42" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="4" />

        {/* Eyes */}
        <ellipse cx="130" cy="112" rx="4.5" ry="6" fill="#2B1B3D" />
        <ellipse cx="158" cy="112" rx="4.5" ry="6" fill="#2B1B3D" />
        <circle cx="128.5" cy="110.5" r="1.8" fill="#FFFFFF" />
        <circle cx="156.5" cy="110.5" r="1.8" fill="#FFFFFF" />

        {/* Nose & Smile */}
        <ellipse cx="144" cy="125" rx="5.5" ry="4.5" fill="#2B1B3D" />
        <path
          d="M 136 134 Q 144 141 152 134"
          stroke="#2B1B3D"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        {/* Golden Collar */}
        <path
          d="M 122 152 C 133 158 155 158 166 152"
          stroke="#F59E0B"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Sitting Body */}
        <path
          d="M 116 156 C 110 188 110 216 126 226 C 138 226 150 226 162 226 C 178 216 178 188 172 156 Z"
          fill="#FFFFFF"
          stroke="#2B1B3D"
          strokeWidth="4"
        />

        {/* Front Paws */}
        <rect x="128" y="196" width="13" height="26" rx="6.5" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="3" />
        <rect x="148" y="196" width="13" height="26" rx="6.5" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="3" />
      </svg>
    </div>
  );
}

// 4. Pure Vector Product Packaging Artworks
export function ProductImage({ type }: { type: string }) {
  switch (type) {
    case "dog-food":
      return (
        <svg viewBox="0 0 180 180" className="w-32 h-32 mx-auto" fill="none">
          {/* Kibble Bag */}
          <path d="M 50 42 L 130 42 L 140 138 L 40 138 Z" fill="#EAB308" stroke="#2B1B3D" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 50 42 L 40 138" stroke="#CA8A04" strokeWidth="2.5" />
          {/* Paw & Plate Navy Banner */}
          <rect x="46" y="88" width="88" height="26" rx="3.5" fill="#1E293B" />
          <text x="90" y="102" fill="#FFFFFF" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="0.5">PAW & PLATE</text>
          <text x="90" y="110" fill="#E2E8F0" fontSize="5.5" fontWeight="600" textAnchor="middle">All-Natural Kibble</text>
          {/* Dog silhouette in white circle */}
          <circle cx="90" cy="67" r="16" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="1.5" />
          <path d="M 84 68 Q 90 62 96 68 Q 90 74 84 68 Z" fill="#EAB308" />
          {/* Scattered Kibble Pellets */}
          <ellipse cx="42" cy="148" rx="4.5" ry="3" fill="#78350F" />
          <ellipse cx="54" cy="146" rx="4" ry="3" fill="#78350F" />
          <ellipse cx="65" cy="149" rx="3.5" ry="2.5" fill="#78350F" />
        </svg>
      );
    case "cat-food":
      return (
        <svg viewBox="0 0 180 180" className="w-32 h-32 mx-auto" fill="none">
          {/* Cat Food Bag */}
          <path d="M 50 42 L 130 42 L 140 138 L 40 138 Z" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="3.2" strokeLinejoin="round" />
          {/* Paw & Plate Navy Banner */}
          <rect x="46" y="88" width="88" height="26" rx="3.5" fill="#1E293B" />
          <text x="90" y="102" fill="#FFFFFF" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="0.5">PAW & PLATE</text>
          <text x="90" y="110" fill="#E2E8F0" fontSize="5.5" fontWeight="600" textAnchor="middle">All-Natural Feline Feast</text>
          {/* Cat silhouette */}
          <circle cx="90" cy="67" r="16" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="1.5" />
          <path d="M 82 61 L 86 67 L 82 73 Z" fill="#2B1B3D" />
          <path d="M 98 61 L 94 67 L 98 73 Z" fill="#2B1B3D" />
          {/* Kibbles */}
          <circle cx="42" cy="148" r="3.5" fill="#92400E" />
          <circle cx="52" cy="146" r="3" fill="#92400E" />
        </svg>
      );
    case "pet-bed":
      return (
        <svg viewBox="0 0 200 150" className="w-36 h-28 mx-auto" fill="none">
          {/* Comfy Orthopedic Pet Bed */}
          <rect x="25" y="48" width="150" height="62" rx="20" fill="#FDE68A" stroke="#2B1B3D" strokeWidth="3.2" />
          <rect x="36" y="58" width="128" height="46" rx="14" fill="#FEF3C7" />
          {/* Sleeping Golden Puppy */}
          <ellipse cx="102" cy="78" rx="32" ry="18" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="2.2" />
          <circle cx="82" cy="75" r="14" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="2.2" />
          <ellipse cx="78" cy="74" rx="4" ry="2.2" fill="#78350F" />
          <path d="M 77 78 Q 80 82 84 78" stroke="#2B1B3D" strokeWidth="1.8" fill="none" />
          {/* Paw & Plate Banner */}
          <rect x="58" y="104" width="84" height="22" rx="3.5" fill="#1E293B" />
          <text x="100" y="115" fill="#FFFFFF" fontSize="8" fontWeight="900" textAnchor="middle">PAW & PLATE</text>
          <text x="100" y="122" fill="#E2E8F0" fontSize="5" textAnchor="middle">Orthopedic Pet Bed</text>
        </svg>
      );
    case "dog-toy":
      return (
        <svg viewBox="0 0 200 150" className="w-36 h-28 mx-auto" fill="none">
          {/* Playful Pup Playing with Ball */}
          <ellipse cx="70" cy="86" rx="30" ry="20" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="2.8" />
          <circle cx="92" cy="75" r="16" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="2.8" />
          <path d="M 98 75 L 105 80 L 100 84" stroke="#2B1B3D" strokeWidth="1.8" />
          <path d="M 42 80 Q 36 64 48 62" stroke="#2B1B3D" strokeWidth="2.8" fill="none" />
          {/* Front paws touching blue ball */}
          <path d="M 92 92 L 106 95" stroke="#2B1B3D" strokeWidth="3.5" strokeLinecap="round" />
          {/* Interactive Blue Toy Ball */}
          <circle cx="132" cy="88" r="20" fill="#38BDF8" stroke="#2B1B3D" strokeWidth="3" />
          <circle cx="127" cy="83" r="3.5" fill="#0284C7" />
          <circle cx="138" cy="83" r="3.5" fill="#0284C7" />
          <circle cx="132" cy="94" r="4" fill="#0284C7" />
          {/* Paw & Plate Banner */}
          <rect x="58" y="112" width="84" height="22" rx="3.5" fill="#1E293B" />
          <text x="100" y="123" fill="#FFFFFF" fontSize="8" fontWeight="900" textAnchor="middle">PAW & PLATE</text>
          <text x="100" y="130" fill="#E2E8F0" fontSize="5" textAnchor="middle">Interactive Dog Toy</text>
        </svg>
      );
    case "grooming-kit":
      return (
        <svg viewBox="0 0 200 150" className="w-36 h-28 mx-auto" fill="none">
          {/* Navy Grooming Tote Bag */}
          <path d="M 48 74 L 152 74 L 144 122 L 56 122 Z" fill="#1E3A8A" stroke="#2B1B3D" strokeWidth="3.2" strokeLinejoin="round" />
          <path d="M 72 74 C 72 54 128 54 128 74" stroke="#2B1B3D" strokeWidth="3.2" fill="none" />
          {/* Brushes & Tools Sticking Out */}
          <rect x="64" y="46" width="16" height="32" rx="2.5" fill="#D97706" stroke="#2B1B3D" strokeWidth="2.2" />
          <circle cx="102" cy="50" r="7" stroke="#2B1B3D" strokeWidth="2.2" fill="#E2E8F0" />
          <rect x="118" y="48" width="12" height="28" rx="3.5" fill="#06B6D4" stroke="#2B1B3D" strokeWidth="2.2" />
          {/* Folded Towel */}
          <rect x="136" y="98" width="32" height="22" rx="6" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="2.2" />
          {/* Paw & Plate Banner */}
          <rect x="58" y="108" width="84" height="22" rx="3.5" fill="#1E293B" />
          <text x="100" y="119" fill="#FFFFFF" fontSize="8" fontWeight="900" textAnchor="middle">PAW & PLATE</text>
          <text x="100" y="126" fill="#E2E8F0" fontSize="5" textAnchor="middle">Grooming & Hygiene Kit</text>
        </svg>
      );
    case "supplements":
      return (
        <svg viewBox="0 0 180 180" className="w-32 h-32 mx-auto" fill="none">
          {/* Medicine Bottle */}
          <rect x="68" y="38" width="44" height="16" rx="3.5" fill="#1E293B" stroke="#2B1B3D" strokeWidth="2.8" />
          <rect x="56" y="54" width="68" height="82" rx="12" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="3.2" />
          <rect x="56" y="68" width="68" height="48" fill="#FFFFFF" />
          {/* Green Health Leaf on label */}
          <path d="M 90 80 C 95 75 100 82 90 94 C 80 82 85 75 90 80 Z" fill="#84CC16" />
          {/* Tablets beside */}
          <circle cx="134" cy="132" r="5" fill="#FEF08A" stroke="#2B1B3D" strokeWidth="1.8" />
          <circle cx="144" cy="130" r="4" fill="#FEF08A" stroke="#2B1B3D" strokeWidth="1.8" />
          {/* Paw & Plate Banner */}
          <rect x="46" y="130" width="88" height="24" rx="3.5" fill="#1E293B" />
          <text x="90" y="141" fill="#FFFFFF" fontSize="8" fontWeight="900" textAnchor="middle">PAW & PLATE</text>
          <text x="90" y="148" fill="#E2E8F0" fontSize="5" textAnchor="middle">Daily Health Supplements</text>
        </svg>
      );
    default:
      return null;
  }
}

// 5. Pure Vector Care Guide Graphics
export function GuideCardGraphic({ type }: { type: string }) {
  switch (type) {
    case "nutrition":
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 130" className="w-44 h-32" fill="none">
            {/* Dog food bowl */}
            <path d="M 38 80 Q 100 102 162 80 L 150 102 Q 100 120 50 102 Z" fill="#FDE047" stroke="#2B1B3D" strokeWidth="3.5" />
            {/* Kibble heap */}
            <path d="M 46 79 Q 100 48 154 79 Z" fill="#92400E" stroke="#2B1B3D" strokeWidth="3" />
            {/* Green Leaf sprouting */}
            <path d="M 100 60 C 88 42 105 28 116 36 C 116 52 105 60 100 60 Z" fill="#22C55E" stroke="#2B1B3D" strokeWidth="2.5" />
          </svg>
          <div className="flex items-center gap-2 mt-2">
            <div className="bg-[#1E293B] text-white px-3.5 py-1.5 rounded text-center shadow-md">
              <p className="text-[10px] font-black tracking-wider leading-none">PAW & PLATE</p>
              <p className="text-[7px] text-gray-300 leading-none mt-0.5">Feeding & Nutrition Tips</p>
            </div>
            <DaisyFlower className="w-5 h-5 ml-1" />
          </div>
        </div>
      );
    case "health":
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 130" className="w-44 h-32" fill="none">
            {/* Medical Cross */}
            <path
              d="M 78 32 H 122 V 58 H 148 V 102 H 122 V 128 H 78 V 102 H 52 V 58 H 78 Z"
              fill="#1E293B"
            />
            {/* Golden Heart in Cross */}
            <path
              d="M 100 66 C 94 58 83 62 83 71 C 83 82 100 91 100 91 C 100 91 117 82 117 71 C 117 62 106 58 100 66 Z"
              fill="#F59E0B"
            />
            {/* Bandaged Puppy & Kitten beside */}
            <circle cx="132" cy="94" r="16" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="2.2" />
            <ellipse cx="128" cy="92" rx="2.2" ry="3.2" fill="#2B1B3D" />
            <ellipse cx="136" cy="92" rx="2.2" ry="3.2" fill="#2B1B3D" />
            <rect x="122" y="83" width="18" height="4.5" rx="2" fill="#FDA4AF" stroke="#2B1B3D" strokeWidth="1.2" />
          </svg>
          <div className="flex items-center gap-2 mt-2">
            <div className="bg-[#1E293B] text-white px-3.5 py-1.5 rounded text-center shadow-md">
              <p className="text-[10px] font-black tracking-wider leading-none">PAW & PLATE</p>
              <p className="text-[7px] text-gray-300 leading-none mt-0.5">Common Pet Health Issues</p>
            </div>
            <DaisyFlower className="w-5 h-5 ml-1" />
          </div>
        </div>
      );
    case "behavior":
      return (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 130" className="w-44 h-32" fill="none">
            {/* Puppy sitting */}
            <ellipse cx="72" cy="92" rx="18" ry="22" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="2.8" />
            <circle cx="72" cy="67" r="16" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="2.8" />
            <ellipse cx="68" cy="65" rx="2.2" ry="3.2" fill="#2B1B3D" />
            <ellipse cx="76" cy="65" rx="2.2" ry="3.2" fill="#2B1B3D" />
            {/* Thought bubble with road trip */}
            <ellipse cx="124" cy="48" rx="26" ry="20" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="2.2" />
            <circle cx="95" cy="58" r="4" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="1.8" />
            <circle cx="89" cy="62" r="2.2" fill="#FFFFFF" stroke="#2B1B3D" strokeWidth="1.2" />
            {/* Car in thought bubble */}
            <rect x="111" y="47" width="24" height="11" rx="3.5" fill="#F59E0B" />
            <circle cx="117" cy="58" r="3.2" fill="#1E293B" />
            <circle cx="130" cy="58" r="3.2" fill="#1E293B" />
            {/* Keys & treat bag */}
            <rect x="116" y="86" width="18" height="20" rx="4.5" fill="#F59E0B" stroke="#2B1B3D" strokeWidth="2.2" />
            <circle cx="105" cy="95" r="7" stroke="#2B1B3D" strokeWidth="2.2" fill="none" />
          </svg>
          <div className="flex items-center gap-2 mt-2">
            <div className="bg-[#1E293B] text-white px-3.5 py-1.5 rounded text-center shadow-md">
              <p className="text-[10px] font-black tracking-wider leading-none">PAW & PLATE</p>
              <p className="text-[7px] text-gray-300 leading-none mt-0.5">Behavior & Training Advice</p>
            </div>
            <DaisyFlower className="w-5 h-5 ml-1" />
          </div>
        </div>
      );
    default:
      return null;
  }
}
