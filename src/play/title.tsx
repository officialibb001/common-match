export function TitleArt() {
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <defs>
      <radialGradient id="lampglow" r="60%"><stop offset="0" stopColor="#ffe29a" stopOpacity=".6" /><stop offset="1" stopColor="#ffe29a" stopOpacity="0" /></radialGradient>
      <linearGradient id="manila" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3d79c" /><stop offset="1" stopColor="#d6a65e" /></linearGradient>
    </defs>
    <circle cx="256" cy="92" r="70" fill="url(#lampglow)" />
    <path d="M256 20c-26 0-40 16-40 36h80c0-20-14-36-40-36z" fill="#1d6b50" stroke="#0e3a2b" strokeWidth="3" />
    <rect x="252" y="56" width="8" height="64" fill="#b08a3c" /><ellipse cx="256" cy="124" rx="26" ry="6" fill="#b08a3c" />
    <ellipse cx="160" cy="232" rx="140" ry="16" fill="#000" opacity=".3" />
    <g transform="translate(40 120) rotate(-12)"><rect width="74" height="96" rx="8" fill="#000" opacity=".25" transform="translate(4 6)" /><rect width="74" height="96" rx="8" fill="url(#manila)" stroke="#8a5a2a" strokeWidth="3" />
      <path d="M37 30l10 18-10 18-10-18z" fill="none" stroke="#8a5a2a" strokeWidth="3" /><circle cx="37" cy="48" r="4" fill="var(--signal)" /></g>
    <g transform="translate(124 96) rotate(6)"><rect width="84" height="108" rx="8" fill="#000" opacity=".25" transform="translate(4 6)" /><rect width="84" height="108" rx="8" fill="#fffaf0" stroke="#8a5a2a" strokeWidth="3" />
      <path d="M8 30h68M8 48h68M8 66h68M8 84h68" stroke="#9fc3e6" strokeWidth="1.6" /><path d="M8 18h68" stroke="#e08a8a" strokeWidth="2" />
      <g transform="translate(42 56) rotate(-9)"><rect x="-30" y="-14" width="60" height="28" rx="5" fill="none" stroke="#b8322a" strokeWidth="3.5" strokeDasharray="1 0" /><text textAnchor="middle" y="7" fontSize="19" fontWeight="900" fill="#b8322a" letterSpacing="2">LOAN</text></g></g>
    <g transform="translate(208 40) rotate(14)"><rect x="-4" y="40" width="64" height="34" rx="6" fill="#5b3a22" /><rect x="6" y="70" width="44" height="12" rx="3" fill="var(--signal)" />
      <path d="M20 40c0-20 4-26 8-26s8 6 8 26z" fill="#8a5a2a" /><rect x="14" y="2" width="28" height="14" rx="7" fill="#b08a3c" /></g>
  </svg>;
}
