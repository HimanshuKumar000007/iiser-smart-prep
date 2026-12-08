import React from 'react';
import type { AnatomyHotspot } from '../FloralFormulaRenderer';

export const ROOT_TIP_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'root_hairs',
    label: 'Root Hairs (Maturation Zone)',
    xPercent: 25,
    yPercent: 22,
    role: 'Fine tubular extensions of single epidermal cells that vastly amplify surface area for water and mineral absorption.',
    diagnosticNote: 'Located in Region of Maturation — NOT near the root cap!',
  },
  {
    id: 'maturation',
    label: 'Region of Maturation',
    xPercent: 52,
    yPercent: 24,
    role: 'Cells differentiate and specialise into epidermis, cortex, endodermis, and vascular tissues.',
  },
  {
    id: 'elongation',
    label: 'Region of Elongation',
    xPercent: 52,
    yPercent: 52,
    role: 'Rapid cell enlargement and elongation driving primary growth of the root downward in length.',
  },
  {
    id: 'meristem',
    label: 'Meristematic Activity Zone',
    xPercent: 52,
    yPercent: 74,
    role: 'Very small, thin-walled, dense-cytoplasmic cells a few mm above the root cap that divide repeatedly.',
  },
  {
    id: 'root_cap',
    label: 'Root Cap',
    xPercent: 52,
    yPercent: 90,
    role: 'Thimble-like protective parenchymatous cap shielding the tender apex as it pushes through abrasive soil particles.',
  },
];

export const RootTipLongitudinalSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 420 260" className="w-full h-auto block" role="img" aria-label="Longitudinal regions of the root tip">
    <rect width="420" height="260" fill="#050814" />
    {/* Maturation Zone + Root Hairs */}
    <rect x="165" y="18" width="90" height="75" fill="#10b981" fillOpacity="0.22" stroke={selectedId === 'maturation' ? '#fbbf24' : '#34d399'} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect('maturation')} />
    {[30, 48, 66, 82].map((y) => (
      <g key={y} stroke={selectedId === 'root_hairs' ? '#fbbf24' : '#38bdf8'} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('root_hairs')}>
        <line x1="165" y1={y} x2="112" y2={y - 4} />
        <line x1="255" y1={y} x2="308" y2={y - 4} />
      </g>
    ))}
    {/* Elongation Zone */}
    <rect x="172" y="93" width="76" height="62" fill="#0ea5e9" fillOpacity="0.22" stroke={selectedId === 'elongation' ? '#fbbf24' : '#38bdf8'} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect('elongation')} />
    {/* Meristematic Zone */}
    <rect x="178" y="155" width="64" height="44" fill="#a855f7" fillOpacity="0.3" stroke={selectedId === 'meristem' ? '#fbbf24' : '#c084fc'} strokeWidth="2" className="cursor-pointer" onClick={() => onSelect('meristem')} />
    {/* Root Cap */}
    <path d="M174 199 Q210 250 246 199 Z" fill="#d97706" fillOpacity="0.45" stroke={selectedId === 'root_cap' ? '#fbbf24' : '#f59e0b'} strokeWidth="2.5" className="cursor-pointer" onClick={() => onSelect('root_cap')} />
  </svg>
);

export const AestivationSvg: React.FC<{
  type: 'valvate' | 'twisted' | 'imbricate' | 'vexillary';
}> = ({ type }) => (
  <svg viewBox="0 0 260 220" className="w-full max-w-[250px] h-auto mx-auto block" role="img" aria-label={`${type} aestivation`}>
    <rect width="260" height="220" rx="14" fill="#050814" />
    {type === 'valvate' && (
      <g stroke="#34d399" strokeWidth="5" fill="none" strokeLinecap="round">
        {[0, 72, 144, 216, 288].map((a) => {
          const r1 = ((a - 28) * Math.PI) / 180;
          const r2 = ((a + 28) * Math.PI) / 180;
          return <path key={a} d={`M ${130 + 62 * Math.cos(r1)} ${105 + 62 * Math.sin(r1)} A 62 62 0 0 1 ${130 + 62 * Math.cos(r2)} ${105 + 62 * Math.sin(r2)}`} />;
        })}
        <text x="130" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="11">Valvate: Margins meet edge-to-edge (Calotropis)</text>
      </g>
    )}
    {type === 'twisted' && (
      <g stroke="#f472b6" strokeWidth="5" fill="none" strokeLinecap="round">
        {[0, 72, 144, 216, 288].map((a) => {
          const r1 = ((a - 32) * Math.PI) / 180;
          const r2 = ((a + 32) * Math.PI) / 180;
          return <path key={a} d={`M ${130 + 54 * Math.cos(r1)} ${105 + 54 * Math.sin(r1)} L ${130 + 70 * Math.cos(r2)} ${105 + 70 * Math.sin(r2)}`} />;
        })}
        <text x="130" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="11">Twisted: Uniform 1-in, 1-out overlap (China rose)</text>
      </g>
    )}
    {type === 'imbricate' && (
      <g stroke="#fbbf24" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M 92 50 A 62 62 0 0 1 168 50" />
        <path d="M 178 68 A 56 56 0 0 1 182 142" />
        <path d="M 164 156 A 64 64 0 0 1 96 156" />
        <path d="M 80 140 A 56 56 0 0 1 82 68" />
        <path d="M 102 68 L 158 68" stroke="#38bdf8" />
        <text x="130" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="11">Imbricate: Non-directional overlap (Cassia, Gulmohar)</text>
      </g>
    )}
    {type === 'vexillary' && (
      <g fill="none" strokeLinecap="round">
        <path d="M 65 82 Q 130 22 195 82" stroke="#f472b6" strokeWidth="7" />
        <path d="M 75 95 Q 85 135 112 142" stroke="#38bdf8" strokeWidth="5" />
        <path d="M 185 95 Q 175 135 148 142" stroke="#38bdf8" strokeWidth="5" />
        <path d="M 102 148 Q 130 175 158 148" stroke="#34d399" strokeWidth="5" />
        <text x="130" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="11">Vexillary: Standard (1) &gt; Wings (2) &gt; Keel (2) (Pea)</text>
      </g>
    )}
  </svg>
);

export const PlacentationSvg: React.FC<{
  type: 'marginal' | 'axile' | 'parietal' | 'free-central' | 'basal';
}> = ({ type }) => (
  <svg viewBox="0 0 260 220" className="w-full max-w-[250px] h-auto mx-auto block" role="img" aria-label={`${type} placentation cross section`}>
    <rect width="260" height="220" rx="14" fill="#050814" />
    {type === 'marginal' && (
      <g>
        <ellipse cx="130" cy="105" rx="78" ry="42" fill="#064e3b" fillOpacity="0.4" stroke="#34d399" strokeWidth="3.5" />
        {[82, 106, 130, 154, 178].map((cx) => (
          <circle key={cx} cx={cx} cy="72" r="6.5" fill="#fbbf24" />
        ))}
        <text x="130" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="11">Marginal (Pea): Ventral suture ridge bears ovules</text>
      </g>
    )}
    {type === 'axile' && (
      <g>
        <circle cx="130" cy="105" r="64" fill="#0f172a" stroke="#34d399" strokeWidth="3.5" />
        {[90, 210, 330].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <line key={deg} x1="130" y1="105" x2={130 + 64 * Math.cos(rad)} y2={105 + 64 * Math.sin(rad)} stroke="#34d399" strokeWidth="2.5" />;
        })}
        <circle cx="130" cy="105" r="8" fill="#f59e0b" />
        {[30, 150, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <circle key={deg} cx={130 + 18 * Math.cos(rad)} cy={105 + 18 * Math.sin(rad)} r="5.5" fill="#fbbf24" />;
        })}
        <text x="130" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="11">Axile (Tomato, Lemon): Multilocular central axis</text>
      </g>
    )}
    {type === 'parietal' && (
      <g>
        <circle cx="130" cy="105" r="64" fill="#0f172a" stroke="#34d399" strokeWidth="3.5" />
        <line x1="130" y1="41" x2="130" y2="169" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="2" />
        <circle cx="75" cy="105" r="7" fill="#fbbf24" />
        <circle cx="185" cy="105" r="7" fill="#fbbf24" />
        <text x="130" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="11">Parietal (Mustard): Inner wall (± false septum replum)</text>
      </g>
    )}
    {type === 'free-central' && (
      <g>
        <circle cx="130" cy="105" r="64" fill="#0f172a" stroke="#34d399" strokeWidth="3.5" />
        <circle cx="130" cy="105" r="14" fill="#f59e0b" />
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return <circle key={deg} cx={130 + 22 * Math.cos(rad)} cy={105 + 22 * Math.sin(rad)} r="5" fill="#fbbf24" />;
        })}
        <text x="130" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="11">Free-Central (Dianthus, Primrose): No septa!</text>
      </g>
    )}
    {type === 'basal' && (
      <g>
        <path d="M90 145 C82 70, 178 70, 170 145 Q130 175 90 145 Z" fill="#0f172a" stroke="#34d399" strokeWidth="3.5" />
        <ellipse cx="130" cy="138" rx="14" ry="18" fill="#fbbf24" />
        <text x="130" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="11">Basal (Sunflower, Marigold): Single ovule at base</text>
      </g>
    )}
  </svg>
);

export const SeedAnatomySvg: React.FC<{
  kind: 'dicot' | 'monocot';
}> = ({ kind }) => (
  <svg viewBox="0 0 460 220" className="w-full h-auto block" role="img" aria-label={`${kind} seed schematic cross section`}>
    <rect width="460" height="220" fill="#050814" />
    {kind === 'dicot' ? (
      <g>
        <ellipse cx="230" cy="110" rx="110" ry="62" fill="#d97706" fillOpacity="0.22" stroke="#f59e0b" strokeWidth="3.5" />
        <path d="M125 98 Q145 102 128 118" fill="none" stroke="#38bdf8" strokeWidth="3" />
        <text x="72" y="110" fill="#38bdf8" fontSize="10">Hilum &amp; Micropyle</text>
        <ellipse cx="242" cy="84" rx="75" ry="24" fill="#fbbf24" fillOpacity="0.3" stroke="#fde047" />
        <ellipse cx="242" cy="136" rx="75" ry="24" fill="#fbbf24" fillOpacity="0.3" stroke="#fde047" />
        <path d="M155 110 L185 88 M155 110 L146 138" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
        <text x="230" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="11">Bean Seed: Testa/Tegmen + 2 Fleshy Cotyledons + Plumule/Radicle Axis (Exalbuminous)</text>
      </g>
    ) : (
      <g>
        <path d="M135 55 C135 35, 325 35, 325 55 L300 175 Q230 192 160 175 Z" fill="#78350f" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="3.5" />
        {/* Starchy Endosperm + Aleurone */}
        <path d="M148 52 C148 40, 312 40, 312 52 L292 115 L168 115 Z" fill="#fef08a" fillOpacity="0.25" stroke="#facc15" strokeWidth="2.5" />
        <text x="230" y="82" textAnchor="middle" fill="#fde047" fontSize="11">Starchy Endosperm + Protein Aleurone Layer</text>
        {/* Scutellum + Coleoptile/Plumule + Radicle/Coleorhiza */}
        <path d="M168 118 L292 118 L272 172 Q230 182 188 172 Z" fill="#10b981" fillOpacity="0.25" stroke="#34d399" strokeWidth="2.5" />
        <text x="230" y="142" textAnchor="middle" fill="#6ee7b7" fontSize="10.5">Scutellum (1 Cotyledon) | Coleoptile (Shoot) | Coleorhiza (Radicle)</text>
        <text x="230" y="204" textAnchor="middle" fill="#cbd5e1" fontSize="11">Maize Grain (Caryopsis): Fused Fruit-Wall (Pericarp) + Seed Coat</text>
      </g>
    )}
  </svg>
);
