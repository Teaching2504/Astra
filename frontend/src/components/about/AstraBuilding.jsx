import mark from "../../assets/astra-mark.svg";

const BAYS = [244, 334, 424, 514, 604];
const SIDE = [904, 962];
const PILASTERS = [236, 326, 416, 506, 596, 686];
const MURALS = [334, 514];

function arch(x, y, w, h) {
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${w} 0V${y + h}z`;
}

function RoundBalcony({ x, y, w }) {
  return (
    <g className="ab-rail">
      <path d={`M${x - 8} ${y}h${w + 16}q0 16-${(w + 16) / 2} 18q-${(w + 16) / 2}-2-${(w + 16) / 2}-18z`} className="ab-balcony" />
      <path d={`M${x - 8} ${y}h${w + 16}`} fill="none" stroke="#2b3672" strokeWidth="3" />
      {Array.from({ length: 9 }, (_, index) => {
        const bx = x - 4 + index * ((w + 8) / 8);
        const depth = 14 - Math.abs(index - 4) * 2.6;
        return <rect key={index} x={bx} y={y} width="1.6" height={depth + 2} />;
      })}
    </g>
  );
}

function FlatBalcony({ x, y, w }) {
  return (
    <g className="ab-rail">
      <rect x={x - 6} y={y} width={w + 12} height="3" rx="1.5" />
      {Array.from({ length: 8 }, (_, index) => (
        <rect key={index} x={x - 4 + index * ((w + 8) / 7)} y={y} width="1.6" height="13" />
      ))}
      <rect x={x - 6} y={y + 12} width={w + 12} height="2.4" rx="1.2" />
    </g>
  );
}

function Tree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-6 0h12l-3-96h-6z" fill="#6b4a35" />
      <path d="M0-60l-22-20M0-74l20-18" stroke="#6b4a35" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="-34" cy="-104" rx="40" ry="34" fill="#2f7d47" />
      <ellipse cx="34" cy="-112" rx="42" ry="36" fill="#2f7d47" />
      <ellipse cx="0" cy="-146" rx="46" ry="40" fill="#3f9a57" />
      <ellipse cx="-12" cy="-98" rx="30" ry="24" fill="#276b3c" />
      <ellipse cx="22" cy="-160" rx="20" ry="14" fill="#5cb86d" />
      <ellipse cx="-26" cy="-138" rx="14" ry="10" fill="#5cb86d" />
    </g>
  );
}

function Lamp({ x }) {
  return (
    <g>
      <rect x={x - 2.5} y="430" width="5" height="102" rx="2" fill="#4a5275" />
      <path d={`M${x} 436q0-16 20-16`} fill="none" stroke="#4a5275" strokeWidth="4" strokeLinecap="round" />
      <rect x={x + 14} y="417" width="15" height="7" rx="3" fill="#4a5275" />
    </g>
  );
}

function Car({ className, body, beam = false }) {
  if (beam) {
    return (
      <g className={className}>
        <path className="ab-beam" d="M93-18l70-14v26z" fill="url(#ab-beam)" />
      </g>
    );
  }
  return (
    <g className={className}>
      <rect x="0" y="-26" width="92" height="22" rx="9" fill={body} />
      <path d="M18-26l12-16h30l14 16z" fill={body} />
      <path d="M24-27l9-11h11v11zM48-27v-11h10l10 11z" fill="#cfe4fb" />
      <circle cx="22" cy="-3" r="9" fill="#1f2440" />
      <circle cx="72" cy="-3" r="9" fill="#1f2440" />
      <circle cx="22" cy="-3" r="3.5" fill="#c9cede" />
      <circle cx="72" cy="-3" r="3.5" fill="#c9cede" />
      <rect x="86" y="-20" width="7" height="5" rx="2" fill="#ffe9a8" />
    </g>
  );
}

function Logo({ cx, cy, r }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 6} fill="#fffaf0" stroke="#e6d4ad" strokeWidth="3" />
      <image href={mark} x={cx - r * 0.95} y={cy - r * 0.78} width={r * 1.9} height={r * 1.53} />
    </g>
  );
}

function Glass({ lit }) {
  const fill = lit ? "url(#ab-warm)" : "url(#ab-glass)";
  return (
    <g className={lit ? "ab-lit" : undefined}>
      {BAYS.map((x) => (
        <g key={x}>
          <path d={arch(x, 168, 54, 64)} fill={fill} />
          <rect x={x} y="258" width="54" height="52" rx="2" fill={fill} />
          <rect x={x} y="334" width="54" height="44" rx="2" fill={fill} />
          {!MURALS.includes(x) && <rect x={x - 6} y="408" width="66" height="102" rx="2" fill={fill} />}
        </g>
      ))}
      <rect x="760" y="226" width="60" height="50" rx="2" fill={fill} />
      <rect x="732" y="452" width="116" height="62" rx="2" fill={lit ? "url(#ab-pink)" : "url(#ab-glass)"} />
      {SIDE.map((x) => (
        <g key={x}>
          <path d={arch(x, 168, 34, 64)} fill={fill} />
          <rect x={x} y="258" width="34" height="52" rx="2" fill={fill} />
          <rect x={x} y="334" width="34" height="44" rx="2" fill={fill} />
          <rect x={x - 4} y="410" width="42" height="100" rx="2" fill={fill} />
        </g>
      ))}
    </g>
  );
}

function Frames() {
  return (
    <g className="ab-frames" fill="none" stroke="#5a5040" strokeWidth="2">
      {BAYS.map((x) => (
        <g key={x}>
          <path d={arch(x, 168, 54, 64)} />
          <path d={`M${x + 27} 168v64M${x} 200h54`} />
          <rect x={x} y="258" width="54" height="52" rx="2" />
          <path d={`M${x + 27} 258v52`} />
          <rect x={x} y="334" width="54" height="44" rx="2" />
          <path d={`M${x + 27} 334v44`} />
          {!MURALS.includes(x) && <rect x={x - 6} y="408" width="66" height="102" rx="2" />}
        </g>
      ))}
      <rect x="760" y="226" width="60" height="50" rx="2" />
      <path d="M790 226v50" />
      <rect x="732" y="452" width="116" height="62" rx="2" />
      {SIDE.map((x) => (
        <g key={x}>
          <path d={arch(x, 168, 34, 64)} />
          <rect x={x} y="258" width="34" height="52" rx="2" />
          <rect x={x} y="334" width="34" height="44" rx="2" />
        </g>
      ))}
    </g>
  );
}

function Murals() {
  return (
    <g>
      {MURALS.map((x) => (
        <g key={x}>
          <rect x={x - 6} y="408" width="66" height="102" rx="2" fill="#f7f2e6" stroke="#d9c9a6" strokeWidth="2" />
          <circle cx={x + 12} cy="438" r="10" fill="#ffd166" />
          <circle cx={x + 38} cy="452" r="12" fill="#8fd3a8" />
          <path d={`M${x + 2} 488q14-16 28 0t26 0`} fill="none" stroke="#7aa7e8" strokeWidth="4" strokeLinecap="round" />
          <text x={x + 27} y="426" textAnchor="middle" className="ab-mural">
            hello
          </text>
        </g>
      ))}
    </g>
  );
}

function Student({ x, base, s = 1, tail = false }) {
  const shoulder = base - 13 * s;
  return (
    <g>
      {tail && <circle cx={x + 5 * s} cy={base - 18 * s} r={3.4 * s} />}
      <circle cx={x} cy={base - 20 * s} r={5.6 * s} />
      <path d={`M${x - 10 * s} ${base}C${x - 10 * s} ${shoulder + s} ${x - 6 * s} ${shoulder} ${x} ${shoulder}C${x + 6 * s} ${shoulder} ${x + 10 * s} ${shoulder + s} ${x + 10 * s} ${base}z`} />
    </g>
  );
}

function Teacher({ x, base, s = 1, facing = 1 }) {
  const shoulderY = base - 26 * s;
  return (
    <g>
      <circle cx={x} cy={base - 38 * s} r={5.6 * s} />
      <path d={`M${x - 8 * s} ${base}V${base - 24 * s}Q${x - 8 * s} ${base - 31 * s} ${x} ${base - 31 * s}Q${x + 8 * s} ${base - 31 * s} ${x + 8 * s} ${base - 24 * s}V${base}z`} />
      <path
        className="ab-teach-arm"
        style={{ transformOrigin: `${x + 6 * s * facing}px ${shoulderY}px` }}
        d={`M${x + 6 * s * facing} ${shoulderY}L${x + 17 * s * facing} ${base - 37 * s}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={3.4 * s}
        strokeLinecap="round"
      />
    </g>
  );
}

const CLASSROOMS = [
  { x: 244, y: 258, w: 54, h: 52, s: 0.9, panes: ["s", "g"] },
  { x: 424, y: 258, w: 54, h: 52, s: 0.9, panes: ["t", "g"] },
  { x: 604, y: 258, w: 54, h: 52, s: 0.9, panes: ["g", "s"] },
  { x: 334, y: 334, w: 54, h: 44, s: 0.78, panes: ["s", "g"] },
  { x: 514, y: 334, w: 54, h: 44, s: 0.78, panes: ["t", "s"] },
  { x: 514, y: 168, w: 54, h: 64, s: 0.85, arch: true, panes: [null, "g"] },
  { x: 760, y: 226, w: 60, h: 50, s: 0.85, panes: ["s", "T"] },
  { x: 904, y: 258, w: 34, h: 52, s: 0.85, single: true, panes: ["g"] },
  { x: 962, y: 334, w: 34, h: 44, s: 0.75, single: true, panes: ["s"] },
  { x: 238, y: 408, w: 66, h: 102, s: 1.45, single: true, panes: ["t", "g"] },
  { x: 418, y: 408, w: 66, h: 102, s: 1.3, single: true, panes: ["s", "g"] },
  { x: 598, y: 408, w: 66, h: 102, s: 1.3, single: true, panes: ["g", "s"] },
];

function panesOf(room) {
  const inset = 1.5;
  if (room.single) {
    const width = (room.w - inset * 2) / room.panes.length;
    return room.panes.map((kind, index) => ({ kind, left: room.x + inset + index * width, width }));
  }
  const half = room.w / 2;
  return [
    { kind: room.panes[0], left: room.x + inset, width: half - inset - 1.5 },
    { kind: room.panes[1], left: room.x + half + 1.5, width: half - inset - 1.5 },
  ];
}

function Seat({ cx, base, s, tail }) {
  const deskTop = base - 10 * s;
  const half = 12 * s;
  return (
    <g>
      <Student x={cx} base={deskTop} s={s} tail={tail} />
      <rect x={cx - half} y={deskTop} width={half * 2} height={2.6 * s} rx={0.8 * s} />
      <rect x={cx - half + 1.5 * s} y={deskTop} width={1.8 * s} height={10 * s} />
      <rect x={cx + half - 3.3 * s} y={deskTop} width={1.8 * s} height={10 * s} />
    </g>
  );
}

function Classes() {
  return (
    <g className="ab-shadows" aria-hidden="true">
      {CLASSROOMS.map((room) => {
        const base = room.y + room.h - 1.5;
        return panesOf(room).map((pane, index) => {
          if (!pane.kind) return null;
          const id = `ab-pane-${room.x}-${room.y}-${index}`;
          const cx = pane.left + pane.width / 2;
          return (
            <g key={id}>
              <clipPath id={id}>
                <rect x={pane.left} y={room.arch ? room.y + 30 : room.y + 1.5} width={pane.width} height={room.arch ? room.h - 31.5 : room.h - 3} />
              </clipPath>
              <g clipPath={`url(#${id})`}>
                {pane.kind === "t" && <Teacher x={pane.left + 7 * room.s} base={base} s={room.s} />}
                {pane.kind === "T" && <Teacher x={pane.left + pane.width - 7 * room.s} base={base} s={room.s} facing={-1} />}
                {(pane.kind === "s" || pane.kind === "g") && <Seat cx={cx} base={base} s={room.s} tail={pane.kind === "g"} />}
              </g>
            </g>
          );
        });
      })}
    </g>
  );
}

function ParentBike({ className, x, body, trim, shirt, helmet, kidShirt, kidHelmet }) {
  const ink = "#2b2f45";
  const pants = "#3a4268";
  return (
    <g className={className}>
      <g transform={`translate(${x} 562)`}>
        <ellipse cx="36" cy="-1" rx="34" ry="2.5" fill="#1d1b33" opacity="0.18" />
        <path d="M18 -35l8 8v8" fill="none" stroke={pants} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 -36l2 -14" stroke={kidShirt} strokeWidth="9" strokeLinecap="round" />
        <circle cx="19" cy="-58" r="5.5" fill={kidHelmet} />
        <path d="M20.5 -59.5h4.5v3h-4z" fill={ink} opacity="0.55" />
        <path d="M30 -36l14 5 2 13" fill="none" stroke={pants} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M30 -37l3 -20" stroke={shirt} strokeWidth="11" strokeLinecap="round" />
        <path d="M21 -48l12 2" stroke={kidShirt} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M34 -53l17 6" stroke={shirt} strokeWidth="4" strokeLinecap="round" />
        <circle cx="34" cy="-66" r="7" fill={helmet} />
        <path d="M36 -68.5h6v4.5h-5z" fill={ink} opacity="0.55" />
        <path d="M4 -12C4 -25 10 -31 22 -31h17c4 0 6 3 6 7v10H8z" fill={body} />
        <rect x="13" y="-36" width="27" height="5.5" rx="2.75" fill="#3b3550" />
        <path d="M30 -16h22v4H30z" fill={trim} />
        <path d="M49 -12l4 -30q1 -4 5 -4h3l-2 34z" fill={body} />
        <path d="M46 -12q10 -11 22 0" fill="none" stroke={trim} strokeWidth="3" strokeLinecap="round" />
        <path d="M57 -46l-6 -4" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="61" cy="-40" r="2.2" fill="#fff6d6" />
        <circle cx="5" cy="-20" r="1.8" fill="#f3a5a5" />
        <circle cx="14" cy="-8" r="8" fill={ink} />
        <circle cx="58" cy="-8" r="8" fill={ink} />
        <circle cx="14" cy="-8" r="3" fill="#d8dbe6" />
        <circle cx="58" cy="-8" r="3" fill="#d8dbe6" />
      </g>
    </g>
  );
}

function ShuttleBus({ className, x, flip = false }) {
  return (
    <g className={className}>
      <g transform={`translate(${x} 562)${flip ? " scale(-1 1)" : ""}`}>
        <rect x="0" y="-60" width="168" height="50" rx="12" fill="#ffca00" />
        <rect x="0" y="-60" width="168" height="10" rx="6" fill="#ffd84d" />
        {[0, 1, 2, 3, 4].map((index) => (
          <rect key={index} x={12 + index * 23} y="-50" width="18" height="15" rx="3" fill="#cfe4fb" />
        ))}
        <rect x="130" y="-50" width="16" height="36" rx="2" fill="#cfe4fb" stroke="#e0a800" strokeWidth="1.5" />
        <path d="M150-50h9q6 0 7 7v8h-16z" fill="#cfe4fb" />
        <rect x="0" y="-32" width="126" height="12" fill="#101f6b" />
        <text x="63" y="-23" textAnchor="middle" className="ab-bus-text" transform={flip ? "translate(126 0) scale(-1 1)" : undefined}>
          ASTRA
        </text>
        <rect x="-2" y="-14" width="172" height="5" rx="2.5" fill="#3a3f5c" />
        <rect x="162" y="-26" width="6" height="6" rx="2" fill="#fff3b0" />
        <rect x="0" y="-26" width="4" height="6" rx="1.5" fill="#ff6b6b" />
        <circle cx="34" cy="-8" r="10" fill="#1f2440" />
        <circle cx="134" cy="-8" r="10" fill="#1f2440" />
        <circle cx="34" cy="-8" r="4" fill="#c9cede" />
        <circle cx="134" cy="-8" r="4" fill="#c9cede" />
      </g>
    </g>
  );
}

const UPLIGHTS = PILASTERS.flatMap((x) => [
  [x, 244],
  [x, 320],
]).concat([
  [704, 220],
  [876, 220],
  [704, 330],
  [876, 330],
]);

export default function AstraBuilding({ title }) {
  return (
    <svg className="ab" viewBox="0 0 1200 640" role="img" aria-label={title}>
      <defs>
        <linearGradient id="ab-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8e6f5" />
          <stop offset="0.55" stopColor="#a9c3e2" />
          <stop offset="1" stopColor="#8aa8d4" />
        </linearGradient>
        <linearGradient id="ab-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2b8" />
          <stop offset="1" stopColor="#ffc23a" />
        </linearGradient>
        <linearGradient id="ab-pink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9ef" />
          <stop offset="1" stopColor="#ffb8c9" />
        </linearGradient>
        <linearGradient id="ab-facade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbf2" />
          <stop offset="1" stopColor="#f5ead3" />
        </linearGradient>
        <linearGradient id="ab-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe2c5" />
          <stop offset="1" stopColor="#e3d3b1" />
        </linearGradient>
        <linearGradient id="ab-tower" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6ecd6" />
          <stop offset="0.25" stopColor="#fffcf4" />
          <stop offset="1" stopColor="#f3e7cd" />
        </linearGradient>
        <radialGradient id="ab-lamp">
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffca00" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ab-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff3b0" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff3b0" stopOpacity="0" />
        </linearGradient>
        <filter id="ab-bloom" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="ab-wash" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff1c2" stopOpacity="0.75" />
          <stop offset="0.6" stopColor="#ffe6a3" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffe6a3" stopOpacity="0" />
        </linearGradient>
        <filter id="ab-soft" x="-50%" y="-20%" width="200%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="ab-white">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        <mask id="ab-mask" maskUnits="userSpaceOnUse" x="-600" y="0" width="2400" height="1400">
          <use href="#ab-scene" filter="url(#ab-white)" />
        </mask>
      </defs>

      <g id="ab-scene" className="ab-scene">
        <rect x="-600" y="520" width="2400" height="44" fill="#e8e2dc" />
        <rect x="-600" y="560" width="2400" height="80" fill="#3d4263" />
        <rect x="-600" y="640" width="2400" height="760" fill="#e9e3ef" />
        <rect x="-600" y="640" width="2400" height="8" fill="#d9d1e4" />
        <g>
          {Array.from({ length: 30 }, (_, index) => (
            <rect key={index} x={index * 80 - 550} y="598" width="40" height="5" rx="2.5" fill="#f6f5ef" />
          ))}
        </g>
        <path d="M640 564h120l-26 76H614z" fill="#f6f5ef" opacity="0.9" />
        <g fill="#3d4263">
          {[0, 1, 2, 3, 4].map((index) => (
            <rect key={index} x={624 + index * 24} y="568" width="12" height="70" transform={`skewX(-18)`} style={{ transformOrigin: "700px 600px" }} />
          ))}
        </g>
        <rect x="-600" y="556" width="2400" height="6" fill="#d6cfc8" />

        <rect x="96" y="300" width="130" height="220" fill="#d4dbe8" />
        <rect x="104" y="290" width="24" height="230" fill="#43b96a" />
        <rect x="140" y="330" width="70" height="40" fill="#b9c6da" />
        <rect x="140" y="390" width="70" height="40" fill="#b9c6da" />
        <rect x="1010" y="270" width="140" height="250" fill="#e8e2d6" />
        <rect x="1030" y="300" width="40" height="34" fill="#c8d3e3" />
        <rect x="1090" y="300" width="40" height="34" fill="#c8d3e3" />
        <rect x="1020" y="440" width="110" height="10" fill="#2f5fd0" />

        <rect x="226" y="150" width="474" height="370" fill="url(#ab-facade)" />
        <rect x="880" y="150" width="130" height="370" fill="url(#ab-side)" />

        <g className="ab-rail">
          <rect x="240" y="118" width="440" height="3" />
          <rect x="240" y="146" width="440" height="3" />
          {Array.from({ length: 23 }, (_, index) => (
            <rect key={index} x={242 + index * 19.5} y="118" width="2" height="30" />
          ))}
          <rect x="890" y="124" width="110" height="3" />
          {Array.from({ length: 7 }, (_, index) => (
            <rect key={index} x={892 + index * 17.5} y="124" width="2" height="26" />
          ))}
        </g>

        <rect x="218" y="140" width="490" height="14" rx="3" fill="#efe0bf" />
        <rect x="874" y="140" width="142" height="14" rx="3" fill="#e5d4b0" />
        {[246, 322, 394].map((y) => (
          <g key={y}>
            <rect x="222" y={y} width="482" height="8" fill="#efe1c2" />
            <rect x="876" y={y} width="138" height="8" fill="#e2d2ae" />
          </g>
        ))}
        <rect x="222" y="508" width="482" height="14" fill="#e8d7b3" />
        <rect x="876" y="508" width="138" height="14" fill="#dccba6" />

        {PILASTERS.map((x) => (
          <g key={x}>
            <rect x={x - 4} y="154" width="10" height="354" fill="#f8efdc" />
            <rect x={x - 6} y="154" width="14" height="10" fill="#ead9b4" />
          </g>
        ))}

        <path d="M696 520V108q0-62 94-68 94 6 94 68v412z" fill="url(#ab-tower)" />
        <path d="M696 108q0-62 94-68 94 6 94 68" fill="none" stroke="#e8d6ae" strokeWidth="6" />
        <path d="M720 108q4-44 70-48 66 4 70 48z" fill="#fff8e8" stroke="#e8d6ae" strokeWidth="3" />
        <g stroke="#e4cf9f" strokeWidth="2.4" strokeLinecap="round">
          {Array.from({ length: 9 }, (_, index) => {
            const angle = Math.PI * (0.12 + (index * 0.76) / 8);
            return <line key={index} x1={790 - Math.cos(angle) * 14} y1={106 - Math.sin(angle) * 10} x2={790 - Math.cos(angle) * 58} y2={106 - Math.sin(angle) * 40} />;
          })}
        </g>
        <rect x="690" y="106" width="200" height="10" rx="3" fill="#ead9b4" />
        <rect x="692" y="196" width="196" height="8" fill="#eedfbe" />
        <rect x="692" y="394" width="196" height="12" fill="#eadab6" />
        <rect x="698" y="116" width="8" height="404" fill="#f4e8cf" />
        <rect x="874" y="116" width="8" height="404" fill="#eadbb9" />
        <path d="M762 380q14-14 28 0 14-14 28 0M776 372q14-12 28 0" fill="none" stroke="#dcc597" strokeWidth="3" strokeLinecap="round" />

        <Glass lit={false} />
        <Murals />
        {BAYS.map((x) => (
          <g key={x}>
            <RoundBalcony x={x} y={232} w={54} />
            <FlatBalcony x={x} y={310} w={54} />
          </g>
        ))}
        {SIDE.map((x) => (
          <g key={x}>
            <RoundBalcony x={x} y={232} w={34} />
            <RoundBalcony x={x} y={310} w={34} />
          </g>
        ))}

        <Logo cx={790} cy={156} r={30} />

        <text x="790" y="304" textAnchor="middle" textLength="168" lengthAdjust="spacingAndGlyphs" className="ab-sign-small">
          LANGUAGE &amp; IT CENTER
        </text>
        <text x="790" y="352" textAnchor="middle" textLength="160" lengthAdjust="spacingAndGlyphs" className="ab-sign">
          ASTRA
        </text>

        <rect x="726" y="410" width="128" height="38" rx="3" fill="#2b3350" />
        <rect x="730" y="414" width="120" height="30" rx="2" className="ab-screen" />

        <rect x="884" y="462" width="40" height="16" rx="2" fill="#2f5fd0" />
        <rect x="902" y="478" width="4" height="54" fill="#9aa0b8" />

        <Tree x={300} y={540} scale={1} />
        <Tree x={555} y={544} scale={1.12} />
        <Tree x={1080} y={536} scale={0.9} />

        {[700, 852].map((x) => (
          <g key={x}>
            <rect x={x} y="500" width="34" height="20" rx="3" fill="#f4efe4" />
            <circle cx={x + 10} cy="498" r="9" fill="#4caf5c" />
            <circle cx={x + 24} cy="496" r="10" fill="#62c46c" />
            <circle cx={x + 16} cy="491" r="3" fill="#f78fb3" />
          </g>
        ))}

        <Lamp x={160} />
        <Lamp x={960} />

        <Frames />
        <ParentBike className="ab-arrive ab-arrive-left ab-arrive-far" x={6} body="#9db1dc" trim="#7e93c4" shirt="#f3ead6" helmet="#ffffff" kidShirt="#efbfcb" kidHelmet="#fff1b8" />
        <ParentBike className="ab-arrive ab-arrive-left" x={84} body="#c3b8e3" trim="#a296cc" shirt="#6672ad" helmet="#e6def8" kidShirt="#c4e6d6" kidHelmet="#ffffff" />
        <ShuttleBus className="ab-arrive ab-arrive-right" x={1212} flip />
        <Car className="ab-car ab-car-a" body="#ffffff" />
        <Car className="ab-car ab-car-b" body="#2f5fd0" />
      </g>

      <rect className="ab-tint ab-tint-warm" x="-600" y="0" width="2400" height="1400" fill="#ff8a4c" mask="url(#ab-mask)" />
      <rect className="ab-tint ab-tint-night" x="-600" y="0" width="2400" height="1400" fill="#1b2566" mask="url(#ab-mask)" />

      <g className="ab-glows">
        {UPLIGHTS.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x - 1} ${y}L${x - 11} ${y - 46}H${x + 13}L${x + 3} ${y}z`} fill="url(#ab-wash)" filter="url(#ab-soft)" />
            <rect x={x - 3} y={y - 1} width="8" height="4" rx="2" fill="#fff4c9" />
          </g>
        ))}
        <circle cx="181" cy="426" r="34" fill="url(#ab-lamp)" />
        <circle cx="981" cy="426" r="34" fill="url(#ab-lamp)" />
        <circle cx="790" cy="156" r="58" fill="url(#ab-lamp)" opacity="0.6" />
      </g>

      <Car className="ab-car ab-car-a" beam />
      <Car className="ab-car ab-car-b" beam />

      <g className="ab-night" filter="url(#ab-bloom)">
        <Glass lit />
        <Frames />
        <Logo cx={790} cy={156} r={30} />
        <text x="790" y="304" textAnchor="middle" textLength="168" lengthAdjust="spacingAndGlyphs" className="ab-sign-small ab-sign-small-lit">
          LANGUAGE &amp; IT CENTER
        </text>
        <text x="790" y="352" textAnchor="middle" textLength="160" lengthAdjust="spacingAndGlyphs" className="ab-sign ab-sign-lit">
          ASTRA
        </text>
        <rect x="730" y="414" width="120" height="30" rx="2" fill="#f2f6ff" />
      </g>

      <Classes />
    </svg>
  );
}
