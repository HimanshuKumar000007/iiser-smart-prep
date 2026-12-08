import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';
import { evaluateRadialRnl } from '../../../orbitalMathEngine';

function useDiagramTheme() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    panelCls: isLight
      ? 'w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/90 p-2 sm:p-3 text-slate-900'
      : 'w-full min-w-0 rounded-xl border border-white/10 bg-[#050814] p-2 sm:p-3 text-slate-100',
    svgBg: isLight ? '#f8fafc' : '#050814',
    cardFill: isLight ? '#ffffff' : '#0b1024',
    strokeMuted: isLight ? '#94a3b8' : '#475569',
    textPrimary: isLight ? '#0f172a' : '#f1f5f9',
    textSecondary: isLight ? '#475569' : '#94a3b8',
    gridLine: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
  };
}

// 1. Cathode-Ray Discharge Tube (Module 1.1)
export const CathodeRayTubeSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className={t.panelCls}>
      <svg
        viewBox="0 0 420 205"
        className="w-full h-auto block"
        role="img"
        aria-label="Cathode-ray discharge tube showing cathode, perforated anode, high-voltage supply, low-pressure gas, electron beam, and fluorescent screen"
      >
        {/* HV Battery Circuit */}
        <path d="M 65 136 L 65 178 L 160 178 M 196 178 L 235 178 L 235 132" fill="none" stroke="#f59e0b" strokeWidth="2" />
        {/* Battery Symbol */}
        <line x1="160" y1="170" x2="160" y2="186" stroke="#f59e0b" strokeWidth="2" />
        <line x1="168" y1="164" x2="168" y2="192" stroke="#f59e0b" strokeWidth="3.5" />
        <line x1="178" y1="170" x2="178" y2="186" stroke="#f59e0b" strokeWidth="2" />
        <line x1="186" y1="164" x2="186" y2="192" stroke="#f59e0b" strokeWidth="3.5" />
        <text x="176" y="159" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#f59e0b">
          HV Supply (~10 kV)
        </text>
        <text x="148" y="182" fontSize="12" fontWeight="bold" fill="#22d3ee">−</text>
        <text x="200" y="182" fontSize="12" fontWeight="bold" fill="#f43f5e">+</text>

        {/* Glass Discharge Envelope */}
        <rect x="28" y="34" width="364" height="102" rx="34" fill={t.cardFill} stroke={t.strokeMuted} strokeWidth="2.5" />
        <text x="210" y="24" textAnchor="middle" fontSize="10.5" fill={t.textSecondary} fontFamily="monospace">
          Glass Discharge Tube · Low-Pressure Gas (~0.01 mm Hg)
        </text>

        {/* Vacuum Port */}
        <path d="M 122 136 L 122 156 M 138 136 L 138 156" stroke={t.strokeMuted} strokeWidth="2" />
        <text x="130" y="167" textAnchor="middle" fontSize="9.5" fill={t.textSecondary}>
          To Vacuum Pump
        </text>

        {/* Cathode (-) */}
        <rect x="60" y="56" width="10" height="58" rx="3" fill="#06b6d4" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="65" y="48" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#22d3ee">
          Cathode (−)
        </text>

        {/* Perforated Anode (+) */}
        <rect x="230" y="54" width="10" height="23" rx="2" fill="#fb7185" />
        <rect x="230" y="93" width="10" height="23" rx="2" fill="#fb7185" />
        <text x="235" y="48" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#fb7185">
          Perforated Anode (+)
        </text>

        {/* Electron Beam (-) -> ZnS Screen */}
        <line x1="72" y1="85" x2="378" y2="85" stroke="#22d3ee" strokeWidth="3.5" strokeDasharray="8 4" />
        <polygon points="335,79 348,85 335,91" fill="#22d3ee" />
        <text x="150" y="75" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#22d3ee">
          e⁻ beam (cathode → anode)
        </text>

        {/* Conventional Current Reference */}
        <line x1="210" y1="108" x2="120" y2="108" stroke="#f43f5e" strokeWidth="1.5" />
        <polygon points="120,104 110,108 120,112" fill="#f43f5e" />
        <text x="165" y="122" textAnchor="middle" fontSize="9.5" fill="#fb7185">
          Conventional Current (+ → −)
        </text>

        {/* Fluorescent ZnS Screen */}
        <path d="M 380 48 Q 391 85 380 122" fill="none" stroke="#10b981" strokeWidth="5" />
        <circle cx="383" cy="85" r="7" fill="#34d399" opacity="0.85" />
        <text x="355" y="46" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#10b981">
          ZnS Screen
        </text>
        <text x="342" y="125" textAnchor="middle" fontSize="9.5" fill="#10b981">
          Green glow
        </text>
      </svg>
    </div>
  );
};

// 2. Thomson Crossed Fields e/m (Module 1.2)
export const ThomsonCrossedFieldsSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className={t.panelCls}>
      <svg
        viewBox="0 0 420 205"
        className="w-full h-auto block"
        role="img"
        aria-label="J. J. Thomson velocity selector with perpendicular electric and magnetic fields acting on cathode rays"
      >
        <rect x="8" y="8" width="404" height="189" rx="12" fill={t.svgBg} stroke={t.gridLine} />
        {/* E-field Parallel Plates */}
        <rect x="125" y="34" width="140" height="10" rx="3" fill="#06b6d4" opacity="0.85" />
        <text x="195" y="27" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#22d3ee">
          Top Plate (−) · Electric Field E (+y ↑)
        </text>
        <rect x="125" y="156" width="140" height="10" rx="3" fill="#f43f5e" opacity="0.85" />
        <text x="195" y="182" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#fb7185">
          Bottom Plate (+) · F_E = −eE (downward)
        </text>

        {/* Magnetic Field Out of Page Circles */}
        {[145, 195, 245].map((cx) =>
          [66, 132].map((cy) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="7" fill="none" stroke="#f59e0b" strokeWidth="1.2" opacity="0.7" />
              <circle cx={cx} cy={cy} r="2" fill="#f59e0b" />
            </g>
          ))
        )}
        <text x="195" y="58" textAnchor="middle" fontSize="9.5" fill="#f59e0b" fontFamily="monospace">
          ⊙ Magnetic Field B (out of page, +z) → F_B upward
        </text>

        {/* Incident Slit & Undeflected Path */}
        <rect x="34" y="92" width="12" height="16" fill={t.strokeMuted} />
        <line x1="20" y1="100" x2="310" y2="100" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="6 3" />
        <polygon points="90,95 102,100 90,105" fill="#22d3ee" />
        <text x="68" y="88" fontSize="10" fontWeight="bold" fill={t.textPrimary}>
          e⁻ (v_x)
        </text>

        {/* Force Vectors at Center */}
        <line x1="195" y1="100" x2="195" y2="75" stroke="#f59e0b" strokeWidth="2.2" />
        <polygon points="191,77 195,69 199,77" fill="#f59e0b" />
        <text x="203" y="82" fontSize="9.5" fontWeight="bold" fill="#f59e0b">F_B = evB</text>

        <line x1="195" y1="100" x2="195" y2="126" stroke="#fb7185" strokeWidth="2.2" />
        <polygon points="191,124 195,132 199,124" fill="#fb7185" />
        <text x="203" y="124" fontSize="9.5" fontWeight="bold" fill="#fb7185">F_E = eE</text>

        {/* Pure E or Pure B Deflection Arcs */}
        <path d="M 265 100 Q 320 100 366 64" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
        <path d="M 265 100 Q 320 100 366 136" fill="none" stroke="#fb7185" strokeWidth="1.8" strokeDasharray="4 3" />

        {/* Screen */}
        <line x1="370" y1="42" x2="370" y2="158" stroke="#10b981" strokeWidth="4" />
        <circle cx="370" cy="100" r="4.5" fill="#10b981" />
        <text x="364" y="34" textAnchor="end" fontSize="9.5" fill="#10b981" fontWeight="bold">B only</text>
        <text x="364" y="103" textAnchor="end" fontSize="9.5" fill="#10b981" fontWeight="bold">eE = evB</text>
        <text x="364" y="168" textAnchor="end" fontSize="9.5" fill="#fb7185" fontWeight="bold">E only</text>
      </svg>
    </div>
  );
};

// 3. Canal Rays & Chadwick Neutron Setup (Module 1.4)
export const CanalRayAndNeutronSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-amber-400 mb-1.5">
          A. Goldstein Canal Rays (Gas-Dependent Cations)
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-auto block" role="img" aria-label="Canal rays moving opposite to cathode rays through a perforated cathode">
          <rect x="12" y="22" width="296" height="74" rx="22" fill={t.cardFill} stroke={t.strokeMuted} strokeWidth="2" />
          {/* Perforated Cathode */}
          <rect x="112" y="30" width="8" height="20" fill="#22d3ee" />
          <rect x="112" y="68" width="8" height="20" fill="#22d3ee" />
          <text x="116" y="16" textAnchor="middle" fontSize="9.5" fill="#22d3ee" fontWeight="bold">Perforated Cathode (−)</text>
          {/* Anode */}
          <rect x="260" y="36" width="8" height="46" fill="#fb7185" />
          <text x="264" y="16" textAnchor="middle" fontSize="9.5" fill="#fb7185" fontWeight="bold">Anode (+)</text>
          {/* Cations moving left */}
          <line x1="242" y1="59" x2="36" y2="59" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="6 3" />
          <polygon points="44,54 32,59 44,64" fill="#f59e0b" />
          <text x="190" y="51" textAnchor="middle" fontSize="9.5" fill="#f59e0b" fontWeight="bold">M⁺ ions (not always H⁺)</text>
          {/* Electrons moving right */}
          <line x1="125" y1="74" x2="250" y2="74" stroke="#22d3ee" strokeWidth="1.5" />
          <polygon points="244,70 254,74 244,78" fill="#22d3ee" />
          <text x="188" y="88" textAnchor="middle" fontSize="9" fill="#22d3ee">e⁻ → anode</text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-emerald-400 mb-1.5">
          B. Chadwick Neutron Discovery (1932)
        </div>
        <svg viewBox="0 0 320 120" className="w-full h-auto block" role="img" aria-label="Alpha particles hitting beryllium target producing neutral neutrons knocking protons out of paraffin wax">
          <rect x="8" y="14" width="304" height="92" rx="12" fill={t.svgBg} stroke={t.gridLine} />
          <rect x="20" y="42" width="44" height="36" rx="6" fill="#f59e0b" opacity="0.25" stroke="#f59e0b" />
          <text x="42" y="64" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#f59e0b">α (Po)</text>
          <line x1="66" y1="60" x2="106" y2="60" stroke="#f59e0b" strokeWidth="2.5" />
          <polygon points="102,55 112,60 102,65" fill="#f59e0b" />
          <rect x="114" y="34" width="14" height="52" rx="3" fill="#22d3ee" opacity="0.85" />
          <text x="121" y="27" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#22d3ee">⁹Be</text>
          <line x1="130" y1="60" x2="196" y2="60" stroke="#94a3b8" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="163" y="51" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={t.textPrimary}>n⁰ (q = 0)</text>
          <rect x="198" y="32" width="24" height="56" rx="4" fill="#a855f7" opacity="0.3" stroke="#c084fc" />
          <text x="210" y="26" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#c084fc">Paraffin</text>
          <line x1="224" y1="60" x2="268" y2="60" stroke="#10b981" strokeWidth="2.5" />
          <polygon points="264,55 274,60 264,65" fill="#10b981" />
          <text x="246" y="51" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#10b981">p⁺</text>
          <rect x="276" y="36" width="24" height="48" rx="4" fill="#10b981" opacity="0.25" stroke="#10b981" />
          <text x="288" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#10b981">Det.</text>
        </svg>
      </div>
    </div>
  );
};

// 4. Thomson vs Rutherford + Classical Stability Contrast (Modules 2.1, 2.2, 2.5)
export const RutherfordVsThomsonSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-amber-400 mb-1">
          1. Thomson Model (Historical)
        </div>
        <svg viewBox="0 0 220 155" className="w-full h-auto block" role="img" aria-label="Thomson plum pudding historical model with diffuse positive sphere and embedded electrons">
          <circle cx="110" cy="76" r="52" fill="#f43f5e" opacity="0.18" stroke="#fb7185" strokeWidth="2" />
          {[
            [90, 52], [132, 54], [78, 86], [116, 78], [138, 96], [96, 108],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="6" fill="#22d3ee" />
              <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="bold" fill="#081020">−</text>
            </g>
          ))}
          <text x="110" y="144" textAnchor="middle" fontSize="9.5" fill={t.textSecondary}>
            Predicts only tiny α deflections
          </text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-cyan-400 mb-1">
          2. Rutherford Gold-Foil Scattering
        </div>
        <svg viewBox="0 0 240 155" className="w-full h-auto block" role="img" aria-label="Rutherford scattering trajectories past tiny dense positive nucleus">
          <rect x="8" y="8" width="224" height="139" rx="10" fill={t.svgBg} stroke={t.gridLine} />
          <circle cx="135" cy="78" r="6" fill="#f59e0b" />
          <text x="135" y="66" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#f59e0b">+Ze</text>
          {/* Undeflected far particles */}
          <line x1="20" y1="30" x2="220" y2="30" stroke="#22d3ee" strokeWidth="1.6" />
          <line x1="20" y1="126" x2="220" y2="126" stroke="#22d3ee" strokeWidth="1.6" />
          {/* Moderate deflection */}
          <path d="M 20 55 L 118 55 Q 140 55 210 22" fill="none" stroke="#10b981" strokeWidth="1.8" />
          <path d="M 20 101 L 118 101 Q 140 101 210 134" fill="none" stroke="#10b981" strokeWidth="1.8" />
          {/* Near-head-on Backscatter */}
          <path d="M 20 77 L 112 77 Q 124 78 112 81 L 24 85" fill="none" stroke="#fb7185" strokeWidth="2.2" />
          <text x="120" y="141" textAnchor="middle" fontSize="9" fill={t.textSecondary}>
            Mostly straight; rare ~180° rebound
          </text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-rose-400 mb-1">
          3. Classical Instability (Failed Prediction)
        </div>
        <svg viewBox="0 0 220 155" className="w-full h-auto block" role="img" aria-label="Classical electrodynamics spiral collapse prediction contrasted with stable real atoms">
          <circle cx="110" cy="72" r="5.5" fill="#f59e0b" />
          <path
            d="M 164 72 A 54 54 0 1 1 110 22 A 42 42 0 1 1 74 72 A 30 30 0 1 1 110 100 A 18 18 0 1 1 118 72"
            fill="none"
            stroke="#fb7185"
            strokeWidth="2"
            strokeDasharray="4 2"
          />
          <circle cx="164" cy="72" r="4" fill="#22d3ee" />
          <text x="110" y="140" textAnchor="middle" fontSize="9" fill="#fb7185" fontWeight="bold">
            Accelerated e⁻ would spiral in (~10⁻⁸ s)
          </text>
        </svg>
      </div>
    </div>
  );
};

// 5. Nuclear vs Atomic Dimension Scale & Closest Approach (Modules 2.3 & 2.6)
export const AtomicNuclearScaleSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className={t.panelCls}>
      <svg viewBox="0 0 420 165" className="w-full h-auto block" role="img" aria-label="Scale comparison of atom 10^-10 m versus nucleus 10^-15 m and head-on distance of closest approach r_min">
        <rect x="6" y="6" width="408" height="153" rx="12" fill={t.svgBg} stroke={t.gridLine} />
        <text x="210" y="24" textAnchor="middle" fontSize="11" fontWeight="bold" fill={t.textPrimary}>
          Atomic Scale (~10⁻¹⁰ m) vs. Nucleus (~10⁻¹⁵ m) &amp; Closest Approach
        </text>
        {/* Log scale bar */}
        <circle cx="72" cy="88" r="46" fill="#22d3ee" opacity="0.12" stroke="#22d3ee" strokeDasharray="5 3" strokeWidth="1.8" />
        <circle cx="72" cy="88" r="3" fill="#f59e0b" />
        <text x="72" y="146" textAnchor="middle" fontSize="9.5" fill="#22d3ee">Atom R ~ 10⁻¹⁰ m</text>
        <text x="130" y="75" fontSize="9.5" fill="#f59e0b" fontWeight="bold">Nucleus ~ 10⁻¹⁵ m</text>
        <text x="130" y="90" fontSize="9" fill={t.textSecondary}>(10⁵× smaller radius!)</text>

        {/* Closest approach head-on */}
        <circle cx="372" cy="88" r="9" fill="#f59e0b" />
        <text x="372" y="91.5" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#000">+Ze</text>
        <line x1="215" y1="88" x2="318" y2="88" stroke="#10b981" strokeWidth="2.5" />
        <circle cx="322" cy="88" r="5" fill="#10b981" />
        <text x="255" y="77" textAnchor="middle" fontSize="9.5" fill="#10b981" fontWeight="bold">α (+2e, K → 0)</text>
        <line x1="322" y1="108" x2="372" y2="108" stroke="#fb7185" strokeWidth="1.5" />
        <text x="347" y="122" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fb7185">r_min</text>
        <text x="315" y="145" textAnchor="middle" fontSize="9.5" fill={t.textPrimary} fontFamily="monospace">
          K = (1/4πε₀)(2Ze² / r_min)
        </text>
      </svg>
    </div>
  );
};

// 6. Orthogonal EM Wave & Logarithmic EM Spectrum (Modules 3.1 & 3.2)
export const EmWaveAndSpectrumSVG: React.FC = () => {
  const t = useDiagramTheme();
  const ePts: string[] = [];
  const bPts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 35 + i * 5.8;
    const phase = (i / 60) * 4 * Math.PI;
    const yE = 60 - Math.sin(phase) * 28;
    const yB = 60 + Math.sin(phase) * 16;
    ePts.push(`${x.toFixed(1)},${yE.toFixed(1)}`);
    bPts.push(`${x.toFixed(1)},${yB.toFixed(1)}`);
  }
  return (
    <div className={t.panelCls}>
      <svg viewBox="0 0 420 198" className="w-full h-auto block" role="img" aria-label="Transverse electric and magnetic fields perpendicular to propagation direction and logarithmic electromagnetic spectrum">
        <rect x="6" y="6" width="408" height="186" rx="12" fill={t.svgBg} stroke={t.gridLine} />
        <line x1="25" y1="60" x2="395" y2="60" stroke={t.strokeMuted} strokeWidth="1.5" />
        <polygon points="392,56 402,60 392,64" fill={t.strokeMuted} />
        <text x="385" y="51" textAnchor="end" fontSize="9.5" fill={t.textSecondary}>Propagation (c)</text>
        <polyline points={ePts.join(' ')} fill="none" stroke="#22d3ee" strokeWidth="2.2" />
        <polyline points={bPts.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 2" />
        <text x="58" y="25" fontSize="9.5" fontWeight="bold" fill="#22d3ee">E (vertical) ⊥ B (horizontal) ⊥ c</text>
        <line x1="35" y1="98" x2="209" y2="98" stroke="#10b981" strokeWidth="1.5" />
        <text x="122" y="110" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#10b981">1 Wavelength (λ)</text>

        {/* Logarithmic Spectrum Strip */}
        <defs>
          <linearGradient id="ch2VisibleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="25%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#10b981" />
            <stop offset="75%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <text x="210" y="130" textAnchor="middle" fontSize="10" fontWeight="bold" fill={t.textPrimary}>
          Electromagnetic Spectrum (Approx. Boundaries) · ← Higher ν, Higher E | Longer λ →
        </text>
        {[
          { lbl: 'Gamma', x: 18, w: 48, col: '#f43f5e' },
          { lbl: 'X-ray', x: 68, w: 48, col: '#fb7185' },
          { lbl: 'UV', x: 118, w: 48, col: '#a855f7' },
          { lbl: 'Visible', x: 168, w: 62, col: 'url(#ch2VisibleGrad)' },
          { lbl: 'IR', x: 232, w: 54, col: '#f97316' },
          { lbl: 'Micro', x: 288, w: 54, col: '#eab308' },
          { lbl: 'Radio', x: 344, w: 58, col: '#64748b' },
        ].map((b) => (
          <g key={b.lbl}>
            <rect x={b.x} y="138" width={b.w} height="22" rx="4" fill={b.col} opacity="0.88" />
            <text x={b.x + b.w / 2} y="153" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fff">
              {b.lbl}
            </text>
          </g>
        ))}
        <text x="199" y="176" textAnchor="middle" fontSize="9" fill="#10b981" fontFamily="monospace">
          ~380 – 750 nm (Visible Window)
        </text>
      </svg>
    </div>
  );
};

// 7. Continuous, Absorption & Emission Spectra (Module 3.7)
export const SpectraEmissionAbsorptionSVG: React.FC = () => {
  const t = useDiagramTheme();
  const lineXs = [86, 152, 236, 338];
  const lineCols = ['#8b5cf6', '#06b6d4', '#22c55e', '#ef4444'];
  return (
    <div className={t.panelCls}>
      <svg viewBox="0 0 420 185" className="w-full h-auto block" role="img" aria-label="Comparison of continuous spectrum, dark-line absorption spectrum, and bright-line emission spectrum at identical discrete wavelengths">
        <defs>
          <linearGradient id="ch2ContSpec" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="30%" stopColor="#06b6d4" />
            <stop offset="60%" stopColor="#22c55e" />
            <stop offset="82%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="408" height="173" rx="12" fill={t.svgBg} stroke={t.gridLine} />

        <text x="18" y="25" fontSize="10" fontWeight="bold" fill={t.textPrimary}>1. Continuous White Spectrum (All λ)</text>
        <rect x="18" y="31" width="384" height="24" rx="4" fill="url(#ch2ContSpec)" />

        <text x="18" y="75" fontSize="10" fontWeight="bold" fill={t.textPrimary}>2. Absorption Spectrum (Cool Gas Absorbs Exact λ_ij)</text>
        <rect x="18" y="81" width="384" height="24" rx="4" fill="url(#ch2ContSpec)" />
        {lineXs.map((lx) => (
          <line key={`abs-${lx}`} x1={lx} y1="81" x2={lx} y2="105" stroke="#020617" strokeWidth="4" />
        ))}

        <text x="18" y="125" fontSize="10" fontWeight="bold" fill={t.textPrimary}>3. Emission Spectrum (Excited Gas Emits Same λ_ij)</text>
        <rect x="18" y="131" width="384" height="24" rx="4" fill="#020617" stroke={t.strokeMuted} />
        {lineXs.map((lx, idx) => (
          <line key={`em-${lx}`} x1={lx} y1="131" x2={lx} y2="155" stroke={lineCols[idx]} strokeWidth="4" />
        ))}
        <text x="210" y="170" textAnchor="middle" fontSize="9.5" fill={t.textSecondary}>
          Matching discrete fingerprints confirm quantized atomic energy states
        </text>
      </svg>
    </div>
  );
};

// 8. Hydrogen Energy-Level Diagram (True -13.6/n^2 Spacing + Inset) (Modules 3.8 & 4.5)
export const HydrogenEnergyLevelsSVG: React.FC = () => {
  const t = useDiagramTheme();
  const eToY = (eEv: number) => 28 + ((0 - eEv) / 13.6) * 204; // 0 eV -> y=28, -13.6 eV -> y=232
  const mainLevels = [
    { n: 1, e: -13.6 },
    { n: 2, e: -3.4 },
    { n: 3, e: -1.51 },
    { n: 4, e: -0.85 },
    { n: 5, e: -0.544 },
  ];
  return (
    <div className={t.panelCls}>
      <svg viewBox="0 0 430 258" className="w-full h-auto block" role="img" aria-label="Hydrogen atom energy level diagram plotted proportional to minus 13.6 over n squared eV with converged upper levels inset">
        <rect x="6" y="6" width="418" height="246" rx="12" fill={t.svgBg} stroke={t.gridLine} />
        <text x="18" y="22" fontSize="10.5" fontWeight="bold" fill={t.textPrimary}>
          H-Atom Energy Ladder (True Eₙ = −13.6/n² eV Spacing)
        </text>

        {/* Ionization limit n = infinity */}
        <line x1="48" y1={eToY(0)} x2="255" y2={eToY(0)} stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="44" y={eToY(0) + 4} textAnchor="end" fontSize="9.5" fontWeight="bold" fill="#10b981">n=∞</text>
        <text x="260" y={eToY(0) + 4} fontSize="9.5" fontWeight="bold" fill="#10b981">0.00 eV (Ionization)</text>

        {/* Main Levels */}
        {mainLevels.map((lv) => {
          const y = eToY(lv.e);
          const showLabel = lv.n <= 3;
          return (
            <g key={lv.n}>
              <line x1="48" y1={y} x2="255" y2={y} stroke={t.textPrimary} strokeWidth={lv.n === 1 ? 2.4 : 1.5} />
              <text x="44" y={y + 3.5} textAnchor="end" fontSize="9.5" fontWeight="bold" fill="#f59e0b">
                n={lv.n}
              </text>
              {showLabel && (
                <text x="260" y={y + 3.5} fontSize="9.5" fontFamily="monospace" fill={t.textSecondary}>
                  {lv.e.toFixed(lv.n === 1 ? 1 : 2)} eV
                </text>
              )}
            </g>
          );
        })}

        {/* Transition Arrows */}
        {/* Lyman 2->1 */}
        <line x1="72" y1={eToY(-3.4)} x2="72" y2={eToY(-13.6) - 4} stroke="#a855f7" strokeWidth="2.2" />
        <polygon points={`68,${eToY(-13.6) - 6} 76,${eToY(-13.6) - 6} 72,${eToY(-13.6)}`} fill="#a855f7" />
        {/* Lyman inf->1 */}
        <line x1="90" y1={eToY(0)} x2="90" y2={eToY(-13.6) - 4} stroke="#a855f7" strokeWidth="1.6" strokeDasharray="3 2" />
        <polygon points={`86,${eToY(-13.6) - 6} 94,${eToY(-13.6) - 6} 90,${eToY(-13.6)}`} fill="#a855f7" />
        <text x="81" y="160" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#c084fc">Lyman (UV)</text>

        {/* Balmer 3->2 */}
        <line x1="150" y1={eToY(-1.51)} x2="150" y2={eToY(-3.4) - 4} stroke="#22d3ee" strokeWidth="2.2" />
        <polygon points={`146,${eToY(-3.4) - 6} 154,${eToY(-3.4) - 6} 150,${eToY(-3.4)}`} fill="#22d3ee" />
        {/* Balmer 4->2 */}
        <line x1="168" y1={eToY(-0.85)} x2="168" y2={eToY(-3.4) - 4} stroke="#38bdf8" strokeWidth="1.8" />
        <polygon points={`164,${eToY(-3.4) - 6} 172,${eToY(-3.4) - 6} 168,${eToY(-3.4)}`} fill="#38bdf8" />
        <text x="159" y="106" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#22d3ee">Balmer (Vis)</text>

        {/* Paschen 4->3 */}
        <line x1="215" y1={eToY(-0.85)} x2="215" y2={eToY(-1.51) - 3} stroke="#f97316" strokeWidth="2" />
        <text x="215" y="70" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#fb923c">Paschen</text>

        {/* Zoomed Convergence Inset for n=3..infinity */}
        <rect x="268" y="84" width="146" height="106" rx="10" fill={t.cardFill} stroke="#f59e0b" strokeOpacity="0.6" />
        <text x="341" y="100" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#f59e0b">
          Zoom: Upper Convergence
        </text>
        {[
          { lbl: 'n=∞', e: '0.00 eV', y: 115, col: '#10b981' },
          { lbl: 'n=6', e: '−0.38 eV', y: 127, col: t.textSecondary },
          { lbl: 'n=5', e: '−0.54 eV', y: 141, col: t.textSecondary },
          { lbl: 'n=4', e: '−0.85 eV', y: 158, col: t.textPrimary },
          { lbl: 'n=3', e: '−1.51 eV', y: 178, col: '#fb923c' },
        ].map((z) => (
          <g key={z.lbl}>
            <line x1="296" y1={z.y} x2="366" y2={z.y} stroke={z.col} strokeWidth="1.4" />
            <text x="291" y={z.y + 3} textAnchor="end" fontSize="8.5" fontWeight="bold" fill={z.col}>{z.lbl}</text>
            <text x="371" y={z.y + 3} fontSize="8.5" fontFamily="monospace" fill={z.col}>{z.e}</text>
          </g>
        ))}

        <text x="341" y="212" textAnchor="middle" fontSize="9" fill={t.textSecondary}>
          Brackett → n=4 (IR)
        </text>
        <text x="341" y="226" textAnchor="middle" fontSize="9" fill={t.textSecondary}>
          Pfund → n=5 (IR)
        </text>
      </svg>
    </div>
  );
};

// 9. Bohr Radius n^2 Scaling & Standing-Wave Closed Loop (Modules 4.2 & 5.5)
export const BohrOrbitsAndStandingWaveSVG: React.FC = () => {
  const t = useDiagramTheme();
  const buildWaveCircle = (r0: number, amp: number, cycles: number, cx: number, cy: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 180; i++) {
      const th = (i / 180) * 2 * Math.PI;
      const r = r0 + amp * Math.sin(cycles * th);
      pts.push(`${(cx + r * Math.cos(th)).toFixed(1)},${(cy + r * Math.sin(th)).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-cyan-400 mb-1">
          A. Historical Bohr Orbit Radii (rₙ = n²a₀/Z)
        </div>
        <svg viewBox="0 0 240 165" className="w-full h-auto block" role="img" aria-label="Historical Bohr model orbits scaling as 1 to 4 to 9 relative radius">
          <rect x="6" y="6" width="228" height="153" rx="10" fill={t.svgBg} stroke={t.gridLine} />
          <circle cx="120" cy="82" r="7" fill="none" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="120" cy="82" r="28" fill="none" stroke="#38bdf8" strokeWidth="1.6" />
          <circle cx="120" cy="82" r="63" fill="none" stroke="#818cf8" strokeWidth="1.6" />
          <circle cx="120" cy="82" r="3" fill="#f59e0b" />
          <text x="128" y="79" fontSize="8.5" fontWeight="bold" fill="#22d3ee">n=1 (1a₀)</text>
          <text x="150" y="75" fontSize="8.5" fontWeight="bold" fill="#38bdf8">n=2 (4a₀)</text>
          <text x="185" y="75" fontSize="8.5" fontWeight="bold" fill="#818cf8">n=3 (9a₀)</text>
          <text x="120" y="154" textAnchor="middle" fontSize="9" fill={t.textSecondary}>
            Historical model only (not modern orbital trajectories)
          </text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-emerald-400 mb-1">
          B. de Broglie Standing Wave (2πr = nλ)
        </div>
        <svg viewBox="0 0 260 165" className="w-full h-auto block" role="img" aria-label="Matching integer wavelength standing wave closed loop versus nonmatching destructive loop">
          <rect x="6" y="6" width="248" height="153" rx="10" fill={t.svgBg} stroke={t.gridLine} />
          <circle cx="70" cy="80" r="42" fill="none" stroke={t.strokeMuted} strokeDasharray="3 3" />
          <polyline points={buildWaveCircle(42, 6, 4, 70, 80)} fill="none" stroke="#10b981" strokeWidth="2.2" />
          <text x="70" y="138" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#10b981">Allowed: n = 4 (Closed)</text>

          <circle cx="192" cy="80" r="42" fill="none" stroke={t.strokeMuted} strokeDasharray="3 3" />
          <polyline points={buildWaveCircle(42, 6, 3.5, 192, 80)} fill="none" stroke="#fb7185" strokeWidth="2.2" />
          <text x="192" y="138" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#fb7185">Forbidden: n = 3.5 (Cancel)</text>
          <text x="130" y="153" textAnchor="middle" fontSize="9" fill={t.textSecondary}>
            2πr = n(h/mv) ⇒ mvr = nℏ
          </text>
        </svg>
      </div>
    </div>
  );
};

// 10. Davisson–Germer Electron Diffraction Schematic (Module 5.4)
export const DavissonGermerSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className={t.panelCls}>
      <svg viewBox="0 0 420 175" className="w-full h-auto block" role="img" aria-label="Davisson-Germer electron diffraction off nickel crystal showing Bragg planes angle theta and movable detector">
        <rect x="6" y="6" width="408" height="163" rx="12" fill={t.svgBg} stroke={t.gridLine} />
        <text x="210" y="23" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={t.textPrimary}>
          Davisson–Germer Electron Diffraction (Ni Crystal · 54 V Peak)
        </text>
        {/* Electron gun */}
        <rect x="24" y="66" width="76" height="32" rx="6" fill={t.cardFill} stroke="#22d3ee" strokeWidth="1.6" />
        <text x="62" y="85" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#22d3ee">e⁻ Gun (V)</text>
        <line x1="102" y1="82" x2="212" y2="82" stroke="#22d3ee" strokeWidth="2.4" />
        <polygon points="168,77 180,82 168,87" fill="#22d3ee" />

        {/* Ni Crystal Lattice Planes tilted */}
        <rect x="214" y="54" width="18" height="58" rx="3" fill="#f59e0b" opacity="0.3" stroke="#f59e0b" strokeWidth="1.8" />
        <line x1="216" y1="68" x2="230" y2="68" stroke="#f59e0b" strokeWidth="1" />
        <line x1="216" y1="82" x2="230" y2="82" stroke="#f59e0b" strokeWidth="1" />
        <line x1="216" y1="96" x2="230" y2="96" stroke="#f59e0b" strokeWidth="1" />
        <text x="223" y="47" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#f59e0b">Ni Crystal</text>

        {/* Diffracted wave toward detector */}
        <path d="M 185 82 A 95 95 0 0 1 255 128" fill="none" stroke={t.strokeMuted} strokeDasharray="3 3" />
        <line x1="214" y1="82" x2="164" y2="128" stroke="#10b981" strokeWidth="2.4" />
        <polygon points="170,118 160,132 175,125" fill="#10b981" />
        <rect x="132" y="126" width="38" height="22" rx="4" fill="#10b981" opacity="0.25" stroke="#10b981" />
        <text x="151" y="140" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#10b981">Detector</text>

        {/* Bragg angle inset */}
        <rect x="256" y="42" width="144" height="106" rx="10" fill={t.cardFill} stroke={t.gridLine} />
        <text x="328" y="58" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#10b981">Bragg Geometry</text>
        <line x1="274" y1="94" x2="384" y2="94" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="274" y1="114" x2="384" y2="114" stroke="#f59e0b" strokeWidth="1.5" />
        <line x1="286" y1="68" x2="328" y2="94" stroke="#22d3ee" strokeWidth="1.5" />
        <line x1="328" y1="94" x2="372" y2="68" stroke="#10b981" strokeWidth="1.5" />
        <text x="328" y="132" textAnchor="middle" fontSize="9" fontFamily="monospace" fill={t.textPrimary}>
          nλ = 2d sinθ (glancing θ)
        </text>
        <text x="328" y="144" textAnchor="middle" fontSize="8.5" fill={t.textSecondary}>
          d: interplanar spacing
        </text>
      </svg>
    </div>
  );
};

// 11. Probability Density |R|^2 vs Radial Probability Distribution r^2 |R|^2 (Module 6.8)
export const ProbabilityDensityVsRadialSVG: React.FC = () => {
  const t = useDiagramTheme();
  const buildCurve = (n: number, l: number, mode: 'r2R2' | 'R2', rMax: number, maxVal: number, x0: number, w: number, yBase: number, h: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const r = (i / 80) * rMax;
      const R = evaluateRadialRnl(n, l, r, 1);
      const val = mode === 'r2R2' ? r * r * R * R : R * R;
      const px = x0 + (r / rMax) * w;
      const py = yBase - Math.min(1, val / maxVal) * h;
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-rose-400 mb-1">
          A. Density Magnitude |ψ₁ₛ(r)|² (Peaks AT Nucleus)
        </div>
        <svg viewBox="0 0 260 155" className="w-full h-auto block" role="img" aria-label="1s wave function probability density maximum at r equals 0 decreasing exponentially">
          <rect x="6" y="6" width="248" height="143" rx="10" fill={t.svgBg} stroke={t.gridLine} />
          <line x1="34" y1="126" x2="236" y2="126" stroke={t.strokeMuted} strokeWidth="1.5" />
          <line x1="34" y1="22" x2="34" y2="126" stroke={t.strokeMuted} strokeWidth="1.5" />
          <polyline points={buildCurve(1, 0, 'R2', 5, 4, 34, 198, 126, 96)} fill="none" stroke="#fb7185" strokeWidth="2.5" />
          <circle cx="34" cy="30" r="4" fill="#fb7185" />
          <text x="44" y="34" fontSize="9.5" fontWeight="bold" fill="#fb7185">Max at r = 0!</text>
          <text x="135" y="142" textAnchor="middle" fontSize="9.5" fill={t.textSecondary}>r / a₀ → (No r² shell-volume factor)</text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-emerald-400 mb-1">
          B. Radial Distribution P(r) = r²|Rₙₗ(r)|² (Shell 1s vs 2s)
        </div>
        <svg viewBox="0 0 260 155" className="w-full h-auto block" role="img" aria-label="1s radial probability peaking at Bohr radius a0 and 2s having one radial node at 2 a0">
          <rect x="6" y="6" width="248" height="143" rx="10" fill={t.svgBg} stroke={t.gridLine} />
          <line x1="34" y1="126" x2="236" y2="126" stroke={t.strokeMuted} strokeWidth="1.5" />
          <line x1="34" y1="22" x2="34" y2="126" stroke={t.strokeMuted} strokeWidth="1.5" />
          <polyline points={buildCurve(1, 0, 'r2R2', 12, 0.56, 34, 198, 126, 94)} fill="none" stroke="#10b981" strokeWidth="2.4" />
          <polyline points={buildCurve(2, 0, 'r2R2', 12, 0.25, 34, 198, 126, 54)} fill="none" stroke="#22d3ee" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* 1s Peak r=1a0 */}
          <line x1={34 + (1 / 12) * 198} y1="34" x2={34 + (1 / 12) * 198} y2="126" stroke="#10b981" strokeDasharray="3 2" opacity="0.6" />
          <text x={34 + (1 / 12) * 198 + 4} y="38" fontSize="9" fontWeight="bold" fill="#10b981">1s max: a₀</text>
          {/* 2s Node r=2a0 */}
          <circle cx={34 + (2 / 12) * 198} cy="126" r="3.5" fill="#f59e0b" />
          <text x={34 + (2 / 12) * 198 + 4} y="114" fontSize="9" fontWeight="bold" fill="#22d3ee">2s node: 2a₀</text>
          <text x="135" y="142" textAnchor="middle" fontSize="9.5" fill={t.textSecondary}>0 at r = 0 (4πr² vanishes at origin)</text>
        </svg>
      </div>
    </div>
  );
};

// 12. Representative Orbital Phase Shapes & Penetration Sketch (Modules 6.7 & 6.9)
export const OrbitalShapesAndPenetrationSVG: React.FC = () => {
  const t = useDiagramTheme();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-cyan-400 mb-1">1s (l=0 · Spherical)</div>
        <svg viewBox="0 0 180 140" className="w-full h-auto block" role="img" aria-label="1s spherically symmetric positive phase orbital surface">
          <line x1="20" y1="70" x2="160" y2="70" stroke={t.gridLine} />
          <line x1="90" y1="14" x2="90" y2="126" stroke={t.gridLine} />
          <circle cx="90" cy="70" r="38" fill="#22d3ee" fillOpacity="0.28" stroke="#22d3ee" strokeWidth="2" />
          <text x="90" y="75" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#22d3ee">+</text>
          <text x="90" y="132" textAnchor="middle" fontSize="9" fill={t.textSecondary}>0 angular nodes</text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-amber-400 mb-1">2p_z (l=1 · Opposite Phases)</div>
        <svg viewBox="0 0 180 140" className="w-full h-auto block" role="img" aria-label="2pz dumbbell orbital with positive and negative wavefunction phase lobes and z=0 nodal plane">
          <line x1="22" y1="70" x2="158" y2="70" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.5" />
          <ellipse cx="90" cy="40" rx="22" ry="28" fill="#22d3ee" fillOpacity="0.32" stroke="#22d3ee" strokeWidth="2" />
          <ellipse cx="90" cy="100" rx="22" ry="28" fill="#fb7185" fillOpacity="0.32" stroke="#fb7185" strokeWidth="2" />
          <text x="90" y="44" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#22d3ee">+</text>
          <text x="90" y="105" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fb7185">−</text>
          <text x="148" y="64" textAnchor="end" fontSize="8.5" fill="#f59e0b">xy nodal plane</text>
        </svg>
      </div>

      <div className={t.panelCls}>
        <div className="text-[11px] font-mono font-bold text-emerald-400 mb-1">3d_z² (Lobes + Torus + 2 Cones)</div>
        <svg viewBox="0 0 180 140" className="w-full h-auto block" role="img" aria-label="3dz2 orbital with vertical positive lobes, opposite phase equatorial torus, and two nodal cones">
          <line x1="42" y1="104" x2="138" y2="36" stroke="#f59e0b" strokeDasharray="3 3" opacity="0.7" />
          <line x1="42" y1="36" x2="138" y2="104" stroke="#f59e0b" strokeDasharray="3 3" opacity="0.7" />
          <ellipse cx="90" cy="70" rx="44" ry="12" fill="#fb7185" fillOpacity="0.35" stroke="#fb7185" strokeWidth="1.8" />
          <ellipse cx="90" cy="37" rx="16" ry="26" fill="#22d3ee" fillOpacity="0.35" stroke="#22d3ee" strokeWidth="2" />
          <ellipse cx="90" cy="103" rx="16" ry="26" fill="#22d3ee" fillOpacity="0.35" stroke="#22d3ee" strokeWidth="2" />
          <text x="90" y="41" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#22d3ee">+</text>
          <text x="90" y="107" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#22d3ee">+</text>
          <text x="128" y="73" fontSize="11" fontWeight="bold" fill="#fb7185">−</text>
        </svg>
      </div>
    </div>
  );
};

export const CHAPTER_2_DIAGRAMS: Record<string, React.ReactNode> = {
  'cathode-ray-tube': <CathodeRayTubeSVG />,
  'thomson-crossed-fields': <ThomsonCrossedFieldsSVG />,
  'canal-ray-and-neutron': <CanalRayAndNeutronSVG />,
  'rutherford-vs-thomson': <RutherfordVsThomsonSVG />,
  'atomic-nuclear-scale': <AtomicNuclearScaleSVG />,
  'em-wave-and-spectrum': <EmWaveAndSpectrumSVG />,
  'spectra-emission-absorption': <SpectraEmissionAbsorptionSVG />,
  'hydrogen-energy-levels': <HydrogenEnergyLevelsSVG />,
  'bohr-orbits-and-standing-wave': <BohrOrbitsAndStandingWaveSVG />,
  'davisson-germer-setup': <DavissonGermerSVG />,
  'probability-density-vs-radial': <ProbabilityDensityVsRadialSVG />,
  'orbital-shapes-and-aufbau': <OrbitalShapesAndPenetrationSVG />,
};

export function renderChapter2Diagram(key: string): React.ReactNode {
  return CHAPTER_2_DIAGRAMS[key] ?? null;
}
