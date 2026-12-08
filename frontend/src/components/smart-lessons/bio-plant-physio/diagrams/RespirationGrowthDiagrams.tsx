import React from 'react';
import { computeGrowthState, GrowthModelType } from '../bioPlantPhysioEngine';

export const GrowthCurveGraphSvg: React.FC<{
  model: GrowthModelType;
  w0: number;
  rate: number;
  currentTime: number;
  carryingCapacityK: number;
}> = ({ model, w0, rate, currentTime, carryingCapacityK }) => {
  const maxT = model === 'discrete' ? 8 : 12;
  const maxSamples: number[] = [];
  for (let t = 0; t <= maxT; t += 0.5) {
    const res = computeGrowthState({ model, w0, rate, time: t, carryingCapacityK });
    if (res.valid) maxSamples.push(res.size);
  }
  const maxY = Math.max(20, ...maxSamples, model === 'logistic' ? carryingCapacityK * 1.1 : 20);

  const toX = (t: number) => 45 + (t / maxT) * 340;
  const toY = (w: number) => 165 - Math.min(138, (w / maxY) * 138);

  const pts: string[] = [];
  for (let t = 0; t <= maxT; t += 0.25) {
    const st = computeGrowthState({ model, w0, rate, time: t, carryingCapacityK });
    if (st.valid) {
      pts.push(`${t === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(st.size).toFixed(1)}`);
    }
  }

  const active = computeGrowthState({ model, w0, rate, time: Math.min(maxT, currentTime), carryingCapacityK });

  return (
    <svg viewBox="0 0 410 198" className="w-full h-auto block" role="img" aria-label={`${model} plant growth curve`}>
      <rect width="410" height="198" rx="12" fill="#050814" />
      <line x1="45" y1="20" x2="45" y2="165" stroke="#64748b" strokeWidth="1.5" />
      <line x1="45" y1="165" x2="390" y2="165" stroke="#64748b" strokeWidth="1.5" />

      {model === 'logistic' && (
        <>
          <line x1="45" y1={toY(carryingCapacityK)} x2="388" y2={toY(carryingCapacityK)} stroke="#f59e0b" strokeDasharray="4 4" />
          <text x="52" y={toY(carryingCapacityK) - 4} fill="#fbbf24" fontSize="9.5">
            Carrying Limit K = {carryingCapacityK}
          </text>
        </>
      )}

      <path d={pts.join(' ')} fill="none" stroke="#34d399" strokeWidth="3" />
      {active.valid && (
        <circle
          cx={toX(Math.min(maxT, currentTime))}
          cy={toY(active.size)}
          r="5.5"
          fill="#fbbf24"
          stroke="#ffffff"
          strokeWidth="1.5"
        />
      )}
      <text x="218" y="185" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
        Time (t) / Cycles (k) · Theoretical mathematical teaching curve
      </text>
    </svg>
  );
};

export const RespiratoryEtsSvg: React.FC<{
  pathway: 'nadh' | 'succinate';
  oxygenPresent: boolean;
}> = ({ pathway, oxygenPresent }) => (
  <svg viewBox="0 0 450 205" className="w-full h-auto block" role="img" aria-label="Mitochondrial inner membrane electron transport chain and F0F1 ATP synthase">
    <rect width="450" height="205" rx="12" fill="#050814" />
    <text x="16" y="20" fill="#fda4af" fontSize="9.5" fontWeight="bold">INTERMEMBRANE SPACE (High H⁺ gradient pumped out by Complexes I, III, IV)</text>
    <rect x="14" y="65" width="422" height="44" rx="10" fill="#7c2d12" fillOpacity="0.35" stroke="#f97316" strokeWidth="2" />
    <text x="16" y="190" fill="#86efac" fontSize="9.5" fontWeight="bold">MITOCHONDRIAL MATRIX (ATP made here via matrix-facing F₁ + Terminal O₂ reduction!)</text>

    {/* Complexes */}
    <rect x="34" y="55" width="42" height="62" rx="6" fill={pathway === 'nadh' ? '#0ea5e9' : '#334155'} stroke="#e2e8f0" />
    <text x="55" y="90" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">I</text>

    <rect x="92" y="68" width="40" height="44" rx="6" fill={pathway === 'succinate' ? '#f59e0b' : '#334155'} stroke="#e2e8f0" />
    <text x="112" y="92" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">II</text>
    <text x="112" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="8">No H⁺ pump</text>

    <circle cx="155" cy="86" r="10" fill="#eab308" />
    <text x="155" y="89" textAnchor="middle" fill="#000" fontSize="8.5" fontWeight="bold">UQ</text>

    <rect x="182" y="55" width="42" height="62" rx="6" fill="#0ea5e9" stroke="#e2e8f0" />
    <text x="203" y="90" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">III</text>

    <circle cx="246" cy="56" r="10" fill="#ec4899" />
    <text x="246" y="59" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">Cyt c</text>

    <rect x="272" y="55" width="44" height="62" rx="6" fill={oxygenPresent ? '#0ea5e9' : '#be123c'} stroke="#e2e8f0" />
    <text x="294" y="90" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">IV</text>

    {/* Oxygen terminal acceptor */}
    <text x="294" y="140" textAnchor="middle" fill={oxygenPresent ? '#34d399' : '#fb7185'} fontSize="9.5" fontWeight="bold">
      {oxygenPresent ? 'O₂ + 4e⁻ + 4H⁺ → 2H₂O' : 'NO O₂: ETS Halts!'}
    </text>

    {/* F0F1 ATP Synthase */}
    <rect x="372" y="62" width="22" height="46" rx="4" fill="#10b981" stroke="#d1fae5" />
    <circle cx="383" cy="126" r="16" fill="#059669" stroke="#d1fae5" strokeWidth="2" />
    <text x="383" y="129" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">F₁</text>
    <text x="383" y="90" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="bold">F₀</text>
    {oxygenPresent && <text x="383" y="160" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="bold">ADP+Pᵢ → ATP</text>}
  </svg>
);

export const HormoneResponseSvg: React.FC<{
  mode: 'auxin_phototropism' | 'apical_dominance' | 'gibberellin_barley' | 'auxin_cytokinin' | 'ethylene_ripening' | 'aba_stomata';
  subOption: string;
}> = ({ mode, subOption }) => (
  <svg viewBox="0 0 360 185" className="w-full h-auto block" role="img" aria-label={`Hormone simulation mode ${mode}`}>
    <rect width="360" height="185" rx="12" fill="#050814" />
    {mode === 'auxin_phototropism' && (
      <>
        <circle cx="46" cy="36" r="16" fill="#fde047" opacity="0.9" />
        <text x="46" y="68" textAnchor="middle" fill="#fde047" fontSize="9">Light</text>
        {subOption === 'intact' ? (
          <>
            <path d="M180 160 Q176 95 128 52" fill="none" stroke="#4ade80" strokeWidth="14" strokeLinecap="round" />
            <text x="200" y="105" fill="#93c5fd" fontSize="9.5">IAA shifts to shaded right flank → bends toward light</text>
          </>
        ) : (
          <>
            <line x1="180" y1="160" x2="180" y2="90" stroke="#4ade80" strokeWidth="14" />
            <text x="180" y="72" textAnchor="middle" fill="#fda4af" fontSize="9.5">
              {subOption === 'decapitated' ? 'Tip removed → No phototropic bending!' : 'Opaque cap on tip → No light perception / upright!'}
            </text>
          </>
        )}
      </>
    )}

    {mode === 'apical_dominance' && (
      <>
        <line x1="180" y1="165" x2="180" y2={subOption === 'intact' ? 35 : 70} stroke="#22c55e" strokeWidth="10" />
        {subOption === 'intact' ? (
          <>
            <circle cx="180" cy="32" r="10" fill="#fbbf24" />
            <line x1="180" y1="100" x2="164" y2="92" stroke="#64748b" strokeWidth="4" />
            <line x1="180" y1="120" x2="196" y2="112" stroke="#64748b" strokeWidth="4" />
            <text x="180" y="176" textAnchor="middle" fill="#fde047" fontSize="9.5">Intact Apex: Lateral buds remain dormant</text>
          </>
        ) : (
          <>
            <path d="M180 100 L120 75" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
            <path d="M180 118 L240 90" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
            <text x="180" y="176" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">Decapitated Apex: Lateral axillary buds sprout → Bushy canopy!</text>
          </>
        )}
      </>
    )}

    {mode === 'gibberellin_barley' && (
      <>
        <ellipse cx="180" cy="90" rx="115" ry="52" fill="#78350f" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="3" />
        <ellipse cx="180" cy="90" rx="102" ry="40" fill="none" stroke="#fde047" strokeWidth="2" strokeDasharray="4 2" />
        <text x="180" y="64" textAnchor="middle" fill="#fde047" fontSize="9.5">Aleurone Layer (GA triggers α-Amylase)</text>
        <text x="180" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="bold">
          {subOption === 'ga_active' ? 'Endosperm Starch → Maltose/Glucose → Seedling Growth!' : 'No Embryo / No GA → Starch stays unmobilized'}
        </text>
      </>
    )}

    {mode === 'auxin_cytokinin' && (
      <>
        <ellipse cx="180" cy="100" rx="58" ry="30" fill="#16a34a" fillOpacity="0.45" stroke="#4ade80" strokeWidth="2" />
        {subOption === 'high_auxin' && <path d="M160 130 L145 162 M180 130 L180 166 M200 130 L215 162" stroke="#d97706" strokeWidth="3" />}
        {subOption === 'high_cytokinin' && <path d="M165 70 L150 38 M180 70 L180 34 M195 70 L210 38" stroke="#4ade80" strokeWidth="4" />}
        <text x="180" y="178" textAnchor="middle" fill="#fde047" fontSize="9.5">
          {subOption === 'high_auxin'
            ? 'Higher Auxin relative to Cytokinin → Favours Rooting'
            : subOption === 'high_cytokinin'
            ? 'Higher Cytokinin relative to Auxin → Favours Shoot Buds'
            : 'Balanced Intermediate Auxin + Cytokinin → Undifferentiated Callus'}
        </text>
      </>
    )}

    {mode === 'ethylene_ripening' && (
      <>
        <circle
          cx="180"
          cy="86"
          r="46"
          fill={subOption === 'ripe' ? '#ef4444' : subOption === 'turning' ? '#f59e0b' : '#22c55e'}
          fillOpacity="0.7"
          stroke="#ffffff"
          strokeWidth="2"
        />
        <text x="180" y="160" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
          {subOption === 'ripe'
            ? 'Climacteric Peak: C₂H₄ surge → pectinase softening, aroma & pigmentation'
            : 'Unripe Stage: Firm protopectin walls & basal chlorophyll'}
        </text>
      </>
    )}

    {mode === 'aba_stomata' && (
      <>
        <ellipse cx="152" cy="90" rx="34" ry="48" fill="#16a34a" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2.5" />
        <ellipse cx="208" cy="90" rx="34" ry="48" fill="#16a34a" fillOpacity="0.6" stroke="#4ade80" strokeWidth="2.5" />
        <ellipse
          cx="180"
          cy="90"
          rx={subOption === 'open' ? 16 : 2}
          ry={subOption === 'open' ? 30 : 28}
          fill="#050814"
          stroke="#fde047"
          strokeWidth="1.5"
        />
        <text x="180" y="168" textAnchor="middle" fill={subOption === 'open' ? '#6ee7b7' : '#fda4af'} fontSize="9.5">
          {subOption === 'open'
            ? 'Well-watered: Turgid guard cells → Stomatal pore OPEN'
            : 'Drought / High ABA: Guard cells lose K⁺ & turgor → Pore CLOSED (saves H₂O)'}
        </text>
      </>
    )}
  </svg>
);
