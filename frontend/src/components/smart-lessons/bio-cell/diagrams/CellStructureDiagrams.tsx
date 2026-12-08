import React from 'react';
import type { AnatomyHotspot } from '../bioComponents';

export const CELL_EXPLORER_HOTSPOTS: Record<'animal' | 'plant', AnatomyHotspot[]> = {
  animal: [
    { id: 'nucleus', label: 'Nucleus & Nucleolus (Double)', xPercent: 50, yPercent: 48, role: 'Double-membrane envelope with pores enclosing chromatin DNA + non-membranous rRNA-making nucleolus.' },
    { id: 'rer_golgi', label: 'ER & Golgi (Single)', xPercent: 30, yPercent: 38, role: 'Rough ER synthesises secretory/membrane proteins; Golgi cis→trans stacks modify, sort & package vesicles.' },
    { id: 'mitochondria', label: 'Mitochondria (Double)', xPercent: 72, yPercent: 64, role: 'Semi-autonomous respiratory powerhouse with folded inner cristae & matrix DNA/ribosomes.' },
    { id: 'lysosome', label: 'Lysosome / Peroxisome (Single)', xPercent: 25, yPercent: 68, role: 'Acidic hydrolytic recycling vesicle (lysosome) vs H₂O₂-detoxifying catalase microbody (peroxisome).' },
    { id: 'centrosome', label: 'Centrosome (Non-Membranous)', xPercent: 70, yPercent: 28, role: 'Two perpendicular microtubule-triplet centrioles organising the animal mitotic spindle.' },
  ],
  plant: [
    { id: 'cell_wall', label: 'Cell Wall + Middle Lamella', xPercent: 14, yPercent: 22, role: 'Rigid cellulose primary wall cemented to neighbours by calcium pectate middle lamella & bridged by plasmodesmata.' },
    { id: 'vacuole', label: 'Central Vacuole (Tonoplast)', xPercent: 45, yPercent: 54, role: 'Single-membrane tonoplast housing osmotic cell sap that maintains turgor and pushes nucleus peripherally.' },
    { id: 'chloroplast', label: 'Chloroplast (Double)', xPercent: 76, yPercent: 68, role: 'Semi-autonomous plastid with thylakoid grana (light phase) & stroma (carbon fixation) — absent in roots/non-green cells!' },
    { id: 'nucleus', label: 'Peripheral Nucleus (Double)', xPercent: 72, yPercent: 30, role: 'Contains chromatin and nucleolus; displaced near periphery by the large central vacuole.' },
    { id: 'mitochondria', label: 'Mitochondria (Double)', xPercent: 26, yPercent: 74, role: 'Plant cells ALSO contain mitochondria alongside chloroplasts for aerobic respiration!' },
  ],
};

export const EukaryoticCellSvg: React.FC<{
  mode: 'animal' | 'plant';
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ mode, selectedId, onSelect }) => {
  const hi = (id: string, def: string) => (selectedId === id ? '#fbbf24' : def);
  return (
    <svg viewBox="0 0 560 250" className="w-full h-auto block" role="img" aria-label={`Generalized ${mode} eukaryotic cell`}>
      <rect width="560" height="250" fill="#050814" />
      {mode === 'animal' ? (
        <g>
          <ellipse cx="280" cy="125" rx="185" ry="96" fill="#0f172a" fillOpacity="0.65" stroke="#38bdf8" strokeWidth="3.5" />
          {/* Nucleus */}
          <g className="cursor-pointer" onClick={() => onSelect('nucleus')}>
            <circle cx="280" cy="120" r="36" fill="#6366f1" fillOpacity="0.28" stroke={hi('nucleus', '#818cf8')} strokeWidth="3" />
            <circle cx="288" cy="116" r="11" fill="#c084fc" />
          </g>
          {/* ER + Golgi */}
          <g className="cursor-pointer" onClick={() => onSelect('rer_golgi')}>
            <path d="M165 88 Q210 74 238 96 Q205 112 162 104 Z" fill="#10b981" fillOpacity="0.28" stroke={hi('rer_golgi', '#34d399')} strokeWidth="2.5" />
            <path d="M150 118 Q185 112 205 125" fill="none" stroke={hi('rer_golgi', '#22d3ee')} strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* Mitochondrion */}
          <ellipse cx="390" cy="155" rx="34" ry="18" fill="#ea580c" fillOpacity="0.35" stroke={hi('mitochondria', '#fb923c')} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('mitochondria')} />
          {/* Lysosome */}
          <circle cx="152" cy="162" r="14" fill="#ec4899" fillOpacity="0.38" stroke={hi('lysosome', '#f472b6')} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('lysosome')} />
          {/* Centrosome */}
          <g className="cursor-pointer" onClick={() => onSelect('centrosome')}>
            <rect x="372" y="64" width="16" height="6" fill={hi('centrosome', '#fbbf24')} />
            <rect x="382" y="72" width="6" height="16" fill={hi('centrosome', '#fbbf24')} />
          </g>
        </g>
      ) : (
        <g>
          {/* Cell Wall + Plasma Membrane */}
          <rect x="70" y="22" width="420" height="206" rx="28" fill="#14532d" fillOpacity="0.22" stroke={hi('cell_wall', '#22c55e')} strokeWidth="6" className="cursor-pointer" onClick={() => onSelect('cell_wall')} />
          <rect x="80" y="32" width="400" height="186" rx="22" fill="#0f172a" fillOpacity="0.55" stroke="#4ade80" strokeWidth="1.5" />
          {/* Large Central Vacuole */}
          <path d="M125 65 Q255 48 330 85 Q342 155 280 185 Q140 192 125 135 Z" fill="#0ea5e9" fillOpacity="0.24" stroke={hi('vacuole', '#38bdf8')} strokeWidth="3" className="cursor-pointer" onClick={() => onSelect('vacuole')} />
          {/* Peripheral Nucleus */}
          <g className="cursor-pointer" onClick={() => onSelect('nucleus')}>
            <circle cx="395" cy="76" r="28" fill="#6366f1" fillOpacity="0.3" stroke={hi('nucleus', '#818cf8')} strokeWidth="3" />
            <circle cx="400" cy="74" r="9" fill="#c084fc" />
          </g>
          {/* Chloroplast */}
          <ellipse cx="418" cy="166" rx="34" ry="18" fill="#16a34a" fillOpacity="0.45" stroke={hi('chloroplast', '#4ade80')} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('chloroplast')} />
          {/* Mitochondrion */}
          <ellipse cx="152" cy="184" rx="26" ry="13" fill="#ea580c" fillOpacity="0.38" stroke={hi('mitochondria', '#fb923c')} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('mitochondria')} />
        </g>
      )}
    </svg>
  );
};

export const ENERGY_ORGANELLE_HOTSPOTS: Record<'mitochondria' | 'chloroplast', AnatomyHotspot[]> = {
  mitochondria: [
    { id: 'cristae', label: 'Cristae (Inner Foldings)', xPercent: 50, yPercent: 52, role: 'Deep inner membrane folds expanding surface area for electron transport & ATP synthase.' },
    { id: 'matrix', label: 'Mitochondrial Matrix (mtDNA & Ribosomes)', xPercent: 34, yPercent: 48, role: 'Enzyme-rich interior housing Krebs cycle enzymes, circular dsDNA & ribosomes.' },
    { id: 'outer', label: 'Outer Membrane & Intermembrane Space', xPercent: 72, yPercent: 28, role: 'Smooth porin-bearing outer membrane; H⁺ gradient builds in the intermembrane space.' },
  ],
  chloroplast: [
    { id: 'grana', label: 'Grana (Stacked Thylakoids)', xPercent: 38, yPercent: 48, role: 'Disc stacks housing chlorophylls & photosystems (light-dependent ATP/NADPH synthesis); internal lumen distinct from stroma!' },
    { id: 'stroma_lamellae', label: 'Stroma Lamellae', xPercent: 58, yPercent: 52, role: 'Unstacked membrane bridges interconnecting adjacent grana stacks.' },
    { id: 'stroma', label: 'Stroma (cpDNA & 70S Ribosomes)', xPercent: 74, yPercent: 36, role: 'Fluid compartment housing Calvin cycle CO₂-fixation enzymes, starch grains & circular DNA.' },
  ],
};

export const EnergyOrganelleSvg: React.FC<{
  kind: 'mitochondria' | 'chloroplast';
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ kind, selectedId, onSelect }) => (
  <svg viewBox="0 0 500 200" className="w-full h-auto block" role="img" aria-label={`${kind} cutaway structure`}>
    <rect width="500" height="200" rx="14" fill="#050814" />
    {kind === 'mitochondria' ? (
      <g>
        <ellipse cx="250" cy="100" rx="185" ry="68" fill="#7c2d12" fillOpacity="0.28" stroke={selectedId === 'outer' ? '#fbbf24' : '#f97316'} strokeWidth="3.5" className="cursor-pointer" onClick={() => onSelect('outer')} />
        <path
          d="M95 100 C95 55, 130 55, 135 88 C142 120, 160 120, 165 78 C172 55, 200 55, 205 92 C210 122, 232 122, 238 78 C245 55, 278 55, 285 95 C292 122, 316 122, 322 76 C332 55, 405 55, 405 100 C405 145, 340 145, 330 112 C320 88, 298 88, 290 124 C280 145, 248 145, 240 112 C230 88, 208 88, 200 124 C190 145, 152 145, 145 110 C138 88, 95 135, 95 100 Z"
          fill="#fb923c"
          fillOpacity="0.22"
          stroke={selectedId === 'cristae' ? '#fbbf24' : '#fdba74'}
          strokeWidth="2.5"
          className="cursor-pointer"
          onClick={() => onSelect('cristae')}
        />
        <circle cx="170" cy="100" r="14" fill="none" stroke={selectedId === 'matrix' ? '#fbbf24' : '#38bdf8'} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('matrix')} />
      </g>
    ) : (
      <g>
        <ellipse cx="250" cy="100" rx="185" ry="68" fill="#14532d" fillOpacity="0.32" stroke="#22c55e" strokeWidth="3.5" className="cursor-pointer" onClick={() => onSelect('stroma')} />
        <ellipse cx="250" cy="100" rx="174" ry="59" fill="#052e16" fillOpacity="0.4" stroke="#4ade80" strokeWidth="1.8" className="cursor-pointer" onClick={() => onSelect('stroma')} />
        {/* Stroma Lamellae */}
        <line x1="175" y1="95" x2="325" y2="95" stroke={selectedId === 'stroma_lamellae' ? '#fbbf24' : '#86efac'} strokeWidth="4" className="cursor-pointer" onClick={() => onSelect('stroma_lamellae')} />
        <line x1="175" y1="112" x2="325" y2="112" stroke={selectedId === 'stroma_lamellae' ? '#fbbf24' : '#86efac'} strokeWidth="4" className="cursor-pointer" onClick={() => onSelect('stroma_lamellae')} />
        {/* Grana stacks */}
        {[175, 250, 325].map((cx) => (
          <g key={cx} className="cursor-pointer" onClick={() => onSelect('grana')}>
            {[75, 86, 97, 108, 119].map((y) => (
              <rect key={y} x={cx - 22} y={y} width="44" height="7" rx="3" fill="#22c55e" stroke={selectedId === 'grana' ? '#fbbf24' : '#86efac'} strokeWidth="1.5" />
            ))}
          </g>
        ))}
      </g>
    )}
  </svg>
);

export const MicrotubuleSectionSvg: React.FC<{
  kind: 'axoneme_9_2' | 'cilium_9_0' | 'centriole_triplets';
}> = ({ kind }) => (
  <svg viewBox="0 0 260 220" className="w-full max-w-[240px] mx-auto block" role="img" aria-label={`${kind} microtubule cross section`}>
    <rect width="260" height="220" rx="14" fill="#050814" />
    <circle cx="130" cy="105" r="80" fill="#0f172a" fillOpacity="0.55" stroke={kind === 'centriole_triplets' ? 'none' : '#38bdf8'} strokeWidth="2.5" />
    {/* 9 outer units */}
    {Array.from({ length: 9 }).map((_, i) => {
      const deg = i * 40 - 90;
      const rad = (deg * Math.PI) / 180;
      const cx = 130 + 56 * Math.cos(rad);
      const cy = 105 + 56 * Math.sin(rad);
      return (
        <g key={i} transform={`rotate(${deg + 90} ${cx} ${cy})`}>
          <circle cx={cx - 4} cy={cy} r="5" fill="#fbbf24" />
          <circle cx={cx + 4} cy={cy} r="5" fill="#f59e0b" />
          {kind === 'centriole_triplets' && <circle cx={cx + 11} cy={cy - 2} r="4.5" fill="#ef4444" />}
        </g>
      );
    })}
    {/* Central pair only for 9+2 */}
    {kind === 'axoneme_9_2' && (
      <>
        <circle cx="122" cy="105" r="7" fill="#34d399" />
        <circle cx="138" cy="105" r="7" fill="#34d399" />
      </>
    )}
    {kind === 'centriole_triplets' && <circle cx="130" cy="105" r="9" fill="#a855f7" />}
    <text x="130" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
      {kind === 'axoneme_9_2'
        ? 'Motile Cilium/Flagellum: 9 Doublets + 2 Singlets'
        : kind === 'cilium_9_0'
        ? 'Primary Sensory Cilium: 9 Doublets + 0'
        : 'Centriole / Basal Body: 9 Peripheral Triplets + Hub'}
    </text>
  </svg>
);
