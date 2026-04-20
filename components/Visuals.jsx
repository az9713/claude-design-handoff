"use client";

// Product visuals for AI Apple — rendered with SVG/CSS since we don't
// have product photography. Aim: premium, product-shot feel.

export function AIGlasses({ w = 520 }) {
  return (
    <svg viewBox="0 0 520 300" width={w} style={{ maxWidth: "100%", height: "auto" }} aria-hidden>
      <defs>
        <linearGradient id="gl-frame" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a2a2c" />
          <stop offset="1" stopColor="#0a0a0b" />
        </linearGradient>
        <linearGradient id="gl-lens" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1a4a38" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#0e2a21" stopOpacity="0.8" />
          <stop offset="1" stopColor="#040a08" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="gl-glint" cx="0.3" cy="0.3">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <filter id="gl-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <ellipse cx="260" cy="250" rx="190" ry="12" fill="rgba(0,0,0,0.18)" filter="url(#gl-shadow)" />
      <path d="M30 140 Q50 135 70 140 L90 150" stroke="url(#gl-frame)" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M430 150 L450 140 Q470 135 490 140" stroke="url(#gl-frame)" strokeWidth="8" fill="none" strokeLinecap="round" />
      <rect x="80" y="110" width="160" height="85" rx="22" fill="url(#gl-frame)" />
      <rect x="88" y="118" width="144" height="69" rx="16" fill="url(#gl-lens)" />
      <rect x="88" y="118" width="144" height="69" rx="16" fill="url(#gl-glint)" />
      <rect x="280" y="110" width="160" height="85" rx="22" fill="url(#gl-frame)" />
      <rect x="288" y="118" width="144" height="69" rx="16" fill="url(#gl-lens)" />
      <rect x="288" y="118" width="144" height="69" rx="16" fill="url(#gl-glint)" />
      <path d="M235 145 Q260 135 285 145" stroke="url(#gl-frame)" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="410" cy="132" r="4" fill="#f5c945" />
      <circle cx="410" cy="132" r="2" fill="#fff" opacity="0.8" />
    </svg>
  );
}

export function AIPendant({ w = 260 }) {
  return (
    <svg viewBox="0 0 260 320" width={w} style={{ maxWidth: "100%", height: "auto" }} aria-hidden>
      <defs>
        <linearGradient id="pd-body" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1a1a1c" />
          <stop offset="0.5" stopColor="#3a3a3c" />
          <stop offset="1" stopColor="#0a0a0b" />
        </linearGradient>
        <radialGradient id="pd-glow" cx="0.5" cy="0.4">
          <stop offset="0" stopColor="#f5c945" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f5c945" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M130 10 L130 80" stroke="#888" strokeWidth="1.5" fill="none" strokeDasharray="2,2" />
      <circle cx="130" cy="88" r="10" fill="none" stroke="#888" strokeWidth="2" />
      <ellipse cx="130" cy="200" rx="85" ry="95" fill="url(#pd-body)" />
      <circle cx="130" cy="195" r="35" fill="url(#pd-glow)" />
      <circle cx="130" cy="195" r="22" fill="none" stroke="#f5c945" strokeWidth="1" opacity="0.6" />
      <circle cx="130" cy="195" r="14" fill="none" stroke="#f5c945" strokeWidth="1" opacity="0.4" />
      <circle cx="130" cy="195" r="4" fill="#f5c945" />
      <ellipse cx="105" cy="150" rx="25" ry="40" fill="#fff" opacity="0.12" />
    </svg>
  );
}

export function AIEarbuds({ w = 320 }) {
  return (
    <svg viewBox="0 0 320 200" width={w} style={{ maxWidth: "100%", height: "auto" }} aria-hidden>
      <defs>
        <linearGradient id="eb-case" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f8f8fa" />
          <stop offset="1" stopColor="#c8c8ce" />
        </linearGradient>
        <linearGradient id="eb-pod" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d0d0d4" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="180" rx="140" ry="8" fill="rgba(0,0,0,0.15)" />
      <rect x="40" y="40" width="240" height="130" rx="30" fill="url(#eb-case)" />
      <rect x="40" y="40" width="240" height="6" rx="3" fill="rgba(0,0,0,0.08)" />
      <g>
        <ellipse cx="115" cy="105" rx="34" ry="42" fill="url(#eb-pod)" />
        <circle cx="115" cy="100" r="12" fill="#1a1a1c" />
        <rect x="113" y="112" width="4" height="30" rx="2" fill="url(#eb-pod)" />
      </g>
      <g>
        <ellipse cx="205" cy="105" rx="34" ry="42" fill="url(#eb-pod)" />
        <circle cx="205" cy="100" r="12" fill="#1a1a1c" />
        <rect x="203" y="112" width="4" height="30" rx="2" fill="url(#eb-pod)" />
      </g>
      <circle cx="160" cy="160" r="3" fill="#f5c945" />
    </svg>
  );
}

export function AIRing({ w = 240 }) {
  return (
    <svg viewBox="0 0 240 240" width={w} style={{ maxWidth: "100%", height: "auto" }} aria-hidden>
      <defs>
        <linearGradient id="rg-body" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#4a4a4e" />
          <stop offset="0.5" stopColor="#1a1a1c" />
          <stop offset="1" stopColor="#2a2a2e" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="210" rx="80" ry="8" fill="rgba(0,0,0,0.18)" />
      <ellipse cx="120" cy="120" rx="85" ry="70" fill="url(#rg-body)" />
      <ellipse cx="120" cy="120" rx="55" ry="42" fill="#0a0a0b" />
      <ellipse cx="120" cy="105" rx="50" ry="10" fill="rgba(255,255,255,0.08)" />
      <circle cx="120" cy="80" r="4" fill="#f5c945" />
    </svg>
  );
}

export function TeamScene() {
  return (
    <svg viewBox="0 0 300 280" width="100%" style={{ height: "100%" }} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="ts-bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a3a2a" />
          <stop offset="1" stopColor="#0a1a15" />
        </linearGradient>
      </defs>
      <rect width="300" height="280" fill="url(#ts-bg)" />
      <g opacity="0.85">
        <circle cx="100" cy="130" r="32" fill="#d4a574" />
        <path d="M60 220 Q60 180 100 175 Q140 180 140 220 L140 280 L60 280 Z" fill="#5a6a52" />
        <circle cx="95" cy="128" r="3" fill="#2a1a10" />
        <circle cx="110" cy="128" r="3" fill="#2a1a10" />
      </g>
      <g opacity="0.85">
        <circle cx="200" cy="140" r="34" fill="#e8c39a" />
        <path d="M155 230 Q155 185 200 180 Q245 185 245 230 L245 280 L155 280 Z" fill="#8a5a3a" />
        <circle cx="195" cy="138" r="3" fill="#2a1a10" />
        <circle cx="210" cy="138" r="3" fill="#2a1a10" />
        <path d="M170 115 Q200 95 230 115 Q225 130 215 125 Q200 115 185 125 Q175 130 170 115" fill="#4a3020" />
      </g>
    </svg>
  );
}

export function CraftScene() {
  return (
    <svg viewBox="0 0 400 300" width="100%" style={{ height: "100%" }} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="cs-bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a1f15" />
          <stop offset="1" stopColor="#0e0a05" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#cs-bg)" />
      <rect x="0" y="220" width="400" height="80" fill="#3a2a1c" />
      <rect x="0" y="215" width="400" height="8" fill="#4a3624" />
      <circle cx="320" cy="80" r="30" fill="#f5c945" opacity="0.9" />
      <circle cx="320" cy="80" r="48" fill="#f5c945" opacity="0.15" />
      <path d="M320 50 L320 30 L280 20" stroke="#2a1a10" strokeWidth="3" fill="none" />
      <rect x="140" y="170" width="120" height="50" rx="10" fill="#1a1a1c" />
      <circle cx="200" cy="195" r="12" fill="#f5c945" />
      <path d="M80 220 Q90 180 120 190 L140 200 L145 215 L75 215 Z" fill="#c89a6a" />
    </svg>
  );
}

export function Portrait({ seed = 0, bg = "#0e2a21" }) {
  const skins = ["#d4a574", "#e8c39a", "#c89a6a", "#f0c8a0", "#b88a5a", "#e0b888"];
  const hairs = ["#2a1a10", "#4a3020", "#1a1008", "#3a2515", "#5a3a20", "#2a1a10"];
  const skin = skins[seed % skins.length];
  const hair = hairs[seed % hairs.length];
  return (
    <svg viewBox="0 0 120 120" width="100%" style={{ height: "100%" }} aria-hidden>
      <rect width="120" height="120" fill={bg} />
      <circle cx="60" cy="55" r="24" fill={skin} />
      <path d="M38 52 Q40 28 60 26 Q82 28 82 52 Q78 42 60 42 Q44 42 38 52" fill={hair} />
      <path d="M22 120 Q22 88 60 86 Q98 88 98 120 Z" fill="#1a3a2a" />
    </svg>
  );
}
