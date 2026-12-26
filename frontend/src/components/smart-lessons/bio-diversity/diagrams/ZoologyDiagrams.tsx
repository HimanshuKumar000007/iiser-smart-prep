import React from 'react';
import type { AnatomyHotspot } from '../bioComponents';

export const BodyPlanCrossSectionsSvg: React.FC<{
  mode: 'acoelomate' | 'pseudocoelomate' | 'coelomate';
}> = ({ mode }) => (
  <svg viewBox="0 0 420 200" className="w-full h-auto block" role="img" aria-label={`${mode} cross section`}>
    <rect width="420" height="200" fill="#050814" />
    {/* Outer Ectoderm */}
    <circle cx="210" cy="100" r="82" fill="#0ea5e9" fillOpacity="0.22" stroke="#38bdf8" strokeWidth="5" />
    {mode === 'acoelomate' && (
      <>
        <circle cx="210" cy="100" r="66" fill="#ec4899" fillOpacity="0.35" stroke="#f472b6" strokeWidth="3" />
        <circle cx="210" cy="100" r="24" fill="#050814" stroke="#fbbf24" strokeWidth="4" />
        <text x="210" y="190" textAnchor="middle" fill="#cbd5e1" fontSize="11">
          Acoelomate (Platyhelminthes): Solid Mesoderm Parenchyma — NO cavity
        </text>
      </>
    )}
    {mode === 'pseudocoelomate' && (
      <>
        <circle cx="210" cy="100" r="66" fill="#050814" stroke="#f472b6" strokeWidth="4" />
        {/* Scattered mesodermal pouches */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <circle
              key={deg}
              cx={210 + 48 * Math.cos(rad)}
              cy={100 + 48 * Math.sin(rad)}
              r="11"
              fill="#ec4899"
              fillOpacity="0.65"
            />
          );
        })}
        <circle cx="210" cy="100" r="24" fill="#050814" stroke="#fbbf24" strokeWidth="4" />
        <text x="210" y="190" textAnchor="middle" fill="#cbd5e1" fontSize="11">
          Pseudocoelomate (Aschelminthes): Scattered mesoderm pouches (not continuous lining)
        </text>
      </>
    )}
    {mode === 'coelomate' && (
      <>
        <circle cx="210" cy="100" r="68" fill="none" stroke="#f472b6" strokeWidth="7" />
        <circle cx="210" cy="100" r="32" fill="#050814" stroke="#f472b6" strokeWidth="6" />
        <circle cx="210" cy="100" r="22" fill="#050814" stroke="#fbbf24" strokeWidth="4" />
        <text x="210" y="190" textAnchor="middle" fill="#34d399" fontSize="11">
          Coelomate (Annelida → Chordata): Cavity lined on BOTH sides by Mesoderm!
        </text>
      </>
    )}
  </svg>
);

export const SYCON_HOTSPOTS: AnatomyHotspot[] = [
  { id: 'osculum', label: 'Osculum (Exit)', xPercent: 50, yPercent: 18, role: 'Large apical exit opening through which filtered water leaves the spongocoel.' },
  { id: 'ostia', label: 'Ostia (Dermal Pores)', xPercent: 28, yPercent: 55, role: 'Minute inhalant pores drawing external water inward into the canal system.' },
  { id: 'choanocyte', label: 'Choanocytes (Collar Cells)', xPercent: 50, yPercent: 58, role: 'Flagellated collar cells lining the spongocoel and canals that create water currents and perform intracellular digestion.' },
];

export const HYDRA_HOTSPOTS: AnatomyHotspot[] = [
  { id: 'cnidocyte', label: 'Cnidocyte / Nematocyst', xPercent: 25, yPercent: 25, role: 'Stinging cell on tentacles housing a coiled stinging thread (nematocyst) used for anchorage, defence, and prey capture.' },
  { id: 'gvc', label: 'Gastrovascular Cavity', xPercent: 50, yPercent: 60, role: 'Central coelenteron with ONE mouth opening (hypostome) performing extracellular then intracellular digestion.' },
];

export const NonChordateAtlasISvg: React.FC<{
  organism: 'sycon' | 'hydra' | 'planaria' | 'ascaris';
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ organism, selectedId, onSelect }) => (
  <svg viewBox="0 0 540 220" className="w-full h-auto block" role="img" aria-label={`${organism} anatomy`}>
    <rect width="540" height="220" fill="#050814" />
    {organism === 'sycon' && (
      <g>
        <path d="M210 190 L225 45 Q270 55 315 45 L330 190 Z" fill="#0d9488" fillOpacity="0.28" stroke="#2dd4bf" strokeWidth="3" />
        <ellipse cx="270" cy="44" rx="45" ry="10" fill="#050814" stroke={selectedId === 'osculum' ? '#fbbf24' : '#38bdf8'} strokeWidth="3" className="cursor-pointer" onClick={() => onSelect('osculum')} />
        {[85, 118, 152].map((y) => (
          <circle key={y} cx="218" cy={y} r="5" fill={selectedId === 'ostia' ? '#fbbf24' : '#38bdf8'} className="cursor-pointer" onClick={() => onSelect('ostia')} />
        ))}
        <rect x="242" y="75" width="56" height="105" rx="8" fill="#082f49" stroke={selectedId === 'choanocyte' ? '#fbbf24' : '#f472b6'} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('choanocyte')} />
      </g>
    )}
    {organism === 'hydra' && (
      <g>
        <path d="M242 195 L252 80 L288 80 L298 195 Z" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeWidth="3" />
        <rect x="260" y="92" width="20" height="90" fill="#050814" stroke={selectedId === 'gvc' ? '#fbbf24' : '#38bdf8'} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect('gvc')} />
        {[200, 222, 250, 290, 318, 340].map((tx, i) => (
          <path
            key={i}
            d={`M270 80 Q${tx} 40 ${tx + (i < 3 ? -25 : 25)} 28`}
            fill="none"
            stroke={selectedId === 'cnidocyte' ? '#fbbf24' : '#f472b6'}
            strokeWidth="3"
            className="cursor-pointer"
            onClick={() => onSelect('cnidocyte')}
          />
        ))}
      </g>
    )}
    {organism === 'planaria' && (
      <g>
        <path d="M120 110 C120 75, 175 62, 280 78 C365 86, 420 96, 430 110 C420 124, 365 134, 280 142 C175 158, 120 145, 120 110 Z" fill="#a855f7" fillOpacity="0.3" stroke="#c084fc" strokeWidth="3" />
        <circle cx="156" cy="100" r="5" fill="#fff" />
        <circle cx="156" cy="120" r="5" fill="#fff" />
        <text x="275" y="185" textAnchor="middle" fill="#cbd5e1" fontSize="11">Planaria: Bilateral, Triploblastic, Acoelomate + High Regeneration</text>
      </g>
    )}
    {organism === 'ascaris' && (
      <g>
        <path d="M110 100 C180 65, 330 70, 420 102" fill="none" stroke="#f59e0b" strokeWidth="14" strokeLinecap="round" />
        <path d="M120 142 C185 120, 300 125, 365 142 C392 148, 385 170, 362 162" fill="none" stroke="#fbbf24" strokeWidth="11" strokeLinecap="round" />
        <text x="275" y="195" textAnchor="middle" fill="#cbd5e1" fontSize="11">Ascaris Sexual Dimorphism: Long straight Female (top) vs Shorter Curved-Tail Male (bottom)</text>
      </g>
    )}
  </svg>
);

export const WATER_VASCULAR_HOTSPOTS: AnatomyHotspot[] = [
  { id: 'madreporite', label: 'Madreporite (Sieve)', xPercent: 56, yPercent: 34, role: 'Perforated calcareous plate letting seawater enter the stone canal into the water vascular system.' },
  { id: 'ring', label: 'Central Ring Canal', xPercent: 50, yPercent: 50, role: 'Circulates water equally into the five radiating radial canals.' },
  { id: 'tube_feet', label: 'Tube Feet & Ampullae', xPercent: 25, yPercent: 48, role: 'Hydraulic podia responsible for locomotion, prey capture/transport, and respiration.' },
];

export const EchinodermWvsSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 500 230" className="w-full h-auto block" role="img" aria-label="Asterias water vascular system">
    <rect width="500" height="230" fill="#050814" />
    {/* Star outline */}
    <polygon
      points="250,18 282,82 355,88 302,135 318,205 250,168 182,205 198,135 145,88 218,82"
      fill="#ea580c"
      fillOpacity="0.22"
      stroke="#fb923c"
      strokeWidth="2.5"
    />
    {/* Radial canals */}
    {[
      [250, 36],
      [338, 94],
      [304, 188],
      [196, 188],
      [162, 94],
    ].map(([x2, y2], idx) => (
      <g key={idx}>
        <line
          x1="250"
          y1="115"
          x2={x2}
          y2={y2}
          stroke={selectedId === 'tube_feet' ? '#fbbf24' : '#38bdf8'}
          strokeWidth="3.5"
          className="cursor-pointer"
          onClick={() => onSelect('tube_feet')}
        />
        <circle cx={(250 + x2) / 2} cy={(115 + y2) / 2} r="4.5" fill="#22d3ee" onClick={() => onSelect('tube_feet')} />
      </g>
    ))}
    {/* Ring canal */}
    <circle
      cx="250"
      cy="115"
      r="18"
      fill="none"
      stroke={selectedId === 'ring' ? '#fbbf24' : '#22d3ee'}
      strokeWidth="5"
      className="cursor-pointer"
      onClick={() => onSelect('ring')}
    />
    {/* Madreporite */}
    <circle
      cx="276"
      cy="86"
      r="9"
      fill="#fde047"
      stroke={selectedId === 'madreporite' ? '#ffffff' : '#f59e0b'}
      strokeWidth="2.5"
      className="cursor-pointer"
      onClick={() => onSelect('madreporite')}
    />
  </svg>
);

export const CHORDATE_HOTSPOTS: AnatomyHotspot[] = [
  { id: 'nerve_cord', label: 'Dorsal Hollow Nerve Cord', xPercent: 48, yPercent: 28, role: 'Single hollow tubular ectodermal neural tube lying dorsal to the notochord (unlike protostome non-chordates like annelids and arthropods with ventral, solid, double nerve cords; sponges lack a nervous system).' },
  { id: 'notochord', label: 'Notochord', xPercent: 52, yPercent: 46, role: 'Flexible mesodermal supporting rod present at least in embryo (Branchiostoma keeps it head-to-tail for life; vertebrates modify it into vertebral column).' },
  { id: 'gill_slits', label: 'Pharyngeal Gill Slits', xPercent: 28, yPercent: 64, role: 'Paired lateral perforations of the pharynx serving filter feeding or aquatic respiration (embryonic in amniotes).' },
  { id: 'post_anal', label: 'Post-Anal Tail', xPercent: 85, yPercent: 54, role: 'Muscular extension of body axis posterior to the anus aiding propulsion or balance.' },
];

export const ChordatePlanSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 600 200" className="w-full h-auto block" role="img" aria-label="Generalised chordate body plan">
    <rect width="600" height="200" fill="#050814" />
    {/* Body silhouette */}
    <path d="M60 100 C80 48, 280 42, 540 96 C440 128, 320 148, 120 142 C82 140, 62 122, 60 100 Z" fill="#1e293b" fillOpacity="0.6" stroke="#64748b" strokeWidth="2.5" />
    {/* Dorsal hollow nerve cord */}
    <path d="M90 66 Q270 54 500 92" fill="none" stroke={selectedId === 'nerve_cord' ? '#fbbf24' : '#38bdf8'} strokeWidth="6" strokeLinecap="round" className="cursor-pointer" onClick={() => onSelect('nerve_cord')} />
    {/* Notochord */}
    <path d="M95 86 Q270 76 508 98" fill="none" stroke={selectedId === 'notochord' ? '#fbbf24' : '#34d399'} strokeWidth="9" strokeLinecap="round" className="cursor-pointer" onClick={() => onSelect('notochord')} />
    {/* Pharyngeal gill slits */}
    {[130, 148, 166, 184].map((x) => (
      <rect key={x} x={x} y="106" width="8" height="22" rx="3" fill={selectedId === 'gill_slits' ? '#fbbf24' : '#f472b6'} className="cursor-pointer" onClick={() => onSelect('gill_slits')} />
    ))}
    {/* Post-anal tail indicator */}
    <rect x="440" y="88" width="95" height="24" rx="10" fill={selectedId === 'post_anal' ? '#fbbf24' : '#a855f7'} fillOpacity="0.3" stroke={selectedId === 'post_anal' ? '#fbbf24' : '#c084fc'} className="cursor-pointer" onClick={() => onSelect('post_anal')} />
  </svg>
);
