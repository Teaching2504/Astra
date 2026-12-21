export function YellowPlanet() {
  return (
    <svg viewBox="0 0 240 200" aria-hidden="true">
      <defs>
        <radialGradient id="yp-glow">
          <stop offset="0.45" stopColor="#ffca00" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffca00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="yp-body" cx="36%" cy="28%" r="80%">
          <stop offset="0" stopColor="#fff4b8" />
          <stop offset="0.3" stopColor="#ffd42a" />
          <stop offset="0.7" stopColor="#ffbe00" />
          <stop offset="1" stopColor="#d98f00" />
        </radialGradient>
        <radialGradient id="yp-shade" cx="35%" cy="30%" r="75%">
          <stop offset="0.6" stopColor="#8a4b00" stopOpacity="0" />
          <stop offset="1" stopColor="#8a4b00" stopOpacity="0.35" />
        </radialGradient>
        <radialGradient id="yp-shine">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="yp-ring" x1="0" x2="1">
          <stop offset="0" stopColor="#fff0a6" />
          <stop offset="0.5" stopColor="#e8b93c" />
          <stop offset="1" stopColor="#ffe58a" />
        </linearGradient>
        <clipPath id="yp-clip">
          <circle cx="120" cy="100" r="62" />
        </clipPath>
      </defs>
      <circle cx="120" cy="100" r="98" fill="url(#yp-glow)" />
      <ellipse cx="120" cy="100" rx="114" ry="28" fill="none" stroke="url(#yp-ring)" strokeWidth="9" opacity="0.75" transform="rotate(-14 120 100)" />
      <circle cx="120" cy="100" r="62" fill="url(#yp-body)" />
      <g clipPath="url(#yp-clip)" transform="rotate(-14 120 100)">
        <rect x="40" y="66" width="160" height="11" fill="#e9a400" opacity="0.35" />
        <rect x="40" y="86" width="160" height="6" fill="#fff3b0" opacity="0.4" />
        <rect x="40" y="110" width="160" height="14" fill="#e09a00" opacity="0.35" />
        <rect x="40" y="132" width="160" height="6" fill="#fff3b0" opacity="0.35" />
        <rect x="40" y="142" width="160" height="12" fill="#d48a00" opacity="0.3" />
      </g>
      <circle cx="98" cy="80" r="10" fill="#c98200" opacity="0.3" />
      <circle cx="156" cy="90" r="6" fill="#c98200" opacity="0.28" />
      <circle cx="138" cy="136" r="11" fill="#c98200" opacity="0.22" />
      <circle cx="120" cy="100" r="62" fill="url(#yp-shade)" />
      <ellipse cx="100" cy="70" rx="22" ry="14" fill="url(#yp-shine)" />
      <path d="M6 100A114 28 0 0 0 234 100" fill="none" stroke="url(#yp-ring)" strokeWidth="9" strokeLinecap="round" transform="rotate(-14 120 100)" />
    </svg>
  );
}

export function BluePlanet() {
  return (
    <div className="cz-blue" aria-hidden="true">
      <span className="orbit">
        <i />
      </span>
      <svg viewBox="0 0 100 100">
        <defs>
          <radialGradient id="bp-body" cx="35%" cy="30%" r="80%">
            <stop offset="0" stopColor="#9cc8ff" />
            <stop offset="0.45" stopColor="#3f86f0" />
            <stop offset="1" stopColor="#1a4fb8" />
          </radialGradient>
          <clipPath id="bp-clip">
            <circle cx="50" cy="50" r="38" />
          </clipPath>
        </defs>
        <circle cx="50" cy="50" r="46" fill="#3f86f0" opacity="0.18" />
        <circle cx="50" cy="50" r="38" fill="url(#bp-body)" />
        <g clipPath="url(#bp-clip)" fill="none" stroke="#cfe3ff" strokeLinecap="round" opacity="0.7" transform="rotate(-14 50 50)">
          <path d="M8 38c14 4 28-4 42 0s28 4 42 0" strokeWidth="4" />
          <path d="M8 56c14 4 28-4 42 0s28 4 42 0" strokeWidth="3" />
          <path d="M8 70c14 3 28-3 42 0s28 3 42 0" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export function PeachPlanet() {
  return (
    <svg className="cz-peach" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="pp-body" cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ffd9bf" />
          <stop offset="0.5" stopColor="#f0a77c" />
          <stop offset="1" stopColor="#c8643e" />
        </radialGradient>
        <clipPath id="pp-clip">
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill="url(#pp-body)" />
      <g clipPath="url(#pp-clip)" transform="rotate(-10 50 50)">
        <rect x="0" y="30" width="100" height="7" fill="#fff1e6" opacity="0.35" />
        <rect x="0" y="44" width="100" height="10" fill="#b85a36" opacity="0.3" />
        <rect x="0" y="62" width="100" height="6" fill="#fff1e6" opacity="0.3" />
        <rect x="0" y="74" width="100" height="9" fill="#a94f2f" opacity="0.25" />
      </g>
      <circle cx="34" cy="40" r="6" fill="#a94f2f" opacity="0.25" />
      <circle cx="62" cy="70" r="9" fill="#a94f2f" opacity="0.2" />
    </svg>
  );
}

export function SparkleGroup() {
  return (
    <div className="cz-const" aria-hidden="true">
      <svg viewBox="0 0 200 140">
        <path d="M30 136 56 118 104 36 146 40" />
        <circle cx="30" cy="136" r="2.5" />
        <circle cx="56" cy="118" r="2" />
        <circle cx="146" cy="40" r="2.5" />
      </svg>
      <i style={{ left: "52%", top: "26%", "--s": "26px" }} />
      <i style={{ left: "72%", top: "28%", "--s": "34px", animationDelay: "-1.2s" }} />
      <i style={{ left: "28%", top: "84%", "--s": "16px", animationDelay: "-0.6s" }} />
      <i style={{ left: "78%", top: "112%", "--s": "22px", animationDelay: "-2s" }} />
    </div>
  );
}
