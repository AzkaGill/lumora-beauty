import type { ArtShape } from "../types";
export type { ArtShape };

interface ProductArtProps {
  shape: ArtShape;
  tone?: "blush" | "beige" | "rosegold" | "sage";
  className?: string;
}

const tones: Record<string, { bg: string; bg2: string; liquid: string; cap: string }> = {
  blush: { bg: "#F9E7EA", bg2: "#F3D2D8", liquid: "#EAB8C2", cap: "#9C5764" },
  beige: { bg: "#F3EADA", bg2: "#E7D6BB", liquid: "#D9C3A0", cap: "#8A6B45" },
  rosegold: { bg: "#F3E3DE", bg2: "#E8C7BE", liquid: "#D3A9AF", cap: "#B76E79" },
  sage: { bg: "#EDEFE4", bg2: "#DBE0C7", liquid: "#B9C79A", cap: "#6E7A4F" },
};

export default function ProductArt({ shape, tone = "blush", className = "" }: ProductArtProps) {
  const t = tones[tone];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 20%, ${t.bg} 0%, ${t.bg2} 100%)`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" width="62%" height="62%" role="presentation">
        {shape === "dropper" && (
          <g>
            <rect x="78" y="70" width="44" height="90" rx="10" fill="#fff" opacity="0.9" />
            <rect x="78" y="70" width="44" height="90" rx="10" fill={t.liquid} opacity="0.55" />
            <rect x="84" y="40" width="32" height="34" rx="4" fill={t.cap} />
            <rect x="94" y="18" width="12" height="26" rx="6" fill={t.cap} opacity="0.85" />
            <circle cx="100" cy="14" r="7" fill={t.cap} />
          </g>
        )}
        {shape === "pump" && (
          <g>
            <rect x="70" y="80" width="60" height="86" rx="14" fill="#fff" opacity="0.92" />
            <rect x="70" y="120" width="60" height="46" rx="14" fill={t.liquid} opacity="0.6" />
            <rect x="82" y="52" width="36" height="30" rx="6" fill={t.cap} />
            <rect x="92" y="24" width="8" height="30" rx="4" fill={t.cap} />
            <rect x="76" y="20" width="34" height="10" rx="5" fill={t.cap} opacity="0.85" />
          </g>
        )}
        {shape === "jar" && (
          <g>
            <rect x="60" y="86" width="80" height="70" rx="18" fill="#fff" opacity="0.92" />
            <rect x="60" y="118" width="80" height="38" rx="18" fill={t.liquid} opacity="0.55" />
            <rect x="56" y="66" width="88" height="26" rx="12" fill={t.cap} />
          </g>
        )}
        {shape === "tube" && (
          <g>
            <path d="M85 40 L115 40 L122 150 Q100 168 78 150 Z" fill="#fff" opacity="0.92" />
            <path d="M80 110 L120 110 L122 150 Q100 168 78 150 Z" fill={t.liquid} opacity="0.55" />
            <rect x="86" y="20" width="28" height="24" rx="4" fill={t.cap} />
          </g>
        )}
        {shape === "spray" && (
          <g>
            <rect x="72" y="86" width="56" height="80" rx="10" fill="#fff" opacity="0.92" />
            <rect x="72" y="126" width="56" height="40" rx="10" fill={t.liquid} opacity="0.55" />
            <rect x="84" y="58" width="32" height="30" rx="5" fill={t.cap} />
            <rect x="108" y="40" width="30" height="12" rx="5" fill={t.cap} opacity="0.9" />
            <rect x="132" y="34" width="10" height="10" rx="2" fill={t.cap} />
          </g>
        )}
        {shape === "lipstick" && (
          <g>
            <rect x="86" y="90" width="28" height="60" rx="6" fill={t.cap} />
            <rect x="86" y="60" width="28" height="34" rx="4" fill="#fff" opacity="0.92" />
            <path d="M86 60 L114 60 L108 30 Q100 20 92 30 Z" fill={t.liquid} />
          </g>
        )}
        {shape === "compact" && (
          <g>
            <circle cx="100" cy="110" r="46" fill="#fff" opacity="0.92" />
            <circle cx="100" cy="110" r="46" fill="none" stroke={t.cap} strokeWidth="4" />
            <circle cx="100" cy="110" r="30" fill={t.liquid} opacity="0.6" />
            <rect x="70" y="58" width="60" height="10" rx="5" fill={t.cap} />
          </g>
        )}
        {shape === "mask" && (
          <g>
            <rect x="62" y="70" width="76" height="90" rx="16" fill="#fff" opacity="0.92" />
            <rect x="62" y="120" width="76" height="40" rx="16" fill={t.liquid} opacity="0.6" />
            <rect x="72" y="50" width="56" height="24" rx="8" fill={t.cap} />
          </g>
        )}
        {shape === "sunscreen" && (
          <g>
            <rect x="74" y="66" width="52" height="98" rx="16" fill="#fff" opacity="0.92" />
            <rect x="74" y="118" width="52" height="46" rx="16" fill={t.liquid} opacity="0.6" />
            <rect x="84" y="42" width="32" height="28" rx="6" fill={t.cap} />
            <circle cx="100" cy="30" r="9" fill={t.cap} opacity="0.9" />
          </g>
        )}
        {shape === "mist" && (
          <g>
            <rect x="76" y="90" width="48" height="76" rx="10" fill="#fff" opacity="0.92" />
            <rect x="76" y="128" width="48" height="38" rx="10" fill={t.liquid} opacity="0.55" />
            <rect x="86" y="60" width="28" height="32" rx="6" fill={t.cap} />
            <rect x="104" y="44" width="24" height="10" rx="5" fill={t.cap} opacity="0.9" />
          </g>
        )}
      </svg>
    </div>
  );
}
