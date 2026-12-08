import React from 'react';

export const PigmentSpectraSvg: React.FC<{
  selectedNm: number;
  visiblePigments: { chla: boolean; chlb: boolean; carotenoid: boolean; action: boolean };
}> = ({ selectedNm, visiblePigments }) => {
  const toX = (nm: number) => 45 + ((nm - 400) / 300) * 340;
  const toY = (val: number) => 165 - val * 130;

  // Qualitative normalized educational spectra matching canonical Chl a, Chl b, carotenoids, and Engelmann action curve
  const chlaPts = 'M45 90 L70 32 L92 152 L160 158 L250 152 L310 55 L342 36 L385 160';
  const chlbPts = 'M45 125 L80 65 L118 28 L165 155 L265 150 L300 45 L335 145 L385 162';
  const carPts = 'M45 95 L88 68 L135 55 L178 158 L385 163';
  const actPts = 'M45 78 L75 34 L120 42 L185 138 L245 132 L305 46 L342 38 L385 160';

  const markerX = toX(Math.min(700, Math.max(400, selectedNm)));

  return (
    <svg viewBox="0 0 420 205" className="w-full h-auto block" role="img" aria-label="Normalized photosynthetic absorption and action spectra from 400 to 700 nm">
      <defs>
        <linearGradient id="visRainbow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="22%" stopColor="#3b82f6" />
          <stop offset="46%" stopColor="#22c55e" />
          <stop offset="68%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <rect width="420" height="205" rx="12" fill="#050814" />
      <rect x="45" y="167" width="340" height="8" rx="3" fill="url(#visRainbow)" opacity="0.85" />
      <line x1="45" y1="20" x2="45" y2="165" stroke="#64748b" strokeWidth="1.5" />
      <line x1="45" y1="165" x2="392" y2="165" stroke="#64748b" strokeWidth="1.5" />

      {visiblePigments.action && (
        <path d={actPts} fill="none" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="5 3" />
      )}
      {visiblePigments.chla && (
        <path d={chlaPts} fill="none" stroke="#34d399" strokeWidth="3" />
      )}
      {visiblePigments.chlb && (
        <path d={chlbPts} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
      )}
      {visiblePigments.carotenoid && (
        <path d={carPts} fill="none" stroke="#fbbf24" strokeWidth="2.5" />
      )}

      <line x1={markerX} y1="22" x2={markerX} y2="165" stroke="#fb7185" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx={markerX} cy={toY(0.85)} r="3.5" fill="#fb7185" />
      <text x="45" y="191" fill="#94a3b8" fontSize="9.5">400 nm (Violet)</text>
      <text x="200" y="191" textAnchor="middle" fill="#4ade80" fontSize="9.5">~550 nm (Green partially absorbed/reflected)</text>
      <text x="385" y="191" textAnchor="end" fill="#f87171" fontSize="9.5">700 nm (Red)</text>
    </svg>
  );
};

export const ZSchemeSvg: React.FC<{
  mode: 'linear' | 'cyclic';
  stepIdx: number; // 0..6 for linear, 0..4 for cyclic
}> = ({ mode, stepIdx }) => {
  const linearCoords = [
    { x: 60, y: 155, label: 'H₂O → PSII' },
    { x: 105, y: 55, label: 'P680* (Excited)' },
    { x: 150, y: 95, label: 'PQ' },
    { x: 195, y: 112, label: 'Cyt b₆f (H⁺ pump)' },
    { x: 240, y: 128, label: 'PC → PSI (P700)' },
    { x: 288, y: 36, label: 'P700* → Fd' },
    { x: 358, y: 65, label: 'FNR → NADPH' },
  ];

  const cyclicCoords = [
    { x: 240, y: 128, label: 'PSI (P700)' },
    { x: 288, y: 36, label: 'P700* (Excited)' },
    { x: 325, y: 60, label: 'Ferredoxin' },
    { x: 195, y: 112, label: 'PQ / Cyt b₆f (H⁺)' },
    { x: 240, y: 128, label: 'PC → Returns to PSI' },
  ];

  const activeList = mode === 'linear' ? linearCoords : cyclicCoords;
  const curr = activeList[Math.min(stepIdx, activeList.length - 1)];

  return (
    <svg viewBox="0 0 420 195" className="w-full h-auto block" role="img" aria-label="Photosynthetic Z-scheme free-energy diagram">
      <rect width="420" height="195" rx="12" fill="#050814" />
      <line x1="36" y1="20" x2="36" y2="170" stroke="#64748b" strokeWidth="1.5" />
      <text x="16" y="95" transform="rotate(-90 16,95)" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
        Electron Free Energy (Higher →)
      </text>

      {mode === 'linear' ? (
        <>
          {/* Photoexcitation P680 -> P680* */}
          <line x1="65" y1="152" x2="105" y2="55" stroke="#fbbf24" strokeWidth="3" />
          {/* Transport chain PQ -> Cyt b6f -> PC */}
          <path d="M105 55 L150 95 L195 112 L240 128" fill="none" stroke="#38bdf8" strokeWidth="3" />
          {/* Photoexcitation P700 -> P700* */}
          <line x1="240" y1="128" x2="288" y2="36" stroke="#fbbf24" strokeWidth="3" />
          {/* Fd -> FNR -> NADPH */}
          <path d="M288 36 L358 65" fill="none" stroke="#34d399" strokeWidth="3" />
          <text x="58" y="172" fill="#94a3b8" fontSize="9.5">2H₂O → O₂ + 4H⁺</text>
          <text x="355" y="84" textAnchor="middle" fill="#6ee7b7" fontSize="9.5">NADP⁺ → NADPH</text>
        </>
      ) : (
        <>
          <line x1="240" y1="128" x2="288" y2="36" stroke="#fbbf24" strokeWidth="3" />
          <path d="M288 36 C345 48, 330 105, 195 112 L240 128" fill="none" stroke="#a855f7" strokeWidth="3" strokeDasharray="5 3" />
          <text x="200" y="172" fill="#d8b4fe" fontSize="9.5">
            Cyclic around PSI → ATP via Cyt b₆f H⁺ gradient · NO net NADPH or O₂!
          </text>
        </>
      )}

      {/* Nodes */}
      {activeList.map((pt, idx) => (
        <circle
          key={`${pt.label}-${idx}`}
          cx={pt.x}
          cy={pt.y}
          r={idx === stepIdx ? 7 : 4.5}
          fill={idx === stepIdx ? '#fde047' : '#38bdf8'}
          stroke="#050814"
          strokeWidth="1.5"
        />
      ))}

      <rect x="48" y="10" width="210" height="22" rx="6" fill="#0f172a" stroke="#334155" />
      <text x="153" y="25" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="bold">
        Active Carrier: {curr.label}
      </text>
    </svg>
  );
};

export const ThylakoidChemiosmosisSvg: React.FC<{
  electronTransportOn: boolean;
  atpSynthaseActive: boolean;
}> = ({ electronTransportOn, atpSynthaseActive }) => (
  <svg viewBox="0 0 430 195" className="w-full h-auto block" role="img" aria-label="Thylakoid chemiosmosis showing lumen H+ accumulation and stromal ATP synthesis">
    <rect width="430" height="195" rx="12" fill="#050814" />
    {/* Stroma top, Thylakoid membrane middle, Lumen bottom */}
    <text x="20" y="22" fill="#93c5fd" fontSize="10" fontWeight="bold">STROMA (Low H⁺, pH ~8 · ATP &amp; NADPH made here!)</text>
    <rect x="15" y="72" width="400" height="32" rx="8" fill="#166534" fillOpacity="0.45" stroke="#22c55e" strokeWidth="2" />
    <text x="150" y="92" fill="#86efac" fontSize="9.5" fontWeight="bold">Thylakoid Membrane (PSII → PQ/Cyt b₆f → PSI)</text>
    <rect x="15" y="104" width="400" height="75" rx="10" fill="#1e1b4b" fillOpacity="0.45" stroke="#4f46e5" strokeWidth="1" />
    <text x="20" y="170" fill="#fda4af" fontSize="10" fontWeight="bold">THYLAKOID LUMEN (High H⁺ accumulation, acidic pH ~5)</text>

    {/* Proton influx */}
    {electronTransportOn && (
      <>
        <text x="72" y="140" fill="#fde047" fontSize="9.5">2H₂O → O₂ + 4H⁺</text>
        <path d="M195 55 L195 130" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="4 2" />
        <text x="202" y="128" fill="#fbbf24" fontSize="9.5">H⁺ pumped via PQ</text>
      </>
    )}

    {/* CF0-CF1 ATP Synthase */}
    <rect x="330" y="70" width="22" height="38" rx="4" fill="#0284c7" stroke="#38bdf8" />
    <circle cx="341" cy="50" r="18" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="2" />
    <text x="341" y="53" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">CF₁</text>
    <text x="341" y="92" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="bold">CF₀</text>

    {atpSynthaseActive && electronTransportOn && (
      <>
        <path d="M341 135 L341 68" stroke="#34d399" strokeWidth="3" />
        <text x="265" y="42" fill="#34d399" fontSize="10" fontWeight="bold">ADP + Pᵢ → ATP</text>
      </>
    )}
  </svg>
);

export const KranzAnatomySvg: React.FC<{
  pathway: 'c3' | 'c4';
}> = ({ pathway }) => (
  <svg viewBox="0 0 380 185" className="w-full h-auto block" role="img" aria-label={`${pathway.toUpperCase()} leaf anatomy`}>
    <rect width="380" height="185" rx="12" fill="#050814" />
    {pathway === 'c3' ? (
      <>
        <rect x="30" y="25" width="320" height="135" rx="14" fill="#064e3b" fillOpacity="0.3" stroke="#22c55e" strokeWidth="2" />
        <circle cx="190" cy="95" r="24" fill="#475569" stroke="#cbd5e1" strokeWidth="2" />
        <text x="190" y="98" textAnchor="middle" fill="#f8fafc" fontSize="9">Vascular Bundle</text>
        <text x="190" y="48" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="bold">Mesophyll Cells (RuBisCO fixes CO₂ → 3-PGA)</text>
        <text x="190" y="148" textAnchor="middle" fill="#fda4af" fontSize="9.5">No prominent chlorophyllous Kranz wreath; photorespiration can occur</text>
      </>
    ) : (
      <>
        <rect x="25" y="20" width="330" height="145" rx="14" fill="#064e3b" fillOpacity="0.28" stroke="#22c55e" strokeWidth="2" />
        {/* Wreath of large bundle sheath cells around vascular bundle */}
        <circle cx="190" cy="95" r="56" fill="#0f766e" fillOpacity="0.45" stroke="#2dd4bf" strokeWidth="3" />
        <circle cx="190" cy="95" r="22" fill="#334155" stroke="#cbd5e1" strokeWidth="2" />
        <text x="190" y="98" textAnchor="middle" fill="#f8fafc" fontSize="8.5">Vascular</text>
        <text x="190" y="55" textAnchor="middle" fill="#5eead4" fontSize="9.5" fontWeight="bold">Bundle Sheath Wreath (RuBisCO + Calvin)</text>
        <text x="190" y="16" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">Mesophyll (PEPC: PEP + HCO₃⁻ → OAA → Malate)</text>
        <text x="190" y="176" textAnchor="middle" fill="#86efac" fontSize="9.5">Malate pumps CO₂ into Bundle Sheath → Suppresses Photorespiration!</text>
      </>
    )}
  </svg>
);
