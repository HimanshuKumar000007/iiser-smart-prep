import React from 'react';
import { computeEnzymeVelocity, computeInhibitionParams, InhibitionMode } from '../bioCellEngine';

export const HaworthGlucoseSvg: React.FC<{
  anomer: 'alpha' | 'beta';
}> = ({ anomer }) => (
  <svg viewBox="0 0 260 190" className="w-full max-w-[240px] mx-auto block" role="img" aria-label={`${anomer}-D-glucose Haworth ring`}>
    <rect width="260" height="190" rx="12" fill="#050814" />
    {/* Pyranose hexagon with ring O at upper right */}
    <polygon points="62,102 95,60 165,60 198,102 165,144 95,144" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
    <circle cx="165" cy="60" r="11" fill="#050814" stroke="#ef4444" strokeWidth="2.5" />
    <text x="165" y="64" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="bold">O</text>
    {/* C-6 CH2OH */}
    <line x1="95" y1="60" x2="95" y2="30" stroke="#94a3b8" strokeWidth="2" />
    <text x="95" y="22" textAnchor="middle" fill="#cbd5e1" fontSize="10">CH₂OH (C-6)</text>
    {/* Anomeric C-1 on right vertex (198, 102) */}
    <line x1="198" y1="102" x2="198" y2="72" stroke={anomer === 'beta' ? '#fbbf24' : '#64748b'} strokeWidth="2.5" />
    <line x1="198" y1="102" x2="198" y2="134" stroke={anomer === 'alpha' ? '#fbbf24' : '#64748b'} strokeWidth="2.5" />
    <text x="218" y="72" fill={anomer === 'beta' ? '#fbbf24' : '#94a3b8'} fontSize="10.5" fontWeight="bold">
      {anomer === 'beta' ? 'OH (Up → β!)' : 'H'}
    </text>
    <text x="218" y="138" fill={anomer === 'alpha' ? '#fbbf24' : '#94a3b8'} fontSize="10.5" fontWeight="bold">
      {anomer === 'alpha' ? 'OH (Down → α!)' : 'H'}
    </text>
    <text x="130" y="176" textAnchor="middle" fill="#34d399" fontSize="10.5">
      {anomer === 'alpha' ? 'α-D-Glucose → Forms Helical Starch/Glycogen' : 'β-D-Glucose → Forms Straight Cellulose Sheets'}
    </text>
  </svg>
);

export const ActivationEnergySvg: React.FC<{
  barrierScale: number; // 0.35 to 0.75 fraction of uncatalysed Ea
}> = ({ barrierScale }) => {
  const peakY = 48 + (1 - barrierScale) * 72;
  return (
    <svg viewBox="0 0 420 200" className="w-full max-w-md mx-auto block" role="img" aria-label="Activation energy comparison">
      <rect width="420" height="200" rx="12" fill="#050814" />
      <line x1="42" y1="20" x2="42" y2="170" stroke="#64748b" strokeWidth="1.5" />
      <line x1="42" y1="170" x2="395" y2="170" stroke="#64748b" strokeWidth="1.5" />
      {/* Uncatalysed path */}
      <path d="M55 110 C125 110, 145 25, 200 25 C255 25, 280 142, 370 142" fill="none" stroke="#f43f5e" strokeWidth="3" strokeDasharray="5 3" />
      {/* Catalysed path (SAME start y=110 and SAME product y=142!) */}
      <path d={`M55 110 C125 110, 155 ${peakY}, 200 ${peakY} C245 ${peakY}, 280 142, 370 142`} fill="none" stroke="#34d399" strokeWidth="3.5" />
      <text x="64" y="102" fill="#cbd5e1" fontSize="10">Reactants (S)</text>
      <text x="335" y="135" fill="#cbd5e1" fontSize="10">Products (P)</text>
      <text x="200" y="18" textAnchor="middle" fill="#fda4af" fontSize="10">Uncatalysed Ea (High)</text>
      <text x="200" y={peakY - 7} textAnchor="middle" fill="#6ee7b7" fontSize="10">Enzyme-Catalysed Ea (Lower)</text>
      <text x="215" y="188" textAnchor="middle" fill="#fde047" fontSize="10">ΔG (S → P) &amp; Keq Remain Strictly UNCHANGED!</text>
    </svg>
  );
};

export const MichaelisMentenGraphSvg: React.FC<{
  vmax: number;
  km: number;
  currentS: number;
  inhibitionMode: InhibitionMode;
  alphaFactor?: number;
}> = ({ vmax, km, currentS, inhibitionMode, alphaFactor = 2 }) => {
  const maxS = 20;
  const { alpha, alphaPrime } = computeInhibitionParams(inhibitionMode, alphaFactor);

  const toX = (s: number) => 48 + (s / maxS) * 335;
  const toY = (v: number) => 165 - (v / Math.max(10, vmax)) * 130;

  const buildCurve = (a: number, ap: number) => {
    const pts: string[] = [];
    for (let s = 0; s <= maxS; s += 0.5) {
      const { velocity } = computeEnzymeVelocity({ substrateS: s, vmax, km, alpha: a, alphaPrime: ap });
      pts.push(`${s === 0 ? 'M' : 'L'} ${toX(s).toFixed(1)} ${toY(velocity).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const uninhibitedPath = buildCurve(1, 1);
  const inhibitedPath = buildCurve(alpha, alphaPrime);
  const curr = computeEnzymeVelocity({ substrateS: currentS, vmax, km, alpha, alphaPrime });

  return (
    <svg viewBox="0 0 410 200" className="w-full h-auto block" role="img" aria-label="Michaelis-Menten velocity versus substrate concentration plot">
      <rect width="410" height="200" rx="12" fill="#050814" />
      <line x1="48" y1="22" x2="48" y2="165" stroke="#64748b" strokeWidth="1.5" />
      <line x1="48" y1="165" x2="390" y2="165" stroke="#64748b" strokeWidth="1.5" />
      {/* Vmax asymptote */}
      <line x1="48" y1={toY(vmax)} x2="388" y2={toY(vmax)} stroke="#475569" strokeDasharray="4 4" />
      <text x="54" y={toY(vmax) - 4} fill="#94a3b8" fontSize="9.5">Vmax = {vmax}</text>
      {/* Half-Vmax line */}
      <line x1="48" y1={toY(curr.apparentVmax / 2)} x2="388" y2={toY(curr.apparentVmax / 2)} stroke="#334155" strokeDasharray="2 3" />
      {/* Control curve */}
      <path d={uninhibitedPath} fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeOpacity={inhibitionMode === 'none' ? 1 : 0.45} />
      {/* Inhibited curve */}
      {inhibitionMode !== 'none' && (
        <path d={inhibitedPath} fill="none" stroke="#f59e0b" strokeWidth="3" />
      )}
      {/* Current operating point */}
      <circle cx={toX(Math.min(maxS, currentS))} cy={toY(curr.velocity)} r="5.5" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
      <text x="220" y="186" textAnchor="middle" fill="#cbd5e1" fontSize="10">Substrate Concentration [S] (mM) · Plot tracks exact Michaelis–Menten curve</text>
    </svg>
  );
};
