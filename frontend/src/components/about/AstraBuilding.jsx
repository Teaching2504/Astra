const ARCH_COLUMNS = [372, 462, 552];
const SIDE_WINDOWS = [244, 288];
const SHOP_PANES = [352, 444, 536];

function archPath(x, y, w, h) {
  const r = w / 2;
  return `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${w} 0V${y + h}z`;
}

function Balcony({ x, y, w }) {
  return (
    <g className="ab-rail">
      <rect x={x - 6} y={y} width={w + 12} height="3" rx="1.5" />
      {Array.from({ length: 7 }, (_, index) => (
        <rect key={index} x={x - 4 + index * ((w + 8) / 6)} y={y} width="1.6" height="13" />
      ))}
      <rect x={x - 6} y={y + 12} width={w + 12} height="2.4" rx="1.2" />
    </g>
  );
}

function Tree({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-5 0h10l-2-70h-6z" fill="#8a5a3b" />
      <path d="M0-48l-18-16M0-58l16-14" stroke="#8a5a3b" strokeWidth="4" strokeLinecap="round" />
      <circle cx="-30" cy="-86" r="30" fill="#4caf5c" />
      <circle cx="28" cy="-92" r="32" fill="#4caf5c" />
      <circle cx="0" cy="-118" r="36" fill="#62c46c" />
      <circle cx="-14" cy="-80" r="26" fill="#3f9a50" />
      <circle cx="20" cy="-128" r="16" fill="#86d67f" />
      <circle cx="-22" cy="-112" r="11" fill="#86d67f" />
    </g>
  );
}

function Lamp({ x }) {
  return (
    <g>
      <rect x={x - 2} y="440" width="4" height="96" rx="2" fill="#3b4366" />
      <path d={`M${x} 444q0-14 18-14`} fill="none" stroke="#3b4366" strokeWidth="4" strokeLinecap="round" />
      <rect x={x + 12} y="428" width="14" height="7" rx="3" fill="#3b4366" />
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
      <g>
        <rect x="0" y="-26" width="92" height="22" rx="9" fill={body} />
        <path d="M18-26l12-16h30l14 16z" fill={body} />
        <path d="M24-27l9-11h11v11zM48-27v-11h10l10 11z" fill="#cfe4fb" />
        <circle cx="22" cy="-3" r="9" fill="#1f2440" />
        <circle cx="72" cy="-3" r="9" fill="#1f2440" />
        <circle cx="22" cy="-3" r="3.5" fill="#c9cede" />
        <circle cx="72" cy="-3" r="3.5" fill="#c9cede" />
        <rect x="86" y="-20" width="7" height="5" rx="2" fill="#ffe9a8" />
      </g>
    </g>
  );
}

function Windows({ lit }) {
  const fill = lit ? "url(#ab-warm)" : "url(#ab-glass)";
  return (
    <g className={lit ? "ab-lit" : undefined}>
      {ARCH_COLUMNS.map((x) => (
        <g key={x}>
          <path d={archPath(x, 196, 52, 58)} fill={fill} />
          <rect x={x} y="286" width="52" height="54" rx="3" fill={fill} />
        </g>
      ))}
      {SIDE_WINDOWS.map((x) => (
        <rect key={x} x={x} y="350" width="30" height="42" rx="3" fill={fill} />
      ))}
      <path d={archPath(820, 196, 30, 58)} fill={fill} />
      <rect x="820" y="286" width="30" height="54" rx="3" fill={fill} />
      {SHOP_PANES.map((x) => (
        <rect key={x} x={x} y="384" width="84" height="118" rx="4" fill={fill} />
      ))}
      <rect x="692" y="400" width="108" height="118" rx="4" fill={fill} />
      <rect x="820" y="400" width="30" height="100" rx="3" fill={fill} />
    </g>
  );
}

function Frames() {
  return (
    <g className="ab-frames" fill="none" stroke="#2b3672" strokeWidth="2.5">
      {ARCH_COLUMNS.map((x) => (
        <g key={x}>
          <path d={archPath(x, 196, 52, 58)} />
          <path d={`M${x + 26} 196v58M${x} 228h52`} />
          <rect x={x} y="286" width="52" height="54" rx="3" />
          <path d={`M${x + 26} 286v54`} />
        </g>
      ))}
      {SHOP_PANES.map((x) => (
        <g key={x}>
          <rect x={x} y="384" width="84" height="118" rx="4" />
          <path d={`M${x} 412h84M${x + 42} 412v90`} />
        </g>
      ))}
      <rect x="692" y="400" width="108" height="118" rx="4" />
      <path d="M746 400v118" />
    </g>
  );
}

export default function AstraBuilding({ title }) {
  return (
    <svg className="ab" viewBox="0 0 1200 640" role="img" aria-label={title}>
      <defs>
        <linearGradient id="ab-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d7e8fb" />
          <stop offset="0.55" stopColor="#9fc1ea" />
          <stop offset="1" stopColor="#7ea6db" />
        </linearGradient>
        <linearGradient id="ab-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2b8" />
          <stop offset="1" stopColor="#ffc23a" />
        </linearGradient>
        <linearGradient id="ab-facade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#f6ead2" />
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
        <filter id="ab-white">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0" />
        </filter>
        <mask id="ab-mask" maskUnits="userSpaceOnUse" x="-600" y="0" width="2400" height="1400">
          <use href="#ab-scene" filter="url(#ab-white)" />
        </mask>
      </defs>

      <g id="ab-scene" className="ab-scene">
        <rect x="-600" y="520" width="2400" height="44" fill="#ece6f2" />
        <rect x="-600" y="560" width="2400" height="80" fill="#3d4263" />
        <rect x="-600" y="640" width="2400" height="760" fill="#e9e3ef" />
        <rect x="-600" y="640" width="2400" height="8" fill="#d9d1e4" />
        <g className="ab-dash">
          {Array.from({ length: 30 }, (_, index) => (
            <rect key={index} x={index * 80 - 550} y="598" width="40" height="5" rx="2.5" fill="#f6f5ef" />
          ))}
        </g>
        <rect x="-600" y="556" width="2400" height="6" fill="#d9d1e4" />

        <rect x="196" y="320" width="140" height="200" fill="#efe4cc" />
        <rect x="190" y="312" width="152" height="10" rx="3" fill="#e2d3b4" />

        <rect x="330" y="176" width="540" height="344" fill="url(#ab-facade)" />
        <path d="M640 176V112q0-34 34-40l76-14 76 14q34 6 34 40v64z" fill="#fff6e4" />
        <path d="M664 112q4-26 34-32l52-10 52 10q30 6 34 32" fill="none" stroke="#e9d6ad" strokeWidth="6" />
        <path d="M730 66q20-20 40 0" fill="none" stroke="#e9d6ad" strokeWidth="5" strokeLinecap="round" />

        <rect x="318" y="166" width="564" height="14" rx="4" fill="#efe0bf" />
        <rect x="324" y="262" width="320" height="8" fill="#efe0bf" />
        <rect x="324" y="352" width="552" height="10" fill="#efe0bf" />
        <rect x="324" y="510" width="552" height="12" fill="#e8d6b1" />
        <rect x="636" y="176" width="10" height="344" fill="#f1e3c4" />
        <rect x="800" y="176" width="10" height="186" fill="#f1e3c4" />

        <g className="ab-rail">
          <rect x="340" y="140" width="290" height="3" />
          {Array.from({ length: 15 }, (_, index) => (
            <rect key={index} x={342 + index * 20} y="140" width="2" height="26" />
          ))}
        </g>
        <rect x="380" y="146" width="44" height="20" rx="3" fill="#d6dbe6" />
        <rect x="440" y="150" width="34" height="16" rx="3" fill="#d6dbe6" />

        <Windows lit={false} />
        {ARCH_COLUMNS.map((x) => (
          <g key={x}>
            <Balcony x={x} y={254} w={52} />
            <Balcony x={x} y={340} w={52} />
          </g>
        ))}
        <Balcony x={820} y={254} w={30} />

        <Frames />

        <circle cx="750" cy="122" r="36" fill="#fff" stroke="#e9d6ad" strokeWidth="5" />
        <circle cx="750" cy="122" r="29" fill="#101f6b" />
        <path d="M750 100l6.5 15 16 1.4-12.2 10.6 3.8 15.8L750 134.4 735.9 142.8l3.8-15.8-12.2-10.6 16-1.4z" fill="#fff" />
        <path d="M734 112q14-8 30 8" fill="none" stroke="#ffca00" strokeWidth="3" strokeLinecap="round" />

        <text x="728" y="262" textAnchor="middle" textLength="150" lengthAdjust="spacingAndGlyphs" className="ab-sign-small">
          LANGUAGE CENTER
        </text>
        <text x="728" y="306" textAnchor="middle" textLength="150" lengthAdjust="spacingAndGlyphs" className="ab-sign">
          ASTRA
        </text>

        <rect x="690" y="372" width="112" height="22" rx="4" fill="#101f6b" />
        <text x="746" y="388" textAnchor="middle" className="ab-door-sign">
          WELCOME
        </text>

        {[364, 534, 660, 842].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="364" width="6" height="12" rx="2" fill="#c7a873" />
          </g>
        ))}

        <g>
          <rect x="200" y="452" width="52" height="58" rx="6" fill="#fff" stroke="#d9d1e4" strokeWidth="3" />
          <circle cx="226" cy="474" r="12" fill="#101f6b" />
          <path d="M226 465l2.6 6 6.4.6-4.9 4.2 1.5 6.3-5.6-3.4-5.6 3.4 1.5-6.3-4.9-4.2 6.4-.6z" fill="#fff" />
          <text x="226" y="500" textAnchor="middle" className="ab-board">
            ASTRA
          </text>
          <rect x="224" y="510" width="4" height="12" fill="#9aa0b8" />
        </g>

        <Tree x={150} y={528} scale={1.05} />
        <Tree x={600} y={534} scale={0.95} />
        <Tree x={985} y={530} scale={1.1} />
        <Tree x={1110} y={524} scale={0.75} />

        {[300, 420, 520, 650, 870, 930].map((x, index) => (
          <g key={x}>
            <rect x={x} y="502" width="56" height="20" rx="4" fill="#f4efe4" />
            <circle cx={x + 12} cy="500" r="11" fill={index % 2 ? "#4caf5c" : "#62c46c"} />
            <circle cx={x + 30} cy="496" r="13" fill="#4caf5c" />
            <circle cx={x + 46} cy="501" r="10" fill="#62c46c" />
            <circle cx={x + 22} cy="492" r="3" fill="#f78fb3" />
            <circle cx={x + 40} cy="494" r="3" fill="#ffd166" />
          </g>
        ))}

        <Lamp x={300} />
        <Lamp x={900} />
        <Car className="ab-car ab-car-a" body="#2f5fd0" />
        <Car className="ab-car ab-car-b" body="#ffffff" />
      </g>

      <rect className="ab-tint ab-tint-warm" x="-600" y="0" width="2400" height="1400" fill="#ff8a4c" mask="url(#ab-mask)" />
      <rect className="ab-tint ab-tint-night" x="-600" y="0" width="2400" height="1400" fill="#1b2566" mask="url(#ab-mask)" />

      <g className="ab-glows">
        {[364, 534, 660, 842].map((x) => (
          <circle key={x} cx={x} cy="372" r="18" fill="url(#ab-lamp)" />
        ))}
        <circle cx="319" cy="438" r="34" fill="url(#ab-lamp)" />
        <circle cx="919" cy="438" r="34" fill="url(#ab-lamp)" />
      </g>

      <Car className="ab-car ab-car-a" beam />
      <Car className="ab-car ab-car-b" beam />

      <g className="ab-night" filter="url(#ab-bloom)">
        <Windows lit />
        <Frames />
        <text x="728" y="306" textAnchor="middle" textLength="150" lengthAdjust="spacingAndGlyphs" className="ab-sign ab-sign-lit">
          ASTRA
        </text>
      </g>
    </svg>
  );
}
