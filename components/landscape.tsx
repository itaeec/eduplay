// Hand-painted pieces from the manager's reference (edurefe.png): gum-leaf
// sprigs, a soft sun, sage hills over a terracotta dot-art band, and a photo
// with painted, uneven edges.

import { withBase } from "@/lib/base-path";

export const PALETTE = {
  cream: "#f9f1e4",
  olive: "#5d6b3a",
  oliveDark: "#4a5630",
  sageLight: "#cdd5b4",
  sage: "#b3c091",
  sageDeep: "#97a874",
  terracotta: "#b4663f",
  clay: "#c9875a",
  dot: "#fbf3e6",
};

/* ------------------------------------------------------------------ */
/* Gum-leaf sprig                                                      */
/* ------------------------------------------------------------------ */

const LEAF_GREENS = ["#8c9b6a", "#a3b083", "#7c8b5c", "#b5c095"];

/** A eucalyptus sprig: a curved stem with long leaves and a few gumnuts. */
export function GumSprig({ className = "", flip = false, nuts = true }: { className?: string; flip?: boolean; nuts?: boolean }) {
  // Stem from (20,20) curving down to (180,300). Leaves hang off points along it.
  const stem = "M20 20 C70 60 90 120 120 170 C145 215 160 255 180 300";
  const at = (t: number) => {
    // cubic-ish sampling along two segments of the stem, close enough for leaf placement
    const p = t < 0.5 ? cubic([20, 20], [70, 60], [90, 120], [120, 170], t * 2) : cubic([120, 170], [145, 215], [160, 255], [180, 300], t * 2 - 1);
    return p;
  };
  const leaves = [0.08, 0.2, 0.3, 0.42, 0.55, 0.66, 0.78, 0.9].map((t, i) => {
    const [x, y] = at(t);
    const side = i % 2 === 0 ? 1 : -1;
    const angle = side > 0 ? 25 + i * 4 : 150 - i * 4;
    const len = 70 - Math.abs(0.5 - t) * 30;
    return { x, y, angle, len, fill: LEAF_GREENS[i % LEAF_GREENS.length] };
  });
  return (
    <svg viewBox="0 0 260 340" aria-hidden="true" className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}>
      <g className="animate-sway" style={{ transformOrigin: "20px 20px" }}>
        <path d={stem} fill="none" stroke="#7a5a3a" strokeWidth="3.5" strokeLinecap="round" />
        {leaves.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.angle})`}>
            <path d={`M0 0 C${l.len * 0.3} -${l.len * 0.16} ${l.len * 0.75} -${l.len * 0.12} ${l.len} 0 C${l.len * 0.75} ${l.len * 0.14} ${l.len * 0.3} ${l.len * 0.14} 0 0 Z`} fill={l.fill} />
            <path d={`M2 0 L${l.len * 0.92} 0`} stroke="#5f6d42" strokeOpacity="0.45" strokeWidth="1.2" />
          </g>
        ))}
        {nuts &&
          [
            [96, 128],
            [104, 140],
            [88, 140],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="#8a5a36" />
              <circle cx={x} cy={y - 2} r="2.4" fill="#5e3c22" />
            </g>
          ))}
      </g>
    </svg>
  );
}

function cubic(a: number[], b: number[], c: number[], d: number[], t: number) {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]);
}

/* ------------------------------------------------------------------ */
/* Sun                                                                 */
/* ------------------------------------------------------------------ */

export function PaintedSun({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <g className="origin-center animate-[spin_90s_linear_infinite]" style={{ transformBox: "fill-box" }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            d={i % 2 ? "M100 14 L100 36" : "M100 6 L100 34"}
            stroke="#eab45a"
            strokeWidth="5"
            strokeLinecap="round"
            transform={`rotate(${i * (360 / 14)} 100 100)`}
          />
        ))}
      </g>
      <circle cx="100" cy="100" r="50" fill="#f2c065" />
      <circle cx="100" cy="100" r="50" fill="url(#sun-wash)" />
      <defs>
        <radialGradient id="sun-wash" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#f8d98c" />
          <stop offset="100%" stopColor="#e9a94b" stopOpacity="0.6" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Hills + dot-art band                                                */
/* ------------------------------------------------------------------ */

const TAU = Math.PI * 2;
const W = 1600;
const H = 300;
const bandTop = (x: number) => 214 + 16 * Math.sin(x / 190) + 9 * Math.sin(x / 77 + 1.3);
const bandBottom = (x: number) => 284 + 8 * Math.sin(x / 230 + 2);

const curve = (f: (x: number) => number, step = 20) => {
  let d = "";
  for (let x = 0; x <= W; x += step) d += `${x === 0 ? "M" : "L"}${x} ${f(x).toFixed(1)} `;
  return d;
};

const bandPath = (() => {
  let d = curve(bandTop);
  for (let x = W; x >= 0; x -= 20) d += `L${x} ${bandBottom(x).toFixed(1)} `;
  return d + "Z";
})();

// Concentric dot circles, a common motif in dot paintings.
const motifs = [
  { x: 120, rings: 3 },
  { x: 820, rings: 2 },
  { x: 1480, rings: 3 },
];

const dotRows = (() => {
  const dots: { x: number; y: number; r: number }[] = [];
  [0.22, 0.5, 0.78].forEach((t, row) => {
    for (let x = 6 + row * 7; x <= W; x += 15) {
      // leave room for the circle motifs
      if (motifs.some((m) => Math.abs(m.x - x) < m.rings * 11 + 8)) continue;
      const y = bandTop(x) + (bandBottom(x) - bandTop(x)) * t;
      dots.push({ x, y, r: row === 1 ? 3.4 : 2.6 });
    }
  });
  return dots;
})();

const motifDots = motifs.flatMap((m) => {
  const cy = (bandTop(m.x) + bandBottom(m.x)) / 2;
  const out: { x: number; y: number; r: number }[] = [{ x: m.x, y: cy, r: 4 }];
  for (let ring = 1; ring <= m.rings; ring++) {
    const rad = ring * 10;
    const n = Math.round((TAU * rad) / 9);
    for (let i = 0; i < n; i++) out.push({ x: m.x + rad * Math.cos((i / n) * TAU), y: cy + rad * Math.sin((i / n) * TAU), r: 2.2 });
  }
  return out;
});

const tufts = [60, 260, 430, 610, 990, 1150, 1330, 1560].map((x, i) => {
  const y = bandTop(x) - 4;
  const h = 18 + (i % 3) * 8;
  return `M${x} ${y} q-4 ${-h / 2} -10 ${-h} M${x} ${y} q1 ${-h / 2} 2 ${-h * 1.1} M${x} ${y} q5 ${-h / 2} 11 ${-h * 0.85}`;
});

/**
 * Rolling sage hills with a terracotta dot-art band along the bottom.
 * Sized by its parent; the band's top sits at roughly 72% of the height.
 */
export function HillsAndDots({ className = "", tall = true }: { className?: string; tall?: boolean }) {
  return (
    <svg viewBox={`0 ${tall ? 0 : 90} ${W} ${tall ? H : H - 90}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={`pointer-events-none block w-full ${className}`}>
      <path d="M0 120 C200 60 420 118 640 92 C860 66 1080 130 1300 92 C1450 66 1540 80 1600 70 L1600 300 L0 300 Z" fill={PALETTE.sageLight} />
      <path d="M0 176 C220 128 470 196 740 162 C1000 130 1230 196 1600 146 L1600 300 L0 300 Z" fill={PALETTE.sage} />
      <path d="M0 214 C300 180 520 226 860 200 C1150 178 1380 214 1600 196 L1600 300 L0 300 Z" fill={PALETTE.sageDeep} opacity="0.55" />
      <path d={tufts.join(" ")} fill="none" stroke="#6f7f4b" strokeWidth="3" strokeLinecap="round" />
      <path d={bandPath} fill={PALETTE.terracotta} />
      <path d={curve((x) => bandTop(x) + 6)} fill="none" stroke={PALETTE.clay} strokeWidth="5" />
      <path d={curve(bandTop)} fill="none" stroke={PALETTE.dot} strokeWidth="2.5" strokeDasharray="1 9" strokeLinecap="round" />
      {[...dotRows, ...motifDots].map((d, i) => (
        <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r} fill={PALETTE.dot} />
      ))}
      <rect x="0" y="282" width={W} height="20" fill={PALETTE.cream} />
      <path d={curve(bandBottom)} fill="none" stroke={PALETTE.cream} strokeWidth="10" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Painted-edge photo                                                  */
/* ------------------------------------------------------------------ */

/** A photo whose edges look brushed on, like the reference's hero image. */
export function PaintedPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const name = src.match(/^\/images\/([^/]+)\.jpg$/)?.[1];
  const href = withBase(name ? `/images/photos/1440/${name}.jpg` : src);
  return (
    <div data-lightbox={src} data-lightbox-alt={alt} className={`relative cursor-zoom-in ${className}`}>
      <svg viewBox="0 0 1000 700" role="img" aria-label={alt} className="block h-auto w-full">
        <defs>
          <filter id="painted-edge" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="7" />
            <feDisplacementMap in="SourceGraphic" scale="34" />
          </filter>
          <mask id="painted-mask">
            <path
              d="M80 70 C220 30 430 64 610 40 C780 18 900 34 1000 26 L1000 610 C860 650 720 620 560 660 C400 698 240 650 110 620 C50 540 70 450 44 350 C24 250 52 160 80 70 Z"
              fill="#fff"
              filter="url(#painted-edge)"
            />
          </mask>
        </defs>
        <image href={href} width="1000" height="700" preserveAspectRatio="xMidYMid slice" mask="url(#painted-mask)" />
      </svg>
    </div>
  );
}

