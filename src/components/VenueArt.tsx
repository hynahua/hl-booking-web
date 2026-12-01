import { useId } from "react";
import type { ArtKind } from "@/lib/venues";

/**
 * Hand-made SVG illustrations in the site's navy/cyan style. Used until a
 * venue has a real or generated photo (see `Venue.image`).
 */
export function VenueArt({
  kind,
  className = "",
  title,
}: {
  kind: ArtKind;
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const sky = `sky-${id}`;
  const glow = `glow-${id}`;
  const line = `line-${id}`;

  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={title ?? `${kind} illustration`}
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2a5b" />
          <stop offset="1" stopColor="#06132e" />
        </linearGradient>
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#38d9ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#38d9ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={line} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#38d9ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#7ee8ff" />
          <stop offset="1" stopColor="#38d9ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill={`url(#${sky})`} />
      <circle cx="330" cy="40" r="120" fill={`url(#${glow})`} />
      <circle cx="40" cy="230" r="90" fill={`url(#${glow})`} opacity="0.6" />
      <Scene kind={kind} glow={glow} line={line} />
    </svg>
  );
}

const C = "#7ee8ff"; // cyan line
const W = "#e6f6ff"; // near white
const M = "#2a5ea8"; // mid blue
const D = "#0d2550"; // dark fill

function Scene({ kind, glow, line }: { kind: ArtKind; glow: string; line: string }) {
  switch (kind) {
    case "harbour":
      return (
        <g>
          {/* bridge arch */}
          <path d="M20 150 Q200 30 380 150" fill="none" stroke={C} strokeWidth="4" opacity="0.8" />
          <path d="M20 150 Q200 55 380 150" fill="none" stroke={C} strokeWidth="1.5" opacity="0.5" />
          {Array.from({ length: 13 }, (_, i) => {
            const x = 50 + i * 25;
            const t = (x - 20) / 360;
            const y = 150 - 4 * 120 * t * (1 - t);
            return <line key={i} x1={x} y1={y} x2={x} y2="150" stroke={C} strokeWidth="1" opacity="0.45" />;
          })}
          <rect x="10" y="150" width="380" height="5" fill={M} />
          {/* water */}
          <rect x="0" y="155" width="400" height="85" fill="#071a3d" />
          {[170, 188, 206, 224].map((y, i) => (
            <rect key={y} x={30 + i * 20} y={y} width={300 - i * 40} height="1.5" fill={`url(#${line})`} opacity="0.6" />
          ))}
          {/* table with candles in foreground */}
          <rect x="250" y="196" width="130" height="8" rx="4" fill={W} opacity="0.9" />
          <rect x="262" y="204" width="5" height="36" fill={W} opacity="0.7" />
          <rect x="363" y="204" width="5" height="36" fill={W} opacity="0.7" />
          <ellipse cx="290" cy="194" rx="14" ry="3" fill={C} opacity="0.7" />
          <ellipse cx="340" cy="194" rx="14" ry="3" fill={C} opacity="0.7" />
          <rect x="313" y="180" width="4" height="14" fill={W} />
          <circle cx="315" cy="176" r="10" fill={`url(#${glow})`} />
          <circle cx="315" cy="177" r="2.5" fill="#fff" />
        </g>
      );
    case "dining":
      return (
        <g>
          {[90, 200, 310].map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="58" stroke={C} strokeWidth="1" opacity="0.6" />
              <path d={`M${x - 22} 78 Q${x} 50 ${x + 22} 78 Z`} fill={M} stroke={C} strokeWidth="1.5" />
              <circle cx={x} cy="88" r="40" fill={`url(#${glow})`} />
              <circle cx={x} cy="80" r="4" fill="#fff" />
            </g>
          ))}
          {/* tables */}
          {[90, 310].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="182" rx="62" ry="12" fill={W} opacity="0.92" />
              <rect x={x - 3} y="190" width="6" height="50" fill={W} opacity="0.6" />
              <ellipse cx={x - 25} cy="179" rx="11" ry="3" fill={C} opacity="0.8" />
              <ellipse cx={x + 25} cy="179" rx="11" ry="3" fill={C} opacity="0.8" />
              <rect x={x - 2} y="164" width="4" height="14" fill={W} />
              <circle cx={x} cy="161" r="2.5" fill="#ffd27a" />
              {/* chairs */}
              <path d={`M${x - 80} 150 v70 M${x - 80} 200 h22 v40`} stroke={C} strokeWidth="3" fill="none" opacity="0.7" />
              <path d={`M${x + 80} 150 v70 M${x + 80} 200 h-22 v40`} stroke={C} strokeWidth="3" fill="none" opacity="0.7" />
            </g>
          ))}
          {/* fire glow */}
          <rect x="165" y="130" width="70" height="56" rx="8" fill={D} stroke={C} strokeWidth="1.5" />
          <path d="M180 180 q8 -26 16 -8 q6 -24 14 -2 q8 -18 12 10 Z" fill="#ffb35c" opacity="0.9" />
          <circle cx="200" cy="170" r="40" fill={`url(#${glow})`} />
        </g>
      );
    case "bar":
      return (
        <g>
          {/* neon bowl sign */}
          <circle cx="200" cy="50" r="70" fill={`url(#${glow})`} opacity="0.7" />
          <path d="M168 44 h64 a32 26 0 0 1 -64 0 Z" fill="none" stroke={C} strokeWidth="3" strokeLinejoin="round" />
          <path d="M184 24 l14 18 M196 18 l10 24" stroke={W} strokeWidth="3" strokeLinecap="round" />
          <path d="M184 76 h32" stroke={C} strokeWidth="3" strokeLinecap="round" />
          {/* shelves */}
          {[100, 128].map((y) => (
            <g key={y}>
              <rect x="40" y={y} width="320" height="3" fill={C} opacity="0.6" />
              {Array.from({ length: 10 }, (_, i) => (
                <rect key={i} x={52 + i * 31} y={y - 18 + (i % 3) * 3} width="9" height={18 - (i % 3) * 3} rx="2" fill={i % 2 ? M : W} opacity="0.85" />
              ))}
            </g>
          ))}
          {/* counter */}
          <rect x="0" y="170" width="400" height="14" fill={W} opacity="0.9" />
          <rect x="0" y="184" width="400" height="56" fill={D} />
          {[60, 140, 220, 300].map((x) => (
            <g key={x}>
              <path d={`M${x} 166 q-10 -2 -12 -16 h24 q-2 14 -12 16 Z`} fill={C} opacity="0.85" />
              <path d={`M${x - 12} 154 q12 -12 24 0`} stroke={W} strokeWidth="1.5" fill="none" opacity="0.7" />
              {/* stools */}
              <ellipse cx={x} cy="208" rx="16" ry="4" fill={M} />
              <rect x={x - 2} y="210" width="4" height="30" fill={M} />
            </g>
          ))}
        </g>
      );
    case "tower":
      return (
        <g>
          {/* background skyline */}
          {[
            [10, 120, 40],
            [55, 90, 35],
            [300, 110, 45],
            [350, 80, 40],
          ].map(([x, y, w]) => (
            <rect key={x} x={x} y={y} width={w} height={240 - y} fill={D} stroke={M} />
          ))}
          {/* main tower */}
          <path d="M140 240 V60 L200 30 L260 60 V240 Z" fill={M} stroke={C} strokeWidth="2" />
          {Array.from({ length: 9 }, (_, r) =>
            Array.from({ length: 5 }, (_, c) => (
              <rect
                key={`${r}-${c}`}
                x={152 + c * 21}
                y={72 + r * 17}
                width="13"
                height="9"
                rx="1"
                fill={(r * 5 + c) % 4 === 0 ? "#ffd27a" : W}
                opacity={(r + c) % 3 === 0 ? 0.95 : 0.35}
              />
            )),
          )}
          <circle cx="200" cy="30" r="40" fill={`url(#${glow})`} />
          <rect x="175" y="222" width="50" height="18" fill={D} stroke={C} />
          <rect x="0" y="236" width="400" height="4" fill={C} opacity="0.7" />
        </g>
      );
    case "resort":
      return (
        <g>
          {/* moon + sea */}
          <circle cx="320" cy="55" r="18" fill={W} opacity="0.9" />
          <rect x="0" y="110" width="400" height="40" fill="#0a2e63" />
          {[118, 128, 138].map((y) => (
            <rect key={y} x="40" y={y} width="320" height="1.5" fill={`url(#${line})`} opacity="0.6" />
          ))}
          {/* pool */}
          <rect x="0" y="150" width="400" height="90" fill="#0b1f45" />
          <path d="M60 175 h280 a20 20 0 0 1 0 40 h-280 a20 20 0 0 1 0 -40 Z" fill="#1aa6d9" opacity="0.85" />
          {[185, 197].map((y) => (
            <path key={y} d={`M70 ${y} q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0`} stroke={W} strokeWidth="1.5" fill="none" opacity="0.6" />
          ))}
          {/* palms */}
          {[
            [40, 150, 1],
            [370, 150, -1],
          ].map(([x, y, s]) => (
            <g key={x}>
              <path d={`M${x} ${y} q${8 * s} -50 ${-4 * s} -100`} stroke={W} strokeWidth="5" fill="none" />
              {[-60, -20, 20, 60, 100].map((a) => (
                <path
                  key={a}
                  d={`M${x - 4 * s} ${y - 100} q${30 * Math.cos((a * Math.PI) / 180)} ${-20 + 20 * Math.sin((a * Math.PI) / 180)} ${55 * Math.cos((a * Math.PI) / 180)} ${10 + 30 * Math.sin((a * Math.PI) / 180)}`}
                  stroke={C}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
              ))}
            </g>
          ))}
          {/* loungers */}
          {[150, 230].map((x) => (
            <path key={x} d={`M${x} 228 h40 l12 -12`} stroke={W} strokeWidth="4" fill="none" strokeLinecap="round" />
          ))}
        </g>
      );
    case "boutique":
      return (
        <g>
          {/* window with city */}
          <rect x="220" y="30" width="150" height="120" rx="6" fill="#071a3d" stroke={C} strokeWidth="2" />
          {[
            [230, 90, 20],
            [255, 70, 22],
            [282, 100, 18],
            [305, 60, 25],
            [335, 85, 25],
          ].map(([x, y, w]) => (
            <rect key={x} x={x} y={y} width={w} height={150 - y} fill={M} opacity="0.8" />
          ))}
          <line x1="295" y1="30" x2="295" y2="150" stroke={C} strokeWidth="2" />
          {/* lamp */}
          <path d="M60 70 h50 l-10 -30 h-30 Z" fill={W} opacity="0.9" />
          <circle cx="85" cy="80" r="55" fill={`url(#${glow})`} />
          <rect x="83" y="70" width="4" height="80" fill={W} opacity="0.7" />
          <rect x="55" y="150" width="60" height="40" rx="4" fill={D} stroke={M} />
          {/* bed */}
          <rect x="120" y="120" width="12" height="90" rx="3" fill={M} />
          <rect x="130" y="160" width="250" height="40" rx="8" fill={W} opacity="0.95" />
          <rect x="130" y="175" width="250" height="25" rx="6" fill={M} />
          <rect x="140" y="146" width="50" height="18" rx="8" fill={W} />
          <rect x="196" y="146" width="50" height="18" rx="8" fill={W} />
          <rect x="125" y="200" width="260" height="10" fill={D} />
          <rect x="0" y="210" width="400" height="30" fill="#081c40" />
        </g>
      );
    case "hall":
      return (
        <g>
          {/* glass roof */}
          <path d="M0 70 L200 10 L400 70" fill="none" stroke={C} strokeWidth="2" opacity="0.8" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={i * 50} y1={70 - (i <= 4 ? i : 8 - i) * 15} x2={i * 50} y2="70" stroke={C} strokeWidth="1" opacity="0.4" />
          ))}
          {/* chandeliers */}
          {[110, 290].map((x) => (
            <g key={x}>
              <line x1={x} y1="40" x2={x} y2="80" stroke={C} />
              <path d={`M${x - 26} 84 q26 20 52 0`} stroke={W} strokeWidth="2" fill="none" />
              {[-26, -13, 0, 13, 26].map((d) => (
                <circle key={d} cx={x + d} cy={84 + (d === 0 ? 10 : Math.abs(d) === 13 ? 7 : 0)} r="2.5" fill="#fff" />
              ))}
              <circle cx={x} cy="88" r="45" fill={`url(#${glow})`} />
            </g>
          ))}
          {/* stage */}
          <rect x="140" y="100" width="120" height="50" rx="4" fill={D} stroke={C} strokeWidth="1.5" />
          <rect x="150" y="108" width="100" height="34" fill={M} opacity="0.6" />
          {/* banquet tables */}
          {[175, 205].map((y, row) =>
            [70, 200, 330].map((x) => (
              <g key={`${row}-${x}`}>
                <ellipse cx={x} cy={y} rx="46" ry="9" fill={W} opacity={0.9 - row * 0.1} />
                {[-30, -10, 10, 30].map((d) => (
                  <circle key={d} cx={x + d} cy={y - 10} r="3" fill={C} opacity="0.8" />
                ))}
              </g>
            )),
          )}
          <rect x="0" y="225" width="400" height="15" fill={D} />
        </g>
      );
    case "garden":
      return (
        <g>
          {/* string lights */}
          {[
            "M0 40 Q100 90 200 45 Q300 0 400 50",
            "M0 80 Q120 120 220 80 Q320 40 400 90",
          ].map((d, i) => (
            <path key={i} d={d} stroke={C} strokeWidth="1" fill="none" opacity="0.6" />
          ))}
          {Array.from({ length: 16 }, (_, i) => {
            const x = i * 26 + 8;
            const y = 45 + 25 * Math.sin((i / 15) * Math.PI * 2 + 0.6);
            return <circle key={i} cx={x} cy={y + 8} r="3" fill="#ffe7a3" opacity="0.95" />;
          })}
          {/* arch */}
          <path d="M150 210 V140 a50 50 0 0 1 100 0 V210" fill="none" stroke={W} strokeWidth="6" />
          {Array.from({ length: 14 }, (_, i) => {
            const a = Math.PI + (i / 13) * Math.PI;
            return <circle key={i} cx={200 + 50 * Math.cos(a)} cy={140 + 50 * Math.sin(a)} r={5 + (i % 2) * 2} fill={i % 3 ? C : "#ffd1e8"} opacity="0.9" />;
          })}
          <circle cx="200" cy="140" r="70" fill={`url(#${glow})`} opacity="0.6" />
          {/* hedges / trees */}
          {[40, 90, 310, 360].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={150 + (i % 2) * 15} r={32 - (i % 2) * 6} fill="#0f4a6b" stroke={C} strokeWidth="1" opacity="0.9" />
              <rect x={x - 3} y={175} width="6" height="35" fill={M} />
            </g>
          ))}
          {/* lawn + chairs */}
          <rect x="0" y="210" width="400" height="30" fill="#0a3550" />
          {[120, 160, 240, 280].map((x) => (
            <path key={x} d={`M${x} 232 v-18 h14 v18 M${x} 222 h14`} stroke={W} strokeWidth="2" fill="none" />
          ))}
        </g>
      );
    case "rooftop":
      return (
        <g>
          {/* skyline */}
          {[
            [0, 120, 35],
            [38, 90, 30],
            [72, 130, 40],
            [115, 70, 28],
            [146, 105, 36],
            [186, 50, 24],
            [214, 95, 40],
            [258, 120, 30],
            [292, 80, 34],
            [330, 110, 30],
            [364, 95, 36],
          ].map(([x, y, w]) => (
            <g key={x}>
              <rect x={x} y={y} width={w} height={170 - y} fill={D} stroke={M} />
              {Array.from({ length: Math.floor((170 - y) / 14) }, (_, r) => (
                <rect key={r} x={x + 5} y={y + 6 + r * 14} width={w - 10} height="3" fill={W} opacity={(r + x) % 3 === 0 ? 0.6 : 0.15} />
              ))}
            </g>
          ))}
          <line x1="198" y1="50" x2="198" y2="20" stroke={C} strokeWidth="2" />
          <circle cx="198" cy="20" r="18" fill={`url(#${glow})`} />
          {/* deck rail */}
          <rect x="0" y="170" width="400" height="4" fill={C} opacity="0.8" />
          {Array.from({ length: 21 }, (_, i) => (
            <line key={i} x1={i * 20} y1="174" x2={i * 20} y2="200" stroke={C} strokeWidth="1" opacity="0.5" />
          ))}
          <rect x="0" y="200" width="400" height="40" fill="#0a1d42" />
          {/* cocktail tables */}
          {[90, 200, 310].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="196" rx="20" ry="4" fill={W} />
              <rect x={x - 2} y="198" width="4" height="34" fill={W} opacity="0.7" />
              <path d={`M${x - 7} 178 h14 l-7 9 Z`} fill={C} />
              <rect x={x - 0.75} y="187" width="1.5" height="6" fill={C} />
            </g>
          ))}
        </g>
      );
  }
}
