import type { Motif } from "@/content/catalog";

type Props = { motif: Motif; accent: string; soft: string; id: string };

/** Couche décorative SVG placée derrière le contenu de la carte. */
export default function MotifLayer({ motif, accent, soft, id }: Props) {
  const stroke = accent;

  if (motif === "zellige") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`z-${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M20 2 L26 14 L38 20 L26 26 L20 38 L14 26 L2 20 L14 14 Z"
              fill="none"
              stroke={stroke}
              strokeWidth="0.7"
              opacity="0.55"
            />
            <rect x="0" y="0" width="40" height="40" fill="none" stroke={stroke} strokeWidth="0.25" opacity="0.3" />
          </pattern>
          <linearGradient id={`zf-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`zm-${id}`}>
            <rect width="400" height="150" fill={`url(#zf-${id})`} />
          </mask>
          <mask id={`zm2-${id}`}>
            <g transform="translate(0,640) scale(1,-1)">
              <rect width="400" height="150" fill={`url(#zf-${id})`} />
            </g>
          </mask>
        </defs>
        <rect width="400" height="150" fill={`url(#z-${id})`} mask={`url(#zm-${id})`} />
        <rect y="490" width="400" height="150" fill={`url(#z-${id})`} mask={`url(#zm2-${id})`} />
      </svg>
    );
  }

  if (motif === "floral") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g stroke={stroke} fill="none" strokeWidth="1.1" opacity="0.6" strokeLinecap="round">
          <path d="M40 60 C 70 40, 96 62, 108 92" />
          <path d="M52 66 C 60 50, 78 48, 86 58" />
          <path d="M70 78 C 82 66, 100 70, 104 84" />
          <path d="M360 60 C 330 40, 304 62, 292 92" />
          <path d="M348 66 C 340 50, 322 48, 314 58" />
          <path d="M330 78 C 318 66, 300 70, 296 84" />
          <path d="M40 580 C 70 600, 96 578, 108 548" />
          <path d="M360 580 C 330 600, 304 578, 292 548" />
        </g>
        <g fill={soft} opacity="0.85">
          {[
            [44, 58], [92, 88], [66, 52], [356, 58], [308, 88], [334, 52],
            [44, 582], [92, 552], [356, 582], [308, 552],
          ].map(([cx, cy], i) => (
            <g key={i} transform={`translate(${cx} ${cy})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} rx="3.4" ry="7" transform={`rotate(${a}) translate(0 -6)`} />
              ))}
              <circle r="2.4" fill={stroke} />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (motif === "arch") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M60 600 L60 220 A140 140 0 0 1 340 220 L340 600"
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
          opacity="0.55"
        />
        <path
          d="M78 600 L78 226 A122 122 0 0 1 322 226 L322 600"
          fill="none"
          stroke={stroke}
          strokeWidth="0.6"
          opacity="0.32"
        />
        <path d="M200 92 L207 108 L200 124 L193 108 Z" fill={stroke} opacity="0.7" />
        <circle cx="200" cy="152" r="3" fill={stroke} opacity="0.6" />
      </svg>
    );
  }

  if (motif === "minimal") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g stroke={stroke} opacity="0.4">
          <line x1="34" y1="34" x2="366" y2="34" strokeWidth="0.8" />
          <line x1="34" y1="40" x2="366" y2="40" strokeWidth="0.3" />
          <line x1="34" y1="606" x2="366" y2="606" strokeWidth="0.8" />
          <line x1="34" y1="600" x2="366" y2="600" strokeWidth="0.3" />
          <line x1="34" y1="34" x2="34" y2="606" strokeWidth="0.3" />
          <line x1="366" y1="34" x2="366" y2="606" strokeWidth="0.3" />
        </g>
      </svg>
    );
  }

  if (motif === "luxe") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g stroke={stroke} fill="none" opacity="0.55" strokeWidth="1">
          <rect x="26" y="26" width="348" height="588" />
          <rect x="34" y="34" width="332" height="572" strokeWidth="0.35" />
          {[
            "M26 90 C 60 90, 90 60, 90 26",
            "M374 90 C 340 90, 310 60, 310 26",
            "M26 550 C 60 550, 90 580, 90 614",
            "M374 550 C 340 550, 310 580, 310 614",
          ].map((dd, i) => (
            <path key={i} d={dd} strokeWidth="0.7" />
          ))}
          <path d="M170 62 C 186 46, 214 46, 230 62 C 214 78, 186 78, 170 62 Z" strokeWidth="0.8" />
          <circle cx="200" cy="62" r="3" fill={stroke} stroke="none" />
        </g>
        <g fill={soft} opacity="0.7">
          <circle cx="200" cy="586" r="2.5" />
          <circle cx="176" cy="586" r="1.5" />
          <circle cx="224" cy="586" r="1.5" />
        </g>
      </svg>
    );
  }

  if (motif === "botanical") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g stroke={stroke} fill="none" strokeWidth="1" opacity="0.6" strokeLinecap="round">
          <path d="M10 640 C 60 560, 70 470, 56 400" />
          <path d="M390 640 C 340 560, 330 470, 344 400" />
          <path d="M30 40 C 80 70, 110 60, 140 30" />
          <path d="M370 40 C 320 70, 290 60, 260 30" />
        </g>
        <g fill={soft} opacity="0.8">
          {[
            [52, 420, -20], [60, 460, 15], [40, 500, -35], [66, 540, 25], [34, 578, -15],
            [348, 420, 20], [340, 460, -15], [360, 500, 35], [334, 540, -25], [366, 578, 15],
            [58, 52, 40], [96, 62, -30], [132, 44, 25],
            [342, 52, -40], [304, 62, 30], [268, 44, -25],
          ].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="6" ry="14" transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
      </svg>
    );
  }

  if (motif === "neon") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-16 top-8 h-56 w-56 rounded-full blur-3xl"
          style={{ background: accent, opacity: 0.35 }}
        />
        <div
          className="absolute -right-16 bottom-10 h-64 w-64 rounded-full blur-3xl"
          style={{ background: soft, opacity: 0.5 }}
        />
        <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 400 640" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id={`g-${id}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0 L0 0 0 28" fill="none" stroke={accent} strokeWidth="0.4" />
            </pattern>
          </defs>
          <rect width="400" height="640" fill={`url(#g-${id})`} />
        </svg>
      </div>
    );
  }

  if (motif === "heart") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g fill="none" stroke={stroke} strokeWidth="1" opacity="0.5">
          <path d="M200 96 C 182 70, 146 76, 146 108 C 146 138, 186 158, 200 172 C 214 158, 254 138, 254 108 C 254 76, 218 70, 200 96 Z" />
        </g>
        <g fill={soft} opacity="0.55">
          {[
            [58, 150, 0.5], [340, 180, 0.4], [76, 470, 0.45], [330, 500, 0.5],
            [110, 96, 0.3], [292, 108, 0.35], [200, 566, 0.4],
          ].map(([x, y, s], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) scale(${s})`}
              d="M0 -6 C -10 -20, -32 -16, -32 2 C -32 20, -10 30, 0 40 C 10 30, 32 20, 32 2 C 32 -16, 10 -20, 0 -6 Z"
            />
          ))}
        </g>
      </svg>
    );
  }

  if (motif === "moon") {
    return (
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 640"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M226 96 A46 46 0 1 1 176 62 A36 36 0 1 0 226 96 Z"
          fill={stroke}
          opacity="0.65"
        />
        <g fill={soft} opacity="0.85">
          {[
            [96, 120, 5], [312, 92, 4], [64, 210, 3], [348, 240, 3.5],
            [120, 560, 4], [300, 528, 3], [200, 596, 3.5], [56, 430, 3],
            [356, 430, 4],
          ].map(([x, y, s], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y})`}
              d={`M0 -${s * 2} L${s * 0.5} -${s * 0.5} L${s * 2} 0 L${s * 0.5} ${s * 0.5} L0 ${s * 2} L-${s * 0.5} ${s * 0.5} L-${s * 2} 0 L-${s * 0.5} -${s * 0.5} Z`}
            />
          ))}
        </g>
        <g stroke={stroke} opacity="0.3" strokeWidth="0.6" fill="none">
          <path d="M40 300 Q 200 340 360 300" />
          <path d="M40 320 Q 200 360 360 320" />
        </g>
      </svg>
    );
  }

  // confetti
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 400 640"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {[
        [40, 70, 18], [96, 40, -32], [150, 84, 12], [250, 46, 40], [312, 88, -18], [360, 52, 26],
        [56, 150, -12], [344, 168, 22], [70, 520, 34], [330, 540, -28], [140, 580, 16],
        [260, 596, -22], [200, 44, 8], [36, 400, 44], [364, 380, -44],
      ].map(([x, y, r], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={i % 3 === 0 ? 3 : 5}
          height={i % 2 === 0 ? 12 : 8}
          rx="1.5"
          fill={i % 2 === 0 ? stroke : soft}
          opacity="0.75"
          transform={`rotate(${r} ${x} ${y})`}
        />
      ))}
      <g stroke={stroke} opacity="0.35" fill="none" strokeWidth="0.7">
        <line x1="30" y1="112" x2="370" y2="112" />
        <line x1="30" y1="528" x2="370" y2="528" />
      </g>
    </svg>
  );
}
