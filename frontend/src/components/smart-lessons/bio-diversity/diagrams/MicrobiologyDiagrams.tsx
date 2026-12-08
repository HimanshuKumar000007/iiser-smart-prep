import React from 'react';
import type { AnatomyHotspot } from '../bioComponents';

export const BACTERIAL_CELL_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'capsule',
    label: 'Capsule (optional)',
    xPercent: 18,
    yPercent: 22,
    role: 'Thick mucilaginous glycocalyx present in some bacteria for immune evasion & adherence (not present in all strains).',
    diagnosticNote: 'Optional accessory coat outside cell wall.',
  },
  {
    id: 'cell_wall',
    label: 'Peptidoglycan Wall',
    xPercent: 35,
    yPercent: 18,
    role: 'Non-cellulosic rigid layer of polysaccharides cross-linked by short amino-acid peptides (absent in Mycoplasma!).',
    diagnosticNote: 'Archaebacteria lack typical eubacterial peptidoglycan.',
  },
  {
    id: 'nucleoid',
    label: 'Nucleoid DNA',
    xPercent: 50,
    yPercent: 50,
    role: 'Single circular dsDNA folded in the cytoplasm without a nuclear membrane or histones.',
  },
  {
    id: 'plasmid',
    label: 'Plasmid (optional)',
    xPercent: 64,
    yPercent: 62,
    role: 'Small autonomous extrachromosomal circular DNA conferring traits such as antibiotic resistance.',
  },
  {
    id: 'ribosome',
    label: '70S Ribosomes',
    xPercent: 34,
    yPercent: 56,
    role: 'Prokaryotic protein-synthesis factories (50S + 30S subunits); universally present across bacteria.',
  },
  {
    id: 'flagellum',
    label: 'Flagellum (optional)',
    xPercent: 88,
    yPercent: 48,
    role: 'Thin proteinaceous filament (flagellin) providing motility in motile species; absent in non-motile cocci.',
  },
];

export const BacterialCellSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => {
  const hi = (id: string) =>
    selectedId === id ? 'stroke-amber-400 stroke-[3]' : 'stroke-cyan-400/60 stroke-[1.5]';
  return (
    <svg
      viewBox="0 0 600 260"
      className="w-full h-auto block"
      role="img"
      aria-label="Schematic prokaryotic bacterial cell diagram"
    >
      <defs>
        <linearGradient id="bacBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#081229" />
          <stop offset="100%" stopColor="#050814" />
        </linearGradient>
      </defs>
      <rect width="600" height="260" fill="url(#bacBg)" />
      {/* Flagellum */}
      <path
        d="M445 130 C485 95, 515 165, 555 125 C572 108, 585 130, 592 122"
        fill="none"
        stroke={selectedId === 'flagellum' ? '#fbbf24' : '#38bdf8'}
        strokeWidth={selectedId === 'flagellum' ? 4 : 2.5}
        strokeLinecap="round"
        className="cursor-pointer"
        onClick={() => onSelect('flagellum')}
      />
      {/* Pili bristles */}
      {[120, 175, 230, 290, 350, 400].map((x) => (
        <g key={x} stroke="#64748b" strokeWidth="1.5">
          <line x1={x} y1="62" x2={x - 6} y2="45" />
          <line x1={x} y1="198" x2={x + 6} y2="215" />
        </g>
      ))}
      {/* Capsule */}
      <rect
        x="85"
        y="62"
        width="365"
        height="136"
        rx="68"
        fill="#0f766e"
        fillOpacity="0.22"
        className={`cursor-pointer ${hi('capsule')}`}
        onClick={() => onSelect('capsule')}
      />
      {/* Cell Wall */}
      <rect
        x="98"
        y="74"
        width="339"
        height="112"
        rx="56"
        fill="#1e293b"
        fillOpacity="0.55"
        className={`cursor-pointer ${hi('cell_wall')}`}
        onClick={() => onSelect('cell_wall')}
      />
      {/* Plasma membrane + mesosome */}
      <rect x="108" y="84" width="319" height="92" rx="46" fill="#0b132b" stroke="#22d3ee" strokeWidth="1.5" />
      <path d="M170 84 C170 104, 185 104, 185 84" fill="none" stroke="#22d3ee" strokeWidth="1.8" />
      {/* Nucleoid tangle */}
      <path
        d="M235 128 C255 96, 295 162, 318 118 C340 94, 352 155, 315 152 C280 156, 245 148, 235 128 Z"
        fill="#164e63"
        fillOpacity="0.45"
        className={`cursor-pointer ${hi('nucleoid')}`}
        onClick={() => onSelect('nucleoid')}
      />
      {/* Plasmid ring */}
      <circle
        cx="382"
        cy="148"
        r="12"
        fill="none"
        stroke={selectedId === 'plasmid' ? '#fbbf24' : '#34d399'}
        strokeWidth={selectedId === 'plasmid' ? 3.5 : 2.2}
        className="cursor-pointer"
        onClick={() => onSelect('plasmid')}
      />
      {/* 70S Ribosomes */}
      {[
        [152, 128],
        [195, 145],
        [205, 114],
        [165, 152],
        [365, 108],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="5.5"
          fill={selectedId === 'ribosome' ? '#fbbf24' : '#f472b6'}
          className="cursor-pointer"
          onClick={() => onSelect('ribosome')}
        />
      ))}
    </svg>
  );
};

export const NOSTOC_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'sheath',
    label: 'Mucilaginous Sheath',
    xPercent: 20,
    yPercent: 22,
    role: 'Gelatinous polysaccharide sheath protecting colonial Nostoc & Anabaena filaments from desiccation.',
  },
  {
    id: 'vegetative',
    label: 'Vegetative Cell (Chl a)',
    xPercent: 34,
    yPercent: 52,
    role: 'Photosynthetic cyanobacterial cell containing chlorophyll a (oxygenic photosynthesis similar to green plants).',
    diagnosticNote: 'Prokaryotic — NO membrane-bound chloroplasts!',
  },
  {
    id: 'heterocyst',
    label: 'Heterocyst (N₂ Fixation)',
    xPercent: 58,
    yPercent: 52,
    role: 'Thick-walled pale specialised cell lacking O₂-evolving Photosystem II, allowing nitrogenase enzyme to fix atmospheric N₂ anaerobically.',
    diagnosticNote: 'Present ONLY in certain cyanobacteria (e.g., Nostoc, Anabaena).',
  },
];

export const NostocFilamentSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 600 200" className="w-full h-auto block" role="img" aria-label="Nostoc filament with heterocyst">
    <rect width="600" height="200" fill="#050814" />
    {/* Mucilaginous sheath */}
    <rect
      x="40"
      y="46"
      width="520"
      height="108"
      rx="54"
      fill="#0d9488"
      fillOpacity="0.16"
      stroke={selectedId === 'sheath' ? '#fbbf24' : '#2dd4bf'}
      strokeDasharray="6 4"
      strokeWidth={selectedId === 'sheath' ? 3 : 1.5}
      className="cursor-pointer"
      onClick={() => onSelect('sheath')}
    />
    {/* Bead-like trichome */}
    {[95, 148, 201, 254, 307, 421, 474, 522].map((cx) => (
      <ellipse
        key={cx}
        cx={cx}
        cy="100"
        rx="24"
        ry="26"
        fill="#10b981"
        fillOpacity="0.5"
        stroke={selectedId === 'vegetative' ? '#fbbf24' : '#34d399'}
        strokeWidth={selectedId === 'vegetative' ? 3 : 1.8}
        className="cursor-pointer"
        onClick={() => onSelect('vegetative')}
      />
    ))}
    {/* Heterocyst (enlarged thick-walled pale amber/teal) */}
    <g className="cursor-pointer" onClick={() => onSelect('heterocyst')}>
      <ellipse
        cx="364"
        cy="100"
        rx="30"
        ry="32"
        fill="#fde047"
        fillOpacity="0.28"
        stroke={selectedId === 'heterocyst' ? '#fbbf24' : '#facc15'}
        strokeWidth={selectedId === 'heterocyst' ? 4 : 3}
      />
      <circle cx="337" cy="100" r="4" fill="#facc15" />
      <circle cx="391" cy="100" r="4" fill="#facc15" />
    </g>
  </svg>
);

export const PROTIST_HOTSPOTS: Record<string, AnatomyHotspot[]> = {
  diatom: [
    { id: 'frustule', label: 'Silica Frustule (2 Halves)', xPercent: 50, yPercent: 28, role: 'Indestructible cell wall impregnated with silica; upper epitheca overlaps lower hypotheca like a soap box -> forms diatomaceous earth!' },
    { id: 'chloroplast', label: 'Golden Plastids', xPercent: 50, yPercent: 58, role: 'Chief marine ocean primary producers fixing vast global carbon via photosynthesis.' },
  ],
  dinoflagellate: [
    { id: 'plates', label: 'Stiff Cellulose Plates', xPercent: 50, yPercent: 30, role: 'Rigid cellulosic armour plates enclosing photosynthetic pigments (yellow, green, brown, blue or red).' },
    { id: 'flagella_dino', label: '2 Perpendicular Flagella', xPercent: 72, yPercent: 60, role: 'One longitudinal flagellum and one transverse flagellum lying in the furrow between wall plates (spinning swim).' },
  ],
  euglena: [
    { id: 'pellicle', label: 'Flexible Protein Pellicle', xPercent: 48, yPercent: 32, role: 'Protein-rich pellicle instead of a rigid cellulose wall makes Euglena body flexible.' },
    { id: 'flagella_eug', label: 'Two Flagella (1 Long, 1 Short)', xPercent: 82, yPercent: 48, role: 'Anterior swimming motility; switches to heterotrophic predation when sunlight is absent.' },
    { id: 'chloroplast_eug', label: 'Chloroplasts (Chl a, b)', xPercent: 45, yPercent: 58, role: 'Photosynthetic pigments identical to higher plants!' },
  ],
  paramecium: [
    { id: 'cilia', label: 'Coordinated Cilia Rows', xPercent: 25, yPercent: 28, role: 'Thousands of synchronised cilia propel rapid swimming and sweep food into the gullet.' },
    { id: 'gullet', label: 'Oral Groove / Gullet', xPercent: 56, yPercent: 66, role: 'Ciliated cavity opening outward that funnels water & bacteria into food vacuoles.' },
    { id: 'nuclei', label: 'Macro + Micronucleus', xPercent: 48, yPercent: 44, role: 'Dimorphic nuclei: large macronucleus for metabolism; small micronucleus for reproduction.' },
  ],
};

export const ProtistViewerSvg: React.FC<{
  kind: 'diatom' | 'dinoflagellate' | 'euglena' | 'paramecium' | 'amoeba';
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ kind, selectedId, onSelect }) => (
  <svg viewBox="0 0 560 220" className="w-full h-auto block" role="img" aria-label={`${kind} protist schematic diagram`}>
    <rect width="560" height="220" fill="#050814" />
    {kind === 'diatom' && (
      <g>
        <rect
          x="130"
          y="70"
          width="300"
          height="52"
          rx="12"
          fill="#fbbf24"
          fillOpacity="0.18"
          stroke={selectedId === 'frustule' ? '#fbbf24' : '#38bdf8'}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => onSelect('frustule')}
        />
        <rect
          x="146"
          y="102"
          width="268"
          height="46"
          rx="10"
          fill="#0f172a"
          fillOpacity="0.5"
          stroke="#94a3b8"
          strokeWidth="2"
          className="cursor-pointer"
          onClick={() => onSelect('frustule')}
        />
        <ellipse
          cx="280"
          cy="112"
          rx="90"
          ry="18"
          fill="#eab308"
          fillOpacity="0.55"
          className="cursor-pointer"
          onClick={() => onSelect('chloroplast')}
        />
      </g>
    )}
    {kind === 'dinoflagellate' && (
      <g>
        <path
          d="M280 28 L338 92 L318 175 L242 175 L222 92 Z"
          fill="#ef4444"
          fillOpacity="0.3"
          stroke={selectedId === 'plates' ? '#fbbf24' : '#f87171'}
          strokeWidth="2.5"
          className="cursor-pointer"
          onClick={() => onSelect('plates')}
        />
        <line x1="224" y1="112" x2="336" y2="112" stroke="#38bdf8" strokeWidth="4" />
        <path
          d="M336 112 Q378 102 355 128"
          fill="none"
          stroke={selectedId === 'flagella_dino' ? '#fbbf24' : '#22d3ee'}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => onSelect('flagella_dino')}
        />
        <path
          d="M280 175 C270 198, 295 206, 282 214"
          fill="none"
          stroke={selectedId === 'flagella_dino' ? '#fbbf24' : '#22d3ee'}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => onSelect('flagella_dino')}
        />
      </g>
    )}
    {kind === 'euglena' && (
      <g>
        <ellipse
          cx="265"
          cy="110"
          rx="145"
          ry="46"
          fill="#10b981"
          fillOpacity="0.22"
          stroke={selectedId === 'pellicle' ? '#fbbf24' : '#34d399'}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => onSelect('pellicle')}
        />
        <path
          d="M410 110 C452 75, 482 142, 518 102"
          fill="none"
          stroke={selectedId === 'flagella_eug' ? '#fbbf24' : '#38bdf8'}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => onSelect('flagella_eug')}
        />
        {[210, 265, 315].map((cx) => (
          <ellipse
            key={cx}
            cx={cx}
            cy="110"
            rx="22"
            ry="12"
            fill="#22c55e"
            fillOpacity="0.65"
            className="cursor-pointer"
            onClick={() => onSelect('chloroplast_eug')}
          />
        ))}
        <circle cx="372" cy="96" r="5" fill="#ef4444" />
      </g>
    )}
    {kind === 'paramecium' && (
      <g>
        <path
          d="M140 110 C140 52, 340 42, 415 88 C435 102, 435 128, 410 144 C350 178, 140 170, 140 110 Z"
          fill="#0ea5e9"
          fillOpacity="0.18"
          stroke="#38bdf8"
          strokeWidth="2.5"
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const x = 150 + i * 11;
          return (
            <g
              key={i}
              stroke={selectedId === 'cilia' ? '#fbbf24' : '#94a3b8'}
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => onSelect('cilia')}
            >
              <line x1={x} y1="62" x2={x - 5} y2="48" />
              <line x1={x} y1="158" x2={x - 5} y2="172" />
            </g>
          );
        })}
        <path
          d="M275 156 Q310 120 335 142"
          fill="none"
          stroke={selectedId === 'gullet' ? '#fbbf24' : '#f472b6'}
          strokeWidth="5"
          strokeLinecap="round"
          className="cursor-pointer"
          onClick={() => onSelect('gullet')}
        />
        <ellipse
          cx="265"
          cy="102"
          rx="26"
          ry="16"
          fill="#a855f7"
          fillOpacity="0.65"
          className="cursor-pointer"
          onClick={() => onSelect('nuclei')}
        />
        <circle cx="298" cy="108" r="6" fill="#e879f9" onClick={() => onSelect('nuclei')} />
      </g>
    )}
    {kind === 'amoeba' && (
      <path
        d="M180 115 C170 72, 225 58, 255 82 C295 45, 355 58, 348 96 C402 95, 422 135, 365 144 C372 180, 315 186, 285 154 C242 184, 185 162, 180 115 Z"
        fill="#38bdf8"
        fillOpacity="0.24"
        stroke="#38bdf8"
        strokeWidth="3"
      />
    )}
  </svg>
);

export const FUNGAL_HYPHAE_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'coenocytic',
    label: 'Coenocytic (Aseptate)',
    xPercent: 27,
    yPercent: 50,
    role: 'Continuous tube filled with multinucleated cytoplasm (no cross-walls) — characteristic of Phycomycetes like Mucor and Rhizopus.',
  },
  {
    id: 'septate',
    label: 'Septate (Cross-Walls)',
    xPercent: 73,
    yPercent: 50,
    role: 'Hyphae partitioned by perforated septa into compartments (1 nucleus or n + n dikaryon per cell) — Ascomycetes, Basidiomycetes & Deuteromycetes.',
  },
];

export const FungalStructuresSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 600 180" className="w-full h-auto block" role="img" aria-label="Coenocytic versus septate fungal hyphae">
    <rect width="600" height="180" fill="#050814" />
    {/* Left: Coenocytic */}
    <g className="cursor-pointer" onClick={() => onSelect('coenocytic')}>
      <rect
        x="30"
        y="62"
        width="240"
        height="54"
        rx="20"
        fill="#0d9488"
        fillOpacity="0.2"
        stroke={selectedId === 'coenocytic' ? '#fbbf24' : '#2dd4bf'}
        strokeWidth={selectedId === 'coenocytic' ? 3 : 2}
      />
      {[60, 95, 130, 168, 204, 240].map((cx, i) => (
        <circle key={cx} cx={cx} cy={i % 2 === 0 ? 82 : 98} r="7" fill="#a855f7" />
      ))}
    </g>
    {/* Right: Septate */}
    <g className="cursor-pointer" onClick={() => onSelect('septate')}>
      <rect
        x="330"
        y="62"
        width="240"
        height="54"
        rx="20"
        fill="#1e293b"
        fillOpacity="0.35"
        stroke={selectedId === 'septate' ? '#fbbf24' : '#38bdf8'}
        strokeWidth={selectedId === 'septate' ? 3 : 2}
      />
      {[390, 450, 510].map((x) => (
        <g key={x} stroke="#38bdf8" strokeWidth="2">
          <line x1={x} y1="62" x2={x} y2="83" />
          <line x1={x} y1="95" x2={x} y2="116" />
        </g>
      ))}
      {[360, 420, 480, 540].map((cx) => (
        <circle key={cx} cx={cx} cy="89" r="7" fill="#34d399" />
      ))}
    </g>
  </svg>
);

export const BACTERIOPHAGE_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'head',
    label: 'Protein Capsid Head (dsDNA)',
    xPercent: 50,
    yPercent: 22,
    role: 'Polyhedral protein coat made of capsomeres enclosing double-stranded DNA in T-even bacteriophages.',
  },
  {
    id: 'sheath',
    label: 'Contractile Sheath & Collar',
    xPercent: 50,
    yPercent: 52,
    role: 'Hollow helical sheath that contracts to inject viral DNA across the bacterial cell wall during infection.',
  },
  {
    id: 'tail_fibers',
    label: 'Tail Fibres (6)',
    xPercent: 74,
    yPercent: 76,
    role: 'Recognise and attach specifically to surface receptors on the host bacterium.',
  },
];

export const VirusAndLichenSvg: React.FC<{
  view: 'phage' | 'tmv' | 'viroid' | 'lichen';
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ view, selectedId, onSelect }) => (
  <svg viewBox="0 0 560 220" className="w-full h-auto block" role="img" aria-label={`${view} schematic illustration`}>
    <rect width="560" height="220" fill="#050814" />
    {view === 'phage' && (
      <g>
        <polygon
          points="280,18 322,42 322,82 280,104 238,82 238,42"
          fill="#6366f1"
          fillOpacity="0.3"
          stroke={selectedId === 'head' ? '#fbbf24' : '#818cf8'}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => onSelect('head')}
        />
        <rect
          x="266"
          y="108"
          width="28"
          height="52"
          fill="#0ea5e9"
          fillOpacity="0.3"
          stroke={selectedId === 'sheath' ? '#fbbf24' : '#38bdf8'}
          strokeWidth="2.5"
          className="cursor-pointer"
          onClick={() => onSelect('sheath')}
        />
        {[
          [266, 160, 210, 196],
          [266, 160, 228, 200],
          [294, 160, 350, 196],
          [294, 160, 332, 200],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={selectedId === 'tail_fibers' ? '#fbbf24' : '#f472b6'}
            strokeWidth="3"
            className="cursor-pointer"
            onClick={() => onSelect('tail_fibers')}
          />
        ))}
      </g>
    )}
    {view === 'tmv' && (
      <g>
        <rect x="210" y="34" width="140" height="152" rx="18" fill="#1e293b" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="2.5" />
        <path d="M280 42 C250 65, 310 85, 280 110 C250 135, 310 155, 280 176" fill="none" stroke="#fbbf24" strokeWidth="4" />
        <text x="280" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="11">TMV: ssRNA Helix + Capsomeres</text>
      </g>
    )}
    {view === 'viroid' && (
      <g>
        <ellipse cx="280" cy="110" rx="115" ry="38" fill="none" stroke="#f43f5e" strokeWidth="4" strokeDasharray="8 4" />
        <text x="280" y="114" textAnchor="middle" fill="#fda4af" fontSize="12">Free Low-MW Infectious RNA (NO Protein Coat!)</text>
      </g>
    )}
    {view === 'lichen' && (
      <g>
        <rect x="90" y="42" width="380" height="32" rx="8" fill="#94a3b8" fillOpacity="0.28" stroke="#94a3b8" />
        <rect x="90" y="74" width="380" height="44" fill="#10b981" fillOpacity="0.25" stroke="#34d399" />
        {[130, 175, 220, 265, 310, 355, 400, 435].map((cx) => (
          <circle key={cx} cx={cx} cy="96" r="10" fill="#22c55e" />
        ))}
        <rect x="90" y="118" width="380" height="58" rx="8" fill="#475569" fillOpacity="0.25" stroke="#64748b" />
        <text x="280" y="62" textAnchor="middle" fill="#e2e8f0" fontSize="11">Upper Fungal Cortex (Mycobiont Shield)</text>
        <text x="280" y="99" textAnchor="middle" fill="#ffffff" fontSize="11">Photobiont Algal / Cyanobacterial Layer (Fixes Sugar)</text>
        <text x="280" y="150" textAnchor="middle" fill="#cbd5e1" fontSize="11">Medulla Fungal Hyphae (Absorbs Water &amp; Minerals)</text>
      </g>
    )}
  </svg>
);
