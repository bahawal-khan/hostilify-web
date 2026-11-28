// Illustrated room visuals. These stand in for the REAL verified photos that Hostilify
// would show. To use real photos later, add images to /public/hostels and render <img> instead.

const PALETTES = [
  { wall: "#e8f3ee", wall2: "#cfe6dc", floor: "#c9a77c", bed: "#0b7a5c", blanket: "#f5a524", wood: "#8b6b45" },
  { wall: "#f4ece6", wall2: "#e8d8cb", floor: "#b98f64", bed: "#b45a6b", blanket: "#fff1d6", wood: "#7a5a3a" },
  { wall: "#e9eef8", wall2: "#d1dcf0", floor: "#a9a39a", bed: "#334e8c", blanket: "#9ec5ff", wood: "#5e5448" },
  { wall: "#f7efe0", wall2: "#ecdcb8", floor: "#a67c52", bed: "#7c4a1e", blanket: "#f2c46d", wood: "#6b4a2a" },
  { wall: "#e6f1f3", wall2: "#c6e0e4", floor: "#bfa07a", bed: "#0e7490", blanket: "#fde68a", wood: "#7a5c3a" },
  { wall: "#f3e8f4", wall2: "#e3cfe6", floor: "#c4a37d", bed: "#8b3fa0", blanket: "#ffd6f0", wood: "#7a5a3a" },
  { wall: "#eef3e6", wall2: "#d8e6c6", floor: "#b8935f", bed: "#4d7c0f", blanket: "#fef3c7", wood: "#6f5232" },
  { wall: "#f5ecec", wall2: "#ead3d3", floor: "#b08d68", bed: "#9f1239", blanket: "#fde4cf", wood: "#734f33" },
  { wall: "#e7f0f7", wall2: "#cde1ef", floor: "#b99b72", bed: "#0369a1", blanket: "#fcd34d", wood: "#705134" },
  { wall: "#f6efe7", wall2: "#ead9c4", floor: "#a98259", bed: "#b45309", blanket: "#e7f5ef", wood: "#6a4a2c" },
  { wall: "#eaf3ea", wall2: "#d2e5d2", floor: "#b7966c", bed: "#166534", blanket: "#fef08a", wood: "#6d4e30" },
  { wall: "#f1eaf6", wall2: "#ddd0ec", floor: "#b39470", bed: "#5b21b6", blanket: "#fbcfe8", wood: "#6a4c30" },
];

export const SCENES = ["Bedroom", "Study corner", "Lounge", "Mess hall"] as const;

function Window({ x = 520, y = 70 }: { x?: number; y?: number }) {
  return (
    <g>
      <rect x={x} y={y} width="170" height="150" rx="8" fill="#fff" />
      <rect x={x + 8} y={y + 8} width="154" height="134" rx="4" fill="#bfe3f5" />
      <rect x={x + 8} y={y + 8} width="154" height="70" rx="4" fill="#d9f0fb" />
      <path d={`M${x + 85} ${y + 8}v134M${x + 8} ${y + 75}h154`} stroke="#fff" strokeWidth="6" />
      <polygon points={`${x + 10},${y + 142} ${x + 160},${y + 142} ${x + 70},${y + 330} ${x - 140},${y + 330}`} fill="#fff" opacity=".16" />
    </g>
  );
}

function Bed({ x, y, c, flip }: { x: number; y: number; c: (typeof PALETTES)[number]; flip?: boolean }) {
  return (
    <g transform={flip ? `translate(${x + 190} ${y}) scale(-1 1)` : `translate(${x} ${y})`}>
      <rect x="0" y="-30" width="14" height="150" rx="6" fill={c.wood} />
      <rect x="0" y="44" width="190" height="76" rx="12" fill={c.wood} />
      <rect x="10" y="30" width="176" height="62" rx="14" fill="#fdfdfb" />
      <rect x="18" y="24" width="52" height="30" rx="12" fill="#fff" stroke="#e5e7eb" />
      <rect x="62" y="40" width="124" height="58" rx="12" fill={c.bed} />
      <rect x="62" y="40" width="124" height="14" rx="7" fill={c.blanket} opacity=".9" />
      <path d="M92 54v44M122 54v44M152 54v44" stroke="#fff" strokeOpacity=".18" strokeWidth="3" />
      <rect x="176" y="96" width="8" height="46" rx="3" fill={c.wood} />
      <rect x="8" y="96" width="8" height="46" rx="3" fill={c.wood} />
    </g>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M20 0c-20 12-26 34-8 52 2-20 12-30 8-52Zm4 0c20 12 26 34 8 52-2-20-12-30-8-52Zm-2 8c-4 16 0 30 2 44-6-14-14-26 -2-44Z" fill="#2f9e6e" />
      <path d="M6 52h36l-5 36H11L6 52Z" fill="#c2693f" />
    </g>
  );
}

function Room({ c }: { c: (typeof PALETTES)[number] }) {
  return (
    <>
      <rect width="800" height="520" fill={c.wall} />
      <rect width="800" height="300" fill={c.wall2} opacity=".55" />
      <polygon points="0,330 800,330 800,520 0,520" fill={c.floor} />
      <polygon points="0,330 800,330 800,350 0,350" fill="#000" opacity=".08" />
      <rect x="360" y="0" width="80" height="6" fill="#fff" opacity=".6" />
      <circle cx="400" cy="30" r="18" fill="#fff6c9" opacity=".9" />
      <Window />
      <Bed x={60} y={250} c={c} />
      <Bed x={300} y={250} c={c} flip />
      <rect x="270" y="330" width="14" height="60" rx="4" fill={c.wood} />
      <rect x="236" y="280" width="52" height="52" rx="6" fill={c.wood} />
      <rect x="244" y="288" width="36" height="38" rx="4" fill="#fff" opacity=".18" />
      <ellipse cx="260" cy="278" rx="20" ry="6" fill="#fff6c9" />
      <rect x="600" y="270" width="150" height="190" rx="8" fill={c.wood} />
      <rect x="608" y="278" width="64" height="174" rx="4" fill="#fff" opacity=".12" />
      <rect x="678" y="278" width="64" height="174" rx="4" fill="#fff" opacity=".12" />
      <circle cx="664" cy="368" r="4" fill="#fff" />
      <circle cx="686" cy="368" r="4" fill="#fff" />
      <ellipse cx="380" cy="450" rx="190" ry="34" fill={c.bed} opacity=".22" />
      <Plant x={540} y={380} />
    </>
  );
}

function Study({ c }: { c: (typeof PALETTES)[number] }) {
  return (
    <>
      <rect width="800" height="520" fill={c.wall} />
      <rect width="800" height="300" fill={c.wall2} opacity=".55" />
      <polygon points="0,380 800,380 800,520 0,520" fill={c.floor} />
      <rect x="70" y="60" width="240" height="14" rx="4" fill={c.wood} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={84 + i * 27} y={74 - 6 - (i % 3) * 10} width="22" height={46 + (i % 3) * 10} fill={["#0b7a5c", "#f5a524", "#3b82f6", "#e5484d"][i % 4]} opacity=".85" rx="2" transform="translate(0 6)" />
      ))}
      <rect x="70" y="150" width="240" height="14" rx="4" fill={c.wood} />
      <rect x="520" y="70" width="190" height="130" rx="8" fill="#fff" />
      <rect x="530" y="80" width="170" height="110" rx="4" fill="#bfe3f5" />
      <rect x="360" y="90" width="120" height="86" rx="8" fill="#fff" stroke="#e5e7eb" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={374 + i * 34} y={104 + (i % 2) * 14} width="26" height="30" fill={["#fde68a", "#bbf7d0", "#bae6fd"][i]} rx="3" />
      ))}
      <rect x="120" y="330" width="560" height="22" rx="8" fill={c.wood} />
      <rect x="140" y="352" width="18" height="110" fill={c.wood} />
      <rect x="642" y="352" width="18" height="110" fill={c.wood} />
      <rect x="300" y="268" width="170" height="64" rx="6" fill="#1f2937" />
      <rect x="308" y="274" width="154" height="52" rx="3" fill="#a7f3d0" />
      <rect x="290" y="332" width="190" height="8" rx="4" fill="#9ca3af" />
      <path d="M560 332 590 270l36-34" stroke="#374151" strokeWidth="7" strokeLinecap="round" fill="none" />
      <polygon points="610,226 660,236 640,262 600,246" fill={c.blanket} />
      <polygon points="640,262 700,400 560,400 600,246" fill="#fff6c9" opacity=".25" />
      <rect x="380" y="372" width="130" height="30" rx="12" fill={c.bed} />
      <rect x="400" y="330" width="90" height="48" rx="12" fill={c.bed} opacity=".9" />
      <rect x="436" y="400" width="12" height="62" fill="#374151" />
    </>
  );
}

function Lounge({ c }: { c: (typeof PALETTES)[number] }) {
  return (
    <>
      <rect width="800" height="520" fill={c.wall} />
      <rect width="800" height="300" fill={c.wall2} opacity=".55" />
      <polygon points="0,340 800,340 800,520 0,520" fill={c.floor} />
      <rect x="250" y="80" width="300" height="170" rx="10" fill="#111827" />
      <rect x="258" y="88" width="284" height="154" rx="6" fill="#0f766e" />
      <circle cx="400" cy="165" r="38" fill="#99f6e4" opacity=".7" />
      <path d="m388 148 30 17-30 17Z" fill="#0f766e" />
      <rect x="170" y="330" width="460" height="90" rx="26" fill={c.bed} />
      <rect x="150" y="300" width="70" height="120" rx="24" fill={c.bed} opacity=".9" />
      <rect x="580" y="300" width="70" height="120" rx="24" fill={c.bed} opacity=".9" />
      <rect x="190" y="288" width="420" height="66" rx="26" fill={c.bed} opacity=".85" />
      <rect x="220" y="300" width="64" height="48" rx="12" fill={c.blanket} />
      <rect x="520" y="300" width="64" height="48" rx="12" fill="#fff" opacity=".85" />
      <ellipse cx="400" cy="470" rx="240" ry="30" fill={c.wood} opacity=".3" />
      <rect x="340" y="426" width="120" height="14" rx="6" fill={c.wood} />
      <Plant x={690} y={360} />
      <rect x="60" y="90" width="110" height="140" rx="6" fill="#fff" stroke={c.wood} strokeWidth="5" />
      <circle cx="115" cy="140" r="22" fill={c.blanket} />
      <path d="M72 218c20-36 40-18 62-46 12-14 24 6 30 20v26H72Z" fill={c.bed} opacity=".8" />
    </>
  );
}

function Mess({ c }: { c: (typeof PALETTES)[number] }) {
  return (
    <>
      <rect width="800" height="520" fill={c.wall} />
      <rect width="800" height="320" fill={c.wall2} opacity=".55" />
      <polygon points="0,330 800,330 800,520 0,520" fill="#d6cdbf" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={150 + i * 170} y1="0" x2={150 + i * 170} y2="90" stroke="#374151" strokeWidth="3" />
          <path d={`M${120 + i * 170} 110a30 24 0 0 1 60 0Z`} fill={c.blanket} />
          <ellipse cx={150 + i * 170} cy="112" rx="14" ry="5" fill="#fff6c9" />
        </g>
      ))}
      <rect x="80" y="230" width="640" height="86" rx="6" fill={c.wood} opacity=".5" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={110 + i * 120} y="214" width="86" height="40" rx="8" fill="#9ca3af" />
          <rect x={104 + i * 120} y="206" width="98" height="12" rx="6" fill="#6b7280" />
          <circle cx={153 + i * 120} cy="192" r="12" fill="#fff" opacity=".35" />
        </g>
      ))}
      <rect x="110" y="340" width="580" height="30" rx="8" fill={c.wood} />
      <rect x="130" y="370" width="16" height="90" fill={c.wood} />
      <rect x="654" y="370" width="16" height="90" fill={c.wood} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <ellipse cx={170 + i * 110} cy="346" rx="34" ry="8" fill="#fff" />
          <ellipse cx={170 + i * 110} cy="344" rx="22" ry="5" fill={["#f5a524", "#0b7a5c", "#e5484d", "#f5a524", "#0b7a5c"][i]} opacity=".85" />
        </g>
      ))}
      <rect x="90" y="402" width="620" height="18" rx="8" fill={c.wood} opacity=".75" />
    </>
  );
}

// Hostels that have AI-generated sample photos in /public/hostels/<slug>/{bedroom,study,lounge,mess}.jpg
const PHOTO_SLUGS = new Set(["green-nest-boys-raiwind-road", "scholars-inn-girls-johar-town", "metro-stay-boys-gulberg", "crescent-house-girls-dha", "margalla-stay-boys-h12", "blue-pine-girls-g11", "capital-co-living-h10", "f-sector-scholars-house-f10", "sea-breeze-boys-gulshan", "clifton-heights-girls", "scholars-residency-jauhar", "campus-lane-boys-university-road"]);
const PHOTO_FILES = ["bedroom", "study", "lounge", "mess"];

export function HostelArt({ palette = 0, scene = 0, className = "", label = "Illustrated room preview", slug }: { palette?: number; scene?: number; className?: string; label?: string; slug?: string }) {
  if (slug && PHOTO_SLUGS.has(slug)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`/hostels/${slug}/${PHOTO_FILES[scene % 4]}.jpg`} alt={label} loading="lazy" className={`${className} object-cover`} />
    );
  }
  const c = PALETTES[palette % PALETTES.length];
  const S = [Room, Study, Lounge, Mess][scene % 4];
  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
      <S c={c} />
    </svg>
  );
}
