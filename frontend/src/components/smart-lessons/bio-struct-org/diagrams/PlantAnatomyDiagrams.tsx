import React from 'react';
import { TISSUE_PALETTE } from '../bioStructData';
import type { AnatomyHotspot } from '../FloralFormulaRenderer';

export const ROOT_ANAT_HOTSPOTS: AnatomyHotspot[] = [
  { id: 'epiblema', label: 'Epiblema + Root Hairs', xPercent: 16, yPercent: 28, role: 'Outermost absorbing layer lacking waxy cuticle; unicellular root hairs absorb soil water.' },
  { id: 'cortex', label: 'Parenchyma Cortex', xPercent: 25, yPercent: 50, role: 'Multi-layered thin-walled cells with intercellular spaces conducting apoplastic water inward.' },
  { id: 'endodermis', label: 'Endodermis (Casparian Strip)', xPercent: 34, yPercent: 64, role: 'Barrel-shaped cells sealed with waxy suberin bands (Casparian strips), forcing symplastic selective entry (passage cells face protoxylem).' },
  { id: 'xylem', label: 'Exarch Xylem', xPercent: 50, yPercent: 50, role: 'Protoxylem lies outward toward pericycle; metaxylem inward! Dicot roots have 2–6 patches; monocot roots are polyarch (>6).' },
  { id: 'pith', label: 'Pith (Small vs Large)', xPercent: 50, yPercent: 72, role: 'Small/inconspicuous in typical dicot roots vs large well-developed central pith in monocot roots.' },
];

export const RootAnatomyComparisonSvg: React.FC<{
  kind: 'dicot' | 'monocot';
  highlightId?: string;
}> = ({ kind, highlightId }) => {
  const hi = (id: string, def: string) => (highlightId === id ? '#fbbf24' : def);
  return (
    <svg viewBox="0 0 280 240" className="w-full max-w-[260px] h-auto mx-auto block" role="img" aria-label={`${kind} root transverse section`}>
      <rect width="280" height="240" rx="14" fill="#050814" />
      {/* Epiblema */}
      <circle cx="140" cy="115" r="88" fill={TISSUE_PALETTE.cortex} fillOpacity="0.16" stroke={hi('epiblema', TISSUE_PALETTE.epidermis)} strokeWidth="4" />
      <line x1="52" y1="90" x2="26" y2="85" stroke={TISSUE_PALETTE.epidermis} strokeWidth="2.5" />
      <line x1="228" y1="130" x2="254" y2="136" stroke={TISSUE_PALETTE.epidermis} strokeWidth="2.5" />
      {/* Endodermis */}
      <circle cx="140" cy="115" r="44" fill="#0f172a" stroke={hi('endodermis', TISSUE_PALETTE.endodermis)} strokeWidth="3.5" strokeDasharray="5 3" />
      {/* Vascular cylinder */}
      {kind === 'dicot' ? (
        <g>
          {/* 4-arm star xylem */}
          <path d="M140 80 L148 107 L175 115 L148 123 L140 150 L132 123 L105 115 L132 107 Z" fill={hi('xylem', TISSUE_PALETTE.xylem)} fillOpacity="0.85" />
          {[45, 135, 225, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return <circle key={deg} cx={140 + 25 * Math.cos(rad)} cy={115 + 25 * Math.sin(rad)} r="6" fill={TISSUE_PALETTE.phloem} />;
          })}
          <circle cx="140" cy="115" r="4" fill={hi('pith', TISSUE_PALETTE.pith)} />
          <text x="140" y="222" textAnchor="middle" fill="#cbd5e1" fontSize="11">Dicot Root TS: Tetrarch Exarch Xylem, Tiny Pith</text>
        </g>
      ) : (
        <g>
          {/* Polyarch ring + Large pith */}
          <circle cx="140" cy="115" r="20" fill={hi('pith', TISSUE_PALETTE.pith)} fillOpacity="0.45" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const pRad = ((deg + 22.5) * Math.PI) / 180;
            return (
              <g key={deg}>
                <circle cx={140 + 32 * Math.cos(rad)} cy={115 + 32 * Math.sin(rad)} r="4.5" fill={hi('xylem', TISSUE_PALETTE.xylem)} />
                <circle cx={140 + 32 * Math.cos(pRad)} cy={115 + 32 * Math.sin(pRad)} r="4" fill={TISSUE_PALETTE.phloem} />
              </g>
            );
          })}
          <text x="140" y="222" textAnchor="middle" fill="#cbd5e1" fontSize="11">Monocot Root TS: Polyarch (&gt;6) Exarch, Large Pith</text>
        </g>
      )}
    </svg>
  );
};

export const StemAnatomyComparisonSvg: React.FC<{
  kind: 'dicot' | 'monocot';
}> = ({ kind }) => (
  <svg viewBox="0 0 280 240" className="w-full max-w-[260px] h-auto mx-auto block" role="img" aria-label={`${kind} stem transverse section`}>
    <rect width="280" height="240" rx="14" fill="#050814" />
    {/* Epidermis & Hypodermis */}
    <circle cx="140" cy="115" r="88" fill={TISSUE_PALETTE.cortex} fillOpacity="0.14" stroke={TISSUE_PALETTE.epidermis} strokeWidth="3.5" />
    <circle
      cx="140"
      cy="115"
      r="80"
      fill="none"
      stroke={kind === 'dicot' ? TISSUE_PALETTE.hypodermis : TISSUE_PALETTE.xylem}
      strokeWidth="3.5"
      strokeOpacity="0.7"
    />
    {kind === 'dicot' ? (
      <g>
        {/* Ring of open conjoint collateral bundles */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = 140 + 52 * Math.cos(rad);
          const y = 115 + 52 * Math.sin(rad);
          return (
            <g key={deg} transform={`rotate(${deg + 90} ${x} ${y})`}>
              <path d={`M ${x - 7} ${y - 9} L ${x + 7} ${y - 9} L ${x + 7} ${y} L ${x - 7} ${y} Z`} fill={TISSUE_PALETTE.phloem} />
              <rect x={x - 7} y={y} width="14" height="3" fill={TISSUE_PALETTE.cambium} />
              <path d={`M ${x - 6} ${y + 3} L ${x + 6} ${y + 3} L ${x + 3} ${y + 14} L ${x - 3} ${y + 14} Z`} fill={TISSUE_PALETTE.xylem} />
            </g>
          );
        })}
        <circle cx="140" cy="115" r="24" fill={TISSUE_PALETTE.pith} fillOpacity="0.25" />
        <text x="140" y="222" textAnchor="middle" fill="#cbd5e1" fontSize="11">Dicot Stem: Ring of OPEN Endarch Bundles + Pith</text>
      </g>
    ) : (
      <g>
        {/* Scattered closed bundles (smaller peripheral, larger central) */}
        {[
          [92, 72, 4.5], [140, 56, 4.5], [188, 72, 4.5], [198, 120, 4.5], [82, 120, 4.5],
          [115, 95, 6.5], [165, 95, 6.5], [140, 115, 7], [118, 145, 6.5], [165, 145, 6.5],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill={TISSUE_PALETTE.phloem} stroke={TISSUE_PALETTE.hypodermis} strokeWidth="1.5" />
            <circle cx={cx} cy={cy + 3} r={r * 0.6} fill={TISSUE_PALETTE.xylem} />
          </g>
        ))}
        <text x="140" y="222" textAnchor="middle" fill="#cbd5e1" fontSize="11">Monocot Stem: Scattered CLOSED Bundles (No Cambium)</text>
      </g>
    )}
  </svg>
);

export const LeafAnatomyComparisonSvg: React.FC<{
  kind: 'dicot' | 'monocot';
  waterStressed?: boolean;
}> = ({ kind, waterStressed = false }) => (
  <svg viewBox="0 0 320 200" className="w-full h-auto block" role="img" aria-label={`${kind} leaf cross section`}>
    <rect width="320" height="200" rx="14" fill="#050814" />
    {kind === 'dicot' ? (
      <g>
        {/* Upper epidermis */}
        <rect x="20" y="28" width="280" height="16" fill={TISSUE_PALETTE.epidermis} fillOpacity="0.35" stroke={TISSUE_PALETTE.epidermis} />
        {/* Columnar Palisade */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={24 + i * 19} y="46" width="16" height="44" rx="3" fill="#22c55e" fillOpacity="0.65" />
        ))}
        {/* Loose Spongy Mesophyll */}
        {[48, 86, 128, 200, 242, 276].map((cx, i) => (
          <circle key={i} cx={cx} cy={i % 2 === 0 ? 112 : 126} r="13" fill="#4ade80" fillOpacity="0.4" />
        ))}
        {/* Vascular bundle (Xylem adaxial top, Phloem abaxial bottom) */}
        <circle cx="164" cy="112" r="22" fill="#0f172a" stroke={TISSUE_PALETTE.hypodermis} strokeWidth="2.5" />
        <circle cx="164" cy="105" r="7" fill={TISSUE_PALETTE.xylem} />
        <circle cx="164" cy="121" r="7" fill={TISSUE_PALETTE.phloem} />
        {/* Lower epidermis with stomata */}
        <rect x="20" y="146" width="115" height="14" fill={TISSUE_PALETTE.epidermis} fillOpacity="0.35" stroke={TISSUE_PALETTE.epidermis} />
        <rect x="155" y="146" width="145" height="14" fill={TISSUE_PALETTE.epidermis} fillOpacity="0.35" stroke={TISSUE_PALETTE.epidermis} />
        <text x="160" y="185" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Dorsiventral Dicot Leaf: Palisade (top) + Spongy (bottom) | Adaxial Xylem</text>
      </g>
    ) : (
      <g>
        {/* Grass Isobilateral Leaf (curved when waterStressed!) */}
        <path
          d={waterStressed ? 'M 30 62 Q 160 112 290 62' : 'M 20 34 L 300 34'}
          fill="none"
          stroke={TISSUE_PALETTE.epidermis}
          strokeWidth="12"
          strokeOpacity="0.45"
        />
        {/* Enlarged Bulliform cells */}
        {[142, 160, 178].map((cx) => (
          <ellipse key={cx} cx={cx} cy={waterStressed ? 82 : 34} rx="8" ry={waterStressed ? 6 : 11} fill="#38bdf8" fillOpacity={waterStressed ? 0.35 : 0.75} stroke="#7dd3fc" />
        ))}
        <rect x="30" y="54" width="260" height="82" rx="12" fill="#22c55e" fillOpacity="0.28" />
        <circle cx="160" cy="95" r="20" fill="#0f172a" stroke={TISSUE_PALETTE.hypodermis} strokeWidth="2.5" />
        <circle cx="160" cy="88" r="6.5" fill={TISSUE_PALETTE.xylem} />
        <circle cx="160" cy="103" r="6.5" fill={TISSUE_PALETTE.phloem} />
        <text x="160" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
          {waterStressed ? 'Flaccid Bulliform Cells → Leaf Curls Inward (Conserves Water!)' : 'Isobilateral Grass Leaf: Uniform Mesophyll + Turgid Bulliform Cells'}
        </text>
      </g>
    )}
  </svg>
);

export const StomataComparisonSvg: React.FC<{
  shape: 'kidney' | 'dumbbell';
}> = ({ shape }) => (
  <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto mx-auto block" role="img" aria-label={`${shape} guard cells`}>
    <rect width="280" height="150" rx="12" fill="#050814" />
    {shape === 'kidney' ? (
      <g>
        <path d="M128 32 C94 35, 94 105, 128 108 C118 85, 118 55, 128 32 Z" fill="#22c55e" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2" />
        <path d="M152 32 C186 35, 186 105, 152 108 C162 85, 162 55, 152 32 Z" fill="#22c55e" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2" />
        <text x="140" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Kidney-Shaped Guard Cells (Most Dicots)</text>
      </g>
    ) : (
      <g>
        <path d="M112 30 C95 30, 95 52, 112 56 L112 84 C95 88, 95 110, 112 110 L128 106 L128 34 Z" fill="#22c55e" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2" />
        <path d="M168 30 C185 30, 185 52, 168 56 L168 84 C185 88, 185 110, 168 110 L152 106 L152 34 Z" fill="#22c55e" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2" />
        <text x="140" y="136" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">Dumbbell-Shaped Guard Cells (Grasses / Poaceae)</text>
      </g>
    )}
  </svg>
);
