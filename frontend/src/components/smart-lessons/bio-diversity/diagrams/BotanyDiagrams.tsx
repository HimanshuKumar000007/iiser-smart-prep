import React from 'react';
import type { AnatomyHotspot } from '../bioComponents';

export const BROWN_ALGA_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'frond',
    label: 'Leaf-like Frond (Blade)',
    xPercent: 52,
    yPercent: 28,
    role: 'Photosynthetic lamina rich in Chlorophyll a, c and brown xanthophyll Fucoxanthin (stores Laminarin & Mannitol).',
  },
  {
    id: 'stipe',
    label: 'Flexible Stipe',
    xPercent: 50,
    yPercent: 58,
    role: 'Stalk-like flexible axis connecting frond to substratum attachment, absorbing strong wave currents.',
  },
  {
    id: 'holdfast',
    label: 'Holdfast',
    xPercent: 50,
    yPercent: 85,
    role: 'Anchors the thallus onto submerged rocky substratum (NOT a true vascular absorbing root!).',
  },
];

export const BrownAlgaSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 500 230" className="w-full h-auto block" role="img" aria-label="Laminaria brown alga morphology">
    <rect width="500" height="230" fill="#050814" />
    {/* Frond */}
    <path
      d="M250 130 C195 100, 175 45, 250 18 C325 45, 305 100, 250 130 Z"
      fill="#b45309"
      fillOpacity="0.55"
      stroke={selectedId === 'frond' ? '#fbbf24' : '#f59e0b'}
      strokeWidth="3"
      className="cursor-pointer"
      onClick={() => onSelect('frond')}
    />
    {/* Stipe */}
    <rect
      x="243"
      y="128"
      width="14"
      height="55"
      rx="6"
      fill="#d97706"
      stroke={selectedId === 'stipe' ? '#fbbf24' : '#f59e0b'}
      strokeWidth="2.5"
      className="cursor-pointer"
      onClick={() => onSelect('stipe')}
    />
    {/* Holdfast */}
    <path
      d="M250 180 L215 210 M250 180 L235 212 M250 180 L265 212 M250 180 L285 210"
      stroke={selectedId === 'holdfast' ? '#fbbf24' : '#cbd5e1'}
      strokeWidth="4"
      strokeLinecap="round"
      className="cursor-pointer"
      onClick={() => onSelect('holdfast')}
    />
  </svg>
);

export const BRYOPHYTE_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'capsule',
    label: 'Capsule (Meiosis → n Spores)',
    xPercent: 58,
    yPercent: 20,
    role: 'Terminal diploid sporangium where spore mother cells undergo meiosis to yield haploid spores (2n → n).',
  },
  {
    id: 'seta',
    label: 'Elongated Seta',
    xPercent: 56,
    yPercent: 45,
    role: 'Stalk lifting the capsule above the gametophyte for wind spore dispersal; depends on gametophyte for water & nutrition.',
  },
  {
    id: 'gametophyte',
    label: 'Main Leafy Gametophyte (n)',
    xPercent: 42,
    yPercent: 68,
    role: 'Dominant independent photosynthetic haploid body bearing sex organs (antheridia & archegonia).',
  },
  {
    id: 'rhizoids',
    label: 'Multicellular Branched Rhizoids',
    xPercent: 45,
    yPercent: 90,
    role: 'Anchor moss to soil (liverworts have unicellular rhizoids; neither group has true vascular roots!).',
  },
];

export const MossAnatomySvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 540 240" className="w-full h-auto block" role="img" aria-label="Funaria moss gametophyte and attached sporophyte">
    <rect width="540" height="240" fill="#050814" />
    {/* Gametophyte leafy axis */}
    <g className="cursor-pointer" onClick={() => onSelect('gametophyte')}>
      <line x1="230" y1="120" x2="230" y2="205" stroke="#22c55e" strokeWidth="6" />
      {[135, 152, 168, 185].map((y) => (
        <g key={y}>
          <ellipse cx="205" cy={y} rx="22" ry="7" fill="#16a34a" fillOpacity="0.7" />
          <ellipse cx="255" cy={y + 4} rx="22" ry="7" fill="#16a34a" fillOpacity="0.7" />
        </g>
      ))}
    </g>
    {/* Rhizoids */}
    <path
      d="M230 205 L205 228 M230 205 L230 232 M230 205 L255 228"
      stroke={selectedId === 'rhizoids' ? '#fbbf24' : '#a16207'}
      strokeWidth="3"
      className="cursor-pointer"
      onClick={() => onSelect('rhizoids')}
    />
    {/* Seta */}
    <path
      d="M230 120 Q290 70 305 46"
      fill="none"
      stroke={selectedId === 'seta' ? '#fbbf24' : '#f59e0b'}
      strokeWidth="3.5"
      className="cursor-pointer"
      onClick={() => onSelect('seta')}
    />
    {/* Capsule */}
    <ellipse
      cx="315"
      cy="46"
      rx="18"
      ry="11"
      transform="rotate(-25 315 46)"
      fill="#d97706"
      stroke={selectedId === 'capsule' ? '#fbbf24' : '#fde047'}
      strokeWidth="2.5"
      className="cursor-pointer"
      onClick={() => onSelect('capsule')}
    />
  </svg>
);

export const FLOWER_DOUBLE_FERT_HOTSPOTS: AnatomyHotspot[] = [
  {
    id: 'stigma',
    label: 'Stigma & Style (Carpel)',
    xPercent: 50,
    yPercent: 24,
    role: 'Receptive landing pad where pollen grains germinate and extend a pollen tube downward toward the ovule.',
  },
  {
    id: 'anther',
    label: 'Anther & Filament (Stamen)',
    xPercent: 25,
    yPercent: 40,
    role: 'Male whorl microsporangium producing haploid pollen grains containing male gametes.',
  },
  {
    id: 'ovary_ovule',
    label: 'Ovary → Fruit / Ovule → Seed',
    xPercent: 50,
    yPercent: 72,
    role: 'Enclosed ovules house the 7-celled, 8-nucleate embryo sac: egg + male gamete → Zygote (2n); 2 polar nuclei + 2nd male gamete → PEN (3n)!',
    diagnosticNote: 'Unique Angiosperm Double Fertilisation!',
  },
  {
    id: 'petal_sepal',
    label: 'Petals & Sepals',
    xPercent: 78,
    yPercent: 52,
    role: 'Outer perianth whorls protecting the bud (sepals) and attracting animal pollinators (petals).',
  },
];

export const FlowerCrossSectionSvg: React.FC<{
  selectedId: string;
  onSelect: (id: string) => void;
}> = ({ selectedId, onSelect }) => (
  <svg viewBox="0 0 560 230" className="w-full h-auto block" role="img" aria-label="Angiosperm flower schematic cross-section">
    <rect width="560" height="230" fill="#050814" />
    {/* Petals & Sepals */}
    <g className="cursor-pointer" onClick={() => onSelect('petal_sepal')}>
      <path d="M235 160 C130 135, 110 55, 175 45 C208 42, 240 105, 250 155" fill="#ec4899" fillOpacity="0.28" stroke={selectedId === 'petal_sepal' ? '#fbbf24' : '#f472b6'} strokeWidth="2.5" />
      <path d="M325 160 C430 135, 450 55, 385 45 C352 42, 320 105, 310 155" fill="#ec4899" fillOpacity="0.28" stroke={selectedId === 'petal_sepal' ? '#fbbf24' : '#f472b6'} strokeWidth="2.5" />
      <path d="M240 175 L195 190 L255 188 Z" fill="#16a34a" />
      <path d="M320 175 L365 190 L305 188 Z" fill="#16a34a" />
    </g>
    {/* Stamens */}
    <g className="cursor-pointer" onClick={() => onSelect('anther')}>
      <line x1="220" y1="158" x2="180" y2="85" stroke="#eab308" strokeWidth="3" />
      <ellipse cx="176" cy="82" rx="14" ry="8" fill="#fbbf24" stroke={selectedId === 'anther' ? '#ffffff' : '#f59e0b'} strokeWidth="2" />
      <line x1="340" y1="158" x2="380" y2="85" stroke="#eab308" strokeWidth="3" />
      <ellipse cx="384" cy="82" rx="14" ry="8" fill="#fbbf24" stroke={selectedId === 'anther' ? '#ffffff' : '#f59e0b'} strokeWidth="2" />
    </g>
    {/* Carpel / Pistil */}
    <g className="cursor-pointer" onClick={() => onSelect('stigma')}>
      <rect x="272" y="54" width="16" height="72" fill="#22c55e" fillOpacity="0.45" />
      <ellipse cx="280" cy="48" rx="18" ry="8" fill="#4ade80" stroke={selectedId === 'stigma' ? '#fbbf24' : '#22c55e'} strokeWidth="2.5" />
    </g>
    {/* Ovary & Ovule */}
    <g className="cursor-pointer" onClick={() => onSelect('ovary_ovule')}>
      <ellipse
        cx="280"
        cy="155"
        rx="34"
        ry="30"
        fill="#15803d"
        fillOpacity="0.45"
        stroke={selectedId === 'ovary_ovule' ? '#fbbf24' : '#4ade80'}
        strokeWidth="3"
      />
      <ellipse cx="280" cy="155" rx="16" ry="18" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="280" cy="147" r="3" fill="#fde047" />
      <circle cx="280" cy="155" r="3.5" fill="#f472b6" />
      <circle cx="280" cy="165" r="3" fill="#34d399" />
    </g>
  </svg>
);
