import { useMemo, type CSSProperties } from 'react';

/* Shared keyframes & helpers for the temple-themed publications page. */
export const templeStyles = `
@keyframes tp-spin { to { transform: rotate(360deg); } }
@keyframes tp-spin-rev { to { transform: rotate(-360deg); } }
@keyframes tp-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
@keyframes tp-shadow { 0%,100% { transform: scale(1); opacity: .55; } 50% { transform: scale(.82); opacity: .35; } }
@keyframes tp-swing { 0%,100% { transform: rotate(5deg); } 50% { transform: rotate(-5deg); } }
@keyframes tp-sway { 0%,100% { transform: rotate(3deg); } 50% { transform: rotate(-3deg); } }
@keyframes tp-ember {
  0% { transform: translate(0,0) scale(1); opacity: 0; }
  10% { opacity: 1; }
  100% { transform: translate(var(--drift), -85vh) scale(.3); opacity: 0; }
}
@keyframes tp-flicker {
  0%,100% { transform: scale(1,1) skewX(0deg); opacity: 1; }
  25% { transform: scale(.94,1.06) skewX(2deg); opacity: .92; }
  50% { transform: scale(1.04,.95) skewX(-2deg); }
  75% { transform: scale(.97,1.04) skewX(1deg); opacity: .95; }
}
@keyframes tp-glow { 0%,100% { opacity: .55; transform: scale(1); } 50% { opacity: .85; transform: scale(1.08); } }
@keyframes tp-shimmer { to { background-position: 200% center; } }
@keyframes tp-fade { from { opacity: 0; transform: scale(.97); } to { opacity: 1; transform: none; } }
@keyframes tp-scroll { 0% { transform: translateY(0); opacity: 1; } 80% { transform: translateY(14px); opacity: 0; } 100% { opacity: 0; } }

.tp-gold-text {
  background: linear-gradient(90deg, #b8862f 0%, #f6dc9a 25%, #d4a857 50%, #fff1c9 75%, #b8862f 100%);
  background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: tp-shimmer 6s linear infinite;
}
.tp-outline-num { color: transparent; -webkit-text-stroke: 1px rgba(212,168,87,.55); }
.tp-kolam {
  background-image: radial-gradient(rgba(212,168,87,.18) 1px, transparent 1.5px);
  background-size: 26px 26px;
}

/* 3D book */
.tp-book-scene { perspective: 1600px; }
.tp-book {
  position: relative; width: var(--w); height: calc(var(--w) * 1.5);
  transform-style: preserve-3d;
  transition: transform .9s cubic-bezier(.2,.8,.2,1);
}
.tp-book > div { position: absolute; }
.tp-book .tp-front {
  inset: 0; transform: translateZ(calc(var(--t) / 2));
  border-radius: 2px 5px 5px 2px; overflow: hidden;
  box-shadow: inset 4px 0 6px rgba(0,0,0,.25);
}
.tp-book .tp-front img { width: 100%; height: 100%; object-fit: cover; display: block; }
.tp-book .tp-front::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(100deg, rgba(0,0,0,.28) 0%, rgba(255,255,255,0) 6%, rgba(255,255,255,.14) 40%, rgba(255,255,255,0) 60%);
}
.tp-book .tp-back { inset: 0; transform: rotateY(180deg) translateZ(calc(var(--t) / 2)); border-radius: 5px 2px 2px 5px; }
.tp-book .tp-spine {
  top: 0; height: 100%; width: var(--t); left: calc(50% - var(--t) / 2);
  transform: rotateY(-90deg) translateZ(calc(var(--w) / 2));
  display: flex; align-items: center; justify-content: center;
  box-shadow: inset -6px 0 10px rgba(0,0,0,.35), inset 6px 0 8px rgba(255,255,255,.08);
}
.tp-book .tp-pages {
  top: 1.2%; height: 97.6%; width: calc(var(--t) - 3px); left: calc(50% - (var(--t) - 3px) / 2);
  transform: rotateY(90deg) translateZ(calc(var(--w) / 2 - 3px));
  background: repeating-linear-gradient(90deg, #f7f0e1 0 1.5px, #d8ccb4 1.5px 2.5px);
}
.tp-book .tp-pages-top {
  left: 0; width: calc(var(--w) - 4px); height: calc(var(--t) - 3px); top: calc(50% - (var(--t) - 3px) / 2);
  transform: rotateX(90deg) translateZ(calc(var(--w) * .75 - 3px));
  background: repeating-linear-gradient(0deg, #f7f0e1 0 1.5px, #d8ccb4 1.5px 2.5px);
}

@media (prefers-reduced-motion: reduce) {
  .tp-anim, .tp-anim * { animation: none !important; }
  .tp-book { transition: none; }
}
`;

/* ---------- Mandala ---------- */

const petal = (len: number, width: number, inner: number) =>
  `M0,${-len} C${width},${-len + (len - inner) * 0.25} ${width},${-inner - (len - inner) * 0.2} 0,${-inner} C${-width},${-inner - (len - inner) * 0.2} ${-width},${-len + (len - inner) * 0.25} 0,${-len}Z`;

export const Mandala = ({ className = '', strokeWidth = 0.35 }: { className?: string; strokeWidth?: number }) => (
  <svg viewBox="-50 -50 100 100" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
    <circle r="49" />
    <circle r="47.5" strokeDasharray="0.6 1.4" />
    {Array.from({ length: 48 }, (_, i) => (
      <circle key={`d${i}`} r="0.7" cx={0} cy={-45.5} transform={`rotate(${i * 7.5})`} fill="currentColor" stroke="none" />
    ))}
    {Array.from({ length: 32 }, (_, i) => (
      <path key={`a${i}`} d={petal(44, 3.2, 36)} transform={`rotate(${i * 11.25})`} />
    ))}
    <circle r="35.5" />
    {Array.from({ length: 16 }, (_, i) => (
      <path key={`b${i}`} d={petal(35, 6, 22)} transform={`rotate(${i * 22.5 + 11.25})`} />
    ))}
    {Array.from({ length: 16 }, (_, i) => (
      <path key={`b2${i}`} d={petal(31, 3, 24)} transform={`rotate(${i * 22.5 + 11.25})`} />
    ))}
    <circle r="21.5" />
    <rect x="-14" y="-14" width="28" height="28" />
    <rect x="-14" y="-14" width="28" height="28" transform="rotate(45)" />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={`c${i}`} d={petal(13, 4.5, 4)} transform={`rotate(${i * 45})`} />
    ))}
    <circle r="4" />
    <circle r="1.6" fill="currentColor" />
  </svg>
);

/* ---------- Gopuram skyline ---------- */

type GopuramProps = { cx: number; base: number; w: number; tiers: number; tierH: number };

const gopuramPaths = ({ cx, base, w, tiers, tierH }: GopuramProps) => {
  const shapes: JSX.Element[] = [];
  const shrink = 0.62 / tiers;
  let y = base;
  // plinth
  shapes.push(<rect key="plinth" x={cx - w / 2 - 6} y={base - 10} width={w + 12} height={10} />);
  y -= 10;
  for (let i = 0; i < tiers; i++) {
    const w1 = w * (1 - i * shrink);
    const w2 = w * (1 - (i + 1) * shrink);
    shapes.push(
      <path
        key={`t${i}`}
        d={`M${cx - w1 / 2},${y} L${cx - w2 / 2 - 2},${y - tierH + 3} L${cx + w2 / 2 + 2},${y - tierH + 3} L${cx + w1 / 2},${y}Z`}
      />
    );
    // cornice
    shapes.push(<rect key={`c${i}`} x={cx - w2 / 2 - 5} y={y - tierH} width={w2 + 10} height={3.5} rx={1} />);
    // small kudu niches on cornice
    const niches = Math.max(2, Math.floor(w2 / 22));
    for (let n = 0; n <= niches; n++) {
      const nx = cx - w2 / 2 + (w2 / niches) * n;
      shapes.push(<circle key={`k${i}-${n}`} cx={nx} cy={y - tierH - 1} r={2.6} />);
    }
    y -= tierH;
  }
  // shala (barrel-vault roof)
  const topW = w * (1 - tiers * shrink) + 8;
  const roofH = tierH * 1.25;
  shapes.push(
    <path
      key="roof"
      d={`M${cx - topW / 2},${y} L${cx - topW / 2},${y - roofH * 0.45} Q${cx - topW / 2},${y - roofH} ${cx},${y - roofH} Q${cx + topW / 2},${y - roofH} ${cx + topW / 2},${y - roofH * 0.45} L${cx + topW / 2},${y}Z`}
    />
  );
  // kalashas
  const count = Math.max(3, Math.round(topW / 14));
  for (let k = 0; k < count; k++) {
    const kx = cx - topW / 2 + 5 + ((topW - 10) / (count - 1)) * k;
    const ky = y - roofH * (k === 0 || k === count - 1 ? 0.5 : 0.92);
    shapes.push(
      <g key={`ks${k}`}>
        <ellipse cx={kx} cy={ky - 3} rx={2.8} ry={3.2} />
        <path d={`M${kx - 1},${ky - 5} L${kx},${ky - 11} L${kx + 1},${ky - 5}Z`} />
      </g>
    );
  }
  return shapes;
};

export const GopuramSkyline = ({ frontColor, backColor }: { frontColor: string; backColor: string }) => (
  <svg viewBox="0 0 1440 240" preserveAspectRatio="xMidYMax slice" className="w-full h-full" aria-hidden>
    {/* far layer */}
    <g fill={backColor}>
      {gopuramPaths({ cx: 120, base: 240, w: 120, tiers: 4, tierH: 18 })}
      {gopuramPaths({ cx: 470, base: 240, w: 150, tiers: 5, tierH: 19 })}
      {gopuramPaths({ cx: 980, base: 240, w: 150, tiers: 5, tierH: 19 })}
      {gopuramPaths({ cx: 1330, base: 240, w: 120, tiers: 4, tierH: 18 })}
      <rect x="0" y="205" width="1440" height="35" />
    </g>
    {/* near layer */}
    <g fill={frontColor}>
      {gopuramPaths({ cx: 720, base: 240, w: 250, tiers: 7, tierH: 22 })}
      {gopuramPaths({ cx: 285, base: 240, w: 140, tiers: 4, tierH: 20 })}
      {gopuramPaths({ cx: 1155, base: 240, w: 140, tiers: 4, tierH: 20 })}
      {/* prakara wall with crenellations */}
      <rect x="0" y="214" width="1440" height="26" />
      {Array.from({ length: 72 }, (_, i) => (
        <rect key={i} x={i * 20 + 4} y={208} width={12} height={8} rx={2} />
      ))}
      {/* dhwaja stambha */}
      <rect x="560" y="120" width="5" height="100" />
      <rect x="553" y="116" width="19" height="5" rx="1" />
      <rect x="555" y="108" width="15" height="4" rx="1" />
      <rect x="875" y="120" width="5" height="100" />
      <rect x="868" y="116" width="19" height="5" rx="1" />
      <rect x="870" y="108" width="15" height="4" rx="1" />
    </g>
  </svg>
);

/* ---------- Toran (mango leaves & marigolds) with hanging bells ---------- */

export const Toran = () => {
  const festoons = 24;
  const span = 1440 / festoons;
  return (
    <svg viewBox="0 0 1440 84" preserveAspectRatio="xMidYMin slice" className="w-full h-full tp-anim" aria-hidden>
      <defs>
        <linearGradient id="tp-leaf" x1="0" x2="1">
          <stop offset="0" stopColor="#3f6b22" />
          <stop offset=".5" stopColor="#6c9a35" />
          <stop offset="1" stopColor="#3a5f1e" />
        </linearGradient>
        <radialGradient id="tp-marigold">
          <stop offset="0" stopColor="#ffcf4a" />
          <stop offset=".7" stopColor="#f39b17" />
          <stop offset="1" stopColor="#d9700b" />
        </radialGradient>
      </defs>
      <path
        d={Array.from({ length: festoons }, (_, i) => `${i === 0 ? 'M' : ''}${i * span},6 Q${i * span + span / 2},24 ${(i + 1) * span},6`).join(' ')}
        stroke="#c79a45"
        strokeWidth="2"
        fill="none"
      />
      {Array.from({ length: festoons }, (_, i) => {
        const x = i * span + span / 2;
        return (
          <g key={i}>
            {[-12, 0, 12].map((dx, j) => (
              <g
                key={j}
                transform={`translate(${x + dx},${15 - Math.abs(dx) / 3})`}
              >
                <g style={{ transformBox: 'fill-box', transformOrigin: 'top center', animation: `tp-sway ${3 + ((i + j) % 4) * 0.6}s ease-in-out ${(i * 0.17 + j * 0.3) % 2}s infinite` }}>
                  <path d={`M0,0 C7,9 7,${dx === 0 ? 34 : 26} 0,${dx === 0 ? 44 : 34} C-7,${dx === 0 ? 34 : 26} -7,9 0,0Z`} fill="url(#tp-leaf)" />
                  <path d={`M0,2 L0,${dx === 0 ? 40 : 30}`} stroke="#2c4a14" strokeWidth=".8" />
                </g>
              </g>
            ))}
            <circle cx={i * span} cy={7} r={7.5} fill="url(#tp-marigold)" />
            <circle cx={i * span} cy={7} r={3} fill="#c4520a" opacity=".6" />
          </g>
        );
      })}
    </svg>
  );
};

export const TempleBell = ({ className = '', delay = 0 }: { className?: string; delay?: number }) => (
  <div
    className={`tp-anim origin-top ${className}`}
    style={{ animation: `tp-swing 3.2s ease-in-out ${delay}s infinite` }}
    aria-hidden
  >
    <svg viewBox="0 0 40 150" className="w-full h-full">
      <defs>
        <linearGradient id="tp-bell" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6420" />
          <stop offset=".35" stopColor="#f3d27a" />
          <stop offset=".6" stopColor="#d4a857" />
          <stop offset="1" stopColor="#6e4c14" />
        </linearGradient>
      </defs>
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx="20" cy={6 + i * 10} rx="2.4" ry="4.2" fill="none" stroke="#c79a45" strokeWidth="1.4" />
      ))}
      <circle cx="20" cy="98" r="3.5" fill="#d4a857" />
      <path d="M20,100 C9,100 8,112 7,124 C6,132 3,135 2,138 L38,138 C37,135 34,132 33,124 C32,112 31,100 20,100Z" fill="url(#tp-bell)" />
      <rect x="1" y="136" width="38" height="4" rx="2" fill="#b8862f" />
      <circle cx="20" cy="144" r="4" fill="#8a6420" />
    </svg>
  </div>
);

/* ---------- Diya (oil lamp) ---------- */

export const Diya = ({ className = '' }: { className?: string }) => (
  <div className={`relative tp-anim ${className}`} aria-hidden>
    <div
      className="absolute left-1/2 -translate-x-1/2 -top-10 w-28 h-28 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(255,190,80,.55) 0%, rgba(255,150,40,.15) 45%, transparent 70%)', animation: 'tp-glow 2.4s ease-in-out infinite' }}
    />
    <svg viewBox="0 0 80 70" className="relative w-full h-full">
      <defs>
        <radialGradient id="tp-flame" cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#fff7d6" />
          <stop offset=".35" stopColor="#ffd25a" />
          <stop offset=".75" stopColor="#ff8a1c" />
          <stop offset="1" stopColor="#e2530b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tp-diya" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c46a2b" />
          <stop offset="1" stopColor="#6e3412" />
        </linearGradient>
      </defs>
      <g style={{ transformBox: 'fill-box', transformOrigin: '50% 100%', animation: 'tp-flicker 1.6s ease-in-out infinite' }}>
        <path d="M44,8 C52,20 52,30 44,36 C40,38 36,36 35,32 C33,24 40,18 44,8Z" fill="url(#tp-flame)" />
      </g>
      <path d="M6,40 C10,58 26,64 40,64 C54,64 70,58 74,40 C62,46 52,44 40,44 C28,44 18,46 6,40Z" fill="url(#tp-diya)" />
      <path d="M6,40 C18,46 28,44 40,44 C52,44 62,46 74,40" stroke="#e9a45c" strokeWidth="1.5" fill="none" />
      <path d="M58,42 L76,34 L70,44Z" fill="#8a4318" />
    </svg>
  </div>
);

/* ---------- Rising embers ---------- */

export const Embers = ({ count = 26 }: { count?: number }) => {
  const embers = useMemo(() => {
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: count }, () => ({
      left: `${rand() * 100}%`,
      size: 2 + rand() * 4,
      duration: 7 + rand() * 9,
      delay: -rand() * 14,
      drift: `${(rand() - 0.5) * 160}px`,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none tp-anim" aria-hidden>
      {embers.map((e, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full"
          style={
            {
              left: e.left,
              width: e.size,
              height: e.size,
              background: '#ffc56b',
              boxShadow: '0 0 8px 2px rgba(255,170,60,.7)',
              animation: `tp-ember ${e.duration}s linear ${e.delay}s infinite`,
              '--drift': e.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
};

/* ---------- Dividers ---------- */

export const LotusDivider = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-4 text-[#d4a857] ${className}`} aria-hidden>
    <span className="h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-[#d4a857]" />
    <svg viewBox="0 0 60 28" className="w-14 h-7" fill="currentColor">
      <path d="M30,2 C35,9 35,17 30,24 C25,17 25,9 30,2Z" />
      <path d="M30,24 C24,22 18,16 17,8 C22,10 27,15 30,24Z" opacity=".8" />
      <path d="M30,24 C36,22 42,16 43,8 C38,10 33,15 30,24Z" opacity=".8" />
      <path d="M30,25 C22,25 12,21 6,14 C14,15 23,19 30,25Z" opacity=".55" />
      <path d="M30,25 C38,25 48,21 54,14 C46,15 37,19 30,25Z" opacity=".55" />
      <rect x="20" y="25" width="20" height="2" rx="1" />
    </svg>
    <span className="h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-[#d4a857]" />
  </div>
);

const friezeSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='26' viewBox='0 0 48 26'><g fill='none' stroke='#d4a857' stroke-width='1.2'><path d='M2 24 V14 Q2 3 12 3 Q22 3 22 14 V24'/><path d='M7 24 V15 Q7 8 12 8 Q17 8 17 15 V24'/><circle cx='12' cy='15' r='1.6' fill='#d4a857'/><path d='M30 9 L35 4 L40 9 L35 14 Z'/><path d='M26 20 H44'/><circle cx='35' cy='9' r='1' fill='#d4a857'/></g></svg>`
);

export const Frieze = ({ className = '' }: { className?: string }) => (
  <div
    className={`h-[26px] opacity-40 ${className}`}
    style={{ backgroundImage: `url("data:image/svg+xml,${friezeSvg}")`, backgroundRepeat: 'repeat-x', backgroundPosition: 'center' }}
    aria-hidden
  />
);

/* ---------- Kalasha finial (top of arches) ---------- */

export const Kalasha = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 40 56" className={className} aria-hidden>
    <defs>
      <linearGradient id="tp-kalasha" x1="0" x2="1">
        <stop offset="0" stopColor="#8a6420" />
        <stop offset=".4" stopColor="#f3d27a" />
        <stop offset="1" stopColor="#8a6420" />
      </linearGradient>
    </defs>
    <path d="M20,0 L22,10 L18,10Z" fill="url(#tp-kalasha)" />
    <ellipse cx="20" cy="15" rx="5" ry="5" fill="url(#tp-kalasha)" />
    <rect x="14" y="19" width="12" height="3" rx="1" fill="url(#tp-kalasha)" />
    <path d="M10,24 C10,22 30,22 30,24 C36,30 34,40 20,42 C6,40 4,30 10,24Z" fill="url(#tp-kalasha)" />
    <rect x="12" y="42" width="16" height="4" rx="1" fill="url(#tp-kalasha)" />
    <path d="M6,46 H34 L30,54 H10Z" fill="url(#tp-kalasha)" />
  </svg>
);
