import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useSvgTheme() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050814',
    cardBg: isLight ? '#ffffff' : '#090D22',
    stroke: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.2)',
    text: isLight ? '#0f172a' : '#e2e8f0',
    muted: isLight ? '#475569' : '#94a3b8',
    accentCyan: isLight ? '#0284c7' : '#38bdf8',
    accentAmber: isLight ? '#b45309' : '#fbbf24',
    accentEmerald: isLight ? '#047857' : '#34d399',
    accentRose: isLight ? '#be123c' : '#fb7185',
  };
}

export const StatesParticleDiagramSVG: React.FC = () => {
  const t = useSvgTheme();
  const r = 7.5; // Identical particle radius in ALL three states

  // Desktop horizontal positions (0..420)
  const solidPts = Array.from({ length: 9 }, (_, i) => ({
    x: 48 + (i % 3) * 18,
    y: 52 + Math.floor(i / 3) * 18,
  }));
  const liquidPts = [
    { x: 170, y: 88 }, { x: 192, y: 90 }, { x: 214, y: 87 }, { x: 236, y: 90 },
    { x: 180, y: 69 }, { x: 204, y: 71 }, { x: 226, y: 68 }, { x: 194, y: 51 }, { x: 216, y: 53 },
  ];
  const gasPts = [
    { x: 300, y: 38 }, { x: 348, y: 50 }, { x: 384, y: 36 },
    { x: 314, y: 80 }, { x: 368, y: 88 }, { x: 336, y: 59 },
  ];

  return (
    <>
      {/* Mobile Stacked Layout (readable 12-13px typography) */}
      <svg
        viewBox="0 0 320 264"
        className="block sm:hidden h-auto w-full"
        role="img"
        aria-label="Particle arrangement in solids, liquids, and gases stacked comparison"
      >
        {/* Solid row */}
        <rect x="6" y="6" width="308" height="74" rx="8" fill={t.cardBg} stroke={t.accentCyan} strokeWidth="1.4" />
        <text x="18" y="26" fill={t.accentCyan} fontSize="13" fontWeight="bold" fontFamily="monospace">SOLID</text>
        <text x="18" y="44" fill={t.text} fontSize="11.5" fontFamily="monospace">Fixed crystal lattice</text>
        <text x="18" y="62" fill={t.muted} fontSize="11" fontFamily="monospace">Vibrates in place (rigid)</text>
        {Array.from({ length: 9 }, (_, i) => {
          const cx = 236 + (i % 3) * 20;
          const cy = 22 + Math.floor(i / 3) * 20;
          return <circle key={`ms${i}`} cx={cx} cy={cy} r="7.5" fill={t.accentCyan} stroke={t.bg} strokeWidth="1" />;
        })}

        {/* Liquid row */}
        <rect x="6" y="88" width="308" height="74" rx="8" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="1.4" />
        <text x="18" y="108" fill={t.accentAmber} fontSize="13" fontWeight="bold" fontFamily="monospace">LIQUID</text>
        <text x="18" y="126" fill={t.text} fontSize="11.5" fontFamily="monospace">Closely spaced clusters</text>
        <text x="18" y="144" fill={t.muted} fontSize="11" fontFamily="monospace">Slides past neighbours (fluid)</text>
        {[
          { x: 222, y: 144 }, { x: 242, y: 146 }, { x: 264, y: 143 }, { x: 286, y: 146 },
          { x: 230, y: 125 }, { x: 254, y: 127 }, { x: 278, y: 124 }, { x: 244, y: 108 }, { x: 268, y: 110 },
        ].map((p, i) => (
          <circle key={`ml${i}`} cx={p.x} cy={p.y} r="7.5" fill={t.accentAmber} stroke={t.bg} strokeWidth="1" />
        ))}

        {/* Gas row */}
        <rect x="6" y="170" width="308" height="74" rx="8" fill={t.cardBg} stroke={t.accentEmerald} strokeWidth="1.4" />
        <text x="18" y="190" fill={t.accentEmerald} fontSize="13" fontWeight="bold" fontFamily="monospace">GAS</text>
        <text x="18" y="208" fill={t.text} fontSize="11.5" fontFamily="monospace">Far apart, wide gaps</text>
        <text x="18" y="226" fill={t.muted} fontSize="11" fontFamily="monospace">Rapid random motion (compressible)</text>
        {[
          { x: 222, y: 186 }, { x: 282, y: 194 }, { x: 248, y: 208 }, { x: 218, y: 226 }, { x: 274, y: 228 },
        ].map((p, i) => (
          <circle key={`mg${i}`} cx={p.x} cy={p.y} r="7.5" fill={t.accentEmerald} stroke={t.bg} strokeWidth="1" />
        ))}

        <text x="160" y="259" textAnchor="middle" fill={t.muted} fontSize="11" fontFamily="monospace">
          Identical particle radius (r) across all three states
        </text>
      </svg>

      {/* Desktop / Tablet 3-Column Comparison */}
      <svg
        viewBox="0 0 420 128"
        className="hidden sm:block h-auto w-full"
        role="img"
        aria-label="Particle arrangement in solids, liquids, and gases with identical particle size"
      >
        <rect x="14" y="20" width="112" height="84" rx="8" fill={t.cardBg} stroke={t.accentCyan} strokeWidth="1.3" />
        <rect x="148" y="20" width="112" height="84" rx="8" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="1.3" />
        <rect x="282" y="20" width="124" height="84" rx="8" fill={t.cardBg} stroke={t.accentEmerald} strokeWidth="1.3" />

        <text x="70" y="14" textAnchor="middle" fill={t.accentCyan} fontSize="11" fontWeight="bold" fontFamily="monospace">SOLID (Fixed Lattice)</text>
        <text x="204" y="14" textAnchor="middle" fill={t.accentAmber} fontSize="11" fontWeight="bold" fontFamily="monospace">LIQUID (Sliding)</text>
        <text x="344" y="14" textAnchor="middle" fill={t.accentEmerald} fontSize="11" fontWeight="bold" fontFamily="monospace">GAS (Random Free)</text>

        {solidPts.map((p, i) => (
          <circle key={`s${i}`} cx={p.x + 4} cy={p.y} r={r} fill={t.accentCyan} stroke={t.bg} strokeWidth="1" />
        ))}
        {liquidPts.map((p, i) => (
          <circle key={`l${i}`} cx={p.x} cy={p.y} r={r} fill={t.accentAmber} stroke={t.bg} strokeWidth="1" />
        ))}
        {gasPts.map((p, i) => (
          <g key={`g${i}`}>
            <line x1={p.x} y1={p.y} x2={p.x + (i % 2 === 0 ? 12 : -11)} y2={p.y + (i % 3 === 0 ? 9 : -9)} stroke={t.accentEmerald} strokeWidth="1.2" strokeDasharray="2 2" />
            <circle cx={p.x} cy={p.y} r={r} fill={t.accentEmerald} stroke={t.bg} strokeWidth="1" />
          </g>
        ))}

        <text x="210" y="121" textAnchor="middle" fill={t.muted} fontSize="10" fontFamily="monospace">
          Identical particle radius (r) in all phases — heating alters spacing and thermal kinetic energy
        </text>
      </svg>
    </>
  );
};

export const DiffusionDyeAndGasSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <>
      {/* Mobile stacked panels */}
      <svg viewBox="0 0 320 226" className="block sm:hidden h-auto w-full" role="img" aria-label="Diffusion of dye in water and diffusion of gas particles">
        <text x="160" y="16" textAnchor="middle" fill={t.accentCyan} fontSize="12" fontWeight="bold" fontFamily="monospace">A. Dye Diffusion in Water</text>
        <rect x="20" y="24" width="110" height="64" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <path d="M 140 56 L 178 56" stroke={t.accentCyan} strokeWidth="2.2" />
        <rect x="190" y="24" width="110" height="64" rx="6" fill={t.cardBg} stroke={t.stroke} />
        {[{ x: 68, y: 38 }, { x: 78, y: 40 }, { x: 73, y: 47 }, { x: 63, y: 45 }, { x: 82, y: 48 }].map((p, i) => (
          <circle key={`md1${i}`} cx={p.x} cy={p.y} r="4.5" fill={t.accentRose} />
        ))}
        {[{ x: 208, y: 36 }, { x: 248, y: 42 }, { x: 280, y: 54 }, { x: 222, y: 66 }, { x: 256, y: 74 }, { x: 284, y: 76 }].map((p, i) => (
          <circle key={`md2${i}`} cx={p.x} cy={p.y} r="4.5" fill={t.accentRose} fillOpacity="0.88" />
        ))}
        <text x="75" y="103" textAnchor="middle" fill={t.muted} fontSize="11" fontFamily="monospace">t = 0 (Localized)</text>
        <text x="245" y="103" textAnchor="middle" fill={t.muted} fontSize="11" fontFamily="monospace">t &gt; 0 (Uniform)</text>

        <text x="160" y="128" textAnchor="middle" fill={t.accentAmber} fontSize="12" fontWeight="bold" fontFamily="monospace">B. Gas Partition Removal</text>
        <rect x="20" y="136" width="110" height="66" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <line x1="75" y1="136" x2="75" y2="202" stroke={t.accentAmber} strokeWidth="2.2" strokeDasharray="4 2" />
        <circle cx="42" cy="154" r="4.5" fill={t.accentAmber} />
        <circle cx="58" cy="176" r="4.5" fill={t.accentAmber} />
        <circle cx="40" cy="190" r="4.5" fill={t.accentAmber} />
        <circle cx="94" cy="156" r="4.5" fill={t.accentCyan} />
        <circle cx="110" cy="180" r="4.5" fill={t.accentCyan} />
        <circle cx="92" cy="192" r="4.5" fill={t.accentCyan} />

        <path d="M 140 169 L 178 169" stroke={t.accentAmber} strokeWidth="2.2" />
        <rect x="190" y="136" width="110" height="66" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="210" cy="152" r="4.5" fill={t.accentAmber} />
        <circle cx="272" cy="162" r="4.5" fill={t.accentAmber} />
        <circle cx="232" cy="188" r="4.5" fill={t.accentAmber} />
        <circle cx="222" cy="170" r="4.5" fill={t.accentCyan} />
        <circle cx="282" cy="188" r="4.5" fill={t.accentCyan} />
        <circle cx="250" cy="150" r="4.5" fill={t.accentCyan} />
        <text x="75" y="218" textAnchor="middle" fill={t.muted} fontSize="11" fontFamily="monospace">Partitioned</text>
        <text x="245" y="218" textAnchor="middle" fill={t.muted} fontSize="11" fontFamily="monospace">Mixed Gas</text>
      </svg>

      {/* Desktop horizontal layout */}
      <svg viewBox="0 0 420 128" className="hidden sm:block h-auto w-full" role="img" aria-label="Diffusion of dye in water and diffusion of gas particles">
        <text x="105" y="15" textAnchor="middle" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">A. Dye Diffusion in Water</text>
        <rect x="18" y="24" width="76" height="74" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <rect x="116" y="24" width="76" height="74" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <text x="56" y="114" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">t = 0 (Localized)</text>
        <text x="154" y="114" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">t &gt; 0 (Uniform)</text>
        <path d="M 98 60 L 112 60" stroke={t.accentCyan} strokeWidth="1.6" />
        {[{ x: 52, y: 38 }, { x: 60, y: 40 }, { x: 56, y: 46 }, { x: 48, y: 44 }, { x: 63, y: 47 }].map((p, i) => (
          <circle key={`d1${i}`} cx={p.x} cy={p.y} r="3.8" fill={t.accentRose} />
        ))}
        {[{ x: 130, y: 36 }, { x: 162, y: 42 }, { x: 180, y: 57 }, { x: 142, y: 70 }, { x: 168, y: 82 }, { x: 134, y: 88 }].map((p, i) => (
          <circle key={`d2${i}`} cx={p.x} cy={p.y} r="3.8" fill={t.accentRose} fillOpacity="0.85" />
        ))}

        <text x="315" y="15" textAnchor="middle" fill={t.accentAmber} fontSize="10.5" fontWeight="bold" fontFamily="monospace">B. Gas Partition Removal</text>
        <rect x="220" y="24" width="84" height="74" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <line x1="262" y1="24" x2="262" y2="98" stroke={t.accentAmber} strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="236" cy="42" r="3.8" fill={t.accentAmber} />
        <circle cx="248" cy="66" r="3.8" fill={t.accentAmber} />
        <circle cx="234" cy="82" r="3.8" fill={t.accentAmber} />
        <circle cx="278" cy="46" r="3.8" fill={t.accentCyan} />
        <circle cx="290" cy="72" r="3.8" fill={t.accentCyan} />
        <circle cx="276" cy="86" r="3.8" fill={t.accentCyan} />

        <path d="M 308 60 L 320 60" stroke={t.accentAmber} strokeWidth="1.6" />
        <rect x="324" y="24" width="84" height="74" rx="6" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="338" cy="40" r="3.8" fill={t.accentAmber} />
        <circle cx="386" cy="52" r="3.8" fill={t.accentAmber} />
        <circle cx="356" cy="84" r="3.8" fill={t.accentAmber} />
        <circle cx="348" cy="58" r="3.8" fill={t.accentCyan} />
        <circle cx="394" cy="82" r="3.8" fill={t.accentCyan} />
        <circle cx="372" cy="38" r="3.8" fill={t.accentCyan} />
        <text x="262" y="114" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">Partitioned</text>
        <text x="366" y="114" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">Mixed (No Partition)</text>
      </svg>
    </>
  );
};

export const PistonGasCompressionSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <svg viewBox="0 0 360 124" className="block h-auto w-full" role="img" aria-label="Gas compression inside a cylinder using a piston">
      <text x="180" y="16" textAnchor="middle" fill={t.accentCyan} fontSize="11" fontWeight="bold" fontFamily="monospace">
        Gas Compression: Interparticle Space Shrinks
      </text>

      <rect x="16" y="26" width="128" height="64" rx="5" fill={t.cardBg} stroke={t.stroke} strokeWidth="1.5" />
      <rect x="120" y="28" width="12" height="60" fill={t.accentAmber} fillOpacity="0.65" />
      <line x1="132" y1="58" x2="156" y2="58" stroke={t.accentAmber} strokeWidth="3" />
      {[{ x: 34, y: 42 }, { x: 64, y: 44 }, { x: 96, y: 38 }, { x: 46, y: 72 }, { x: 84, y: 74 }, { x: 102, y: 58 }].map((p, i) => (
        <circle key={`u${i}`} cx={p.x} cy={p.y} r="5.5" fill={t.accentCyan} />
      ))}
      <text x="80" y="109" textAnchor="middle" fill={t.muted} fontSize="10.5" fontFamily="monospace">Large V, Low P (6 mol.)</text>

      <path d="M 164 58 L 194 58" stroke={t.accentRose} strokeWidth="2.2" />
      <text x="179" y="49" textAnchor="middle" fill={t.accentRose} fontSize="9.5" fontWeight="bold" fontFamily="monospace">Compress</text>

      <rect x="206" y="26" width="128" height="64" rx="5" fill={t.cardBg} stroke={t.stroke} strokeWidth="1.5" />
      <rect x="266" y="28" width="12" height="60" fill={t.accentRose} fillOpacity="0.75" />
      <line x1="278" y1="58" x2="344" y2="58" stroke={t.accentRose} strokeWidth="3" />
      {[{ x: 220, y: 38 }, { x: 244, y: 42 }, { x: 226, y: 58 }, { x: 250, y: 60 }, { x: 222, y: 76 }, { x: 248, y: 76 }].map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r="5.5" fill={t.accentCyan} />
      ))}
      <text x="270" y="109" textAnchor="middle" fill={t.muted} fontSize="10.5" fontFamily="monospace">Smaller V, Same Radius</text>
    </svg>
  );
};

export const PhaseTransitionsSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <svg viewBox="0 0 380 184" className="block h-auto w-full" role="img" aria-label="Phase transition diagram with melting, freezing, vaporisation, condensation, sublimation, and deposition">
      <defs>
        <marker id="arr-endo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={t.accentRose} />
        </marker>
        <marker id="arr-exo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={t.accentCyan} />
        </marker>
      </defs>

      <text x="12" y="18" fill={t.accentRose} fontSize="10.5" fontWeight="bold" fontFamily="monospace">■ Endothermic (ΔH &gt; 0)</text>
      <text x="200" y="18" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">■ Exothermic (ΔH &lt; 0)</text>

      <rect x="16" y="102" width="84" height="38" rx="8" fill={t.cardBg} stroke={t.accentCyan} strokeWidth="1.8" />
      <text x="58" y="126" textAnchor="middle" fill={t.text} fontSize="12" fontWeight="bold" fontFamily="monospace">SOLID</text>

      <rect x="148" y="102" width="84" height="38" rx="8" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="1.8" />
      <text x="190" y="126" textAnchor="middle" fill={t.text} fontSize="12" fontWeight="bold" fontFamily="monospace">LIQUID</text>

      <rect x="280" y="102" width="84" height="38" rx="8" fill={t.cardBg} stroke={t.accentEmerald} strokeWidth="1.8" />
      <text x="322" y="126" textAnchor="middle" fill={t.text} fontSize="12" fontWeight="bold" fontFamily="monospace">GAS</text>

      <line x1="102" y1="112" x2="144" y2="112" stroke={t.accentRose} strokeWidth="2" markerEnd="url(#arr-endo)" />
      <text x="123" y="103" textAnchor="middle" fill={t.accentRose} fontSize="10" fontWeight="bold" fontFamily="monospace">Melt</text>
      <line x1="146" y1="130" x2="104" y2="130" stroke={t.accentCyan} strokeWidth="2" markerEnd="url(#arr-exo)" />
      <text x="123" y="148" textAnchor="middle" fill={t.accentCyan} fontSize="10" fontWeight="bold" fontFamily="monospace">Freeze</text>

      <line x1="234" y1="112" x2="276" y2="112" stroke={t.accentRose} strokeWidth="2" markerEnd="url(#arr-endo)" />
      <text x="255" y="103" textAnchor="middle" fill={t.accentRose} fontSize="10" fontWeight="bold" fontFamily="monospace">Vaporise</text>
      <line x1="278" y1="130" x2="236" y2="130" stroke={t.accentCyan} strokeWidth="2" markerEnd="url(#arr-exo)" />
      <text x="255" y="148" textAnchor="middle" fill={t.accentCyan} fontSize="10" fontWeight="bold" fontFamily="monospace">Condense</text>

      <path d="M 58 99 Q 190 22 322 97" fill="none" stroke={t.accentRose} strokeWidth="2" markerEnd="url(#arr-endo)" />
      <text x="190" y="54" textAnchor="middle" fill={t.accentRose} fontSize="11" fontWeight="bold" fontFamily="monospace">Sublimation (+Energy)</text>

      <path d="M 322 144 Q 190 176 62 144" fill="none" stroke={t.accentCyan} strokeWidth="2" markerEnd="url(#arr-exo)" />
      <text x="190" y="177" textAnchor="middle" fill={t.accentCyan} fontSize="11" fontWeight="bold" fontFamily="monospace">Deposition (−Energy)</text>
    </svg>
  );
};

export const SeparationTechniquesGridSVG: React.FC = () => {
  const t = useSvgTheme();
  const techs = [
    { name: '1. Filtration', cond: 'Insoluble solid + liquid (particle size)', draw: 'funnel' },
    { name: '2. Evaporation', cond: 'Non-volatile dissolved solid in liquid', draw: 'evap' },
    { name: '3. Simple Distillation', cond: 'Miscible liquids (b.p. gap) or solvent', draw: 'dist' },
    { name: '4. Separating Funnel', cond: 'Immiscible liquids (density diff.)', draw: 'sep' },
    { name: '5. Sublimation', cond: 'Sublimable solid (I₂, camphor, NH₄Cl)', draw: 'sub' },
    { name: '6. Magnetic Separation', cond: 'Magnetic (Fe) + non-magnetic (S)', draw: 'mag' },
  ];

  return (
    <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-3 gap-2">
      {techs.map((item) => (
        <div key={item.name} className={`rounded-xl border p-2.5 space-y-1.5 ${t.isLight ? 'bg-white border-slate-200' : 'bg-[#090D22] border-white/10'}`}>
          <div className="text-[13px] font-bold font-mono" style={{ color: t.accentAmber }}>{item.name}</div>
          <svg viewBox="0 0 180 76" className="block w-full h-auto" role="img" aria-label={item.name}>
            <rect x="2" y="2" width="176" height="72" rx="6" fill={t.cardBg} stroke={t.stroke} />
            {item.draw === 'funnel' && (
              <g>
                <polygon points="56,12 104,12 84,40 76,40" fill="none" stroke={t.accentCyan} strokeWidth="1.5" />
                <line x1="80" y1="40" x2="80" y2="52" stroke={t.accentCyan} strokeWidth="2" />
                <circle cx="80" cy="24" r="3.5" fill={t.accentRose} />
                <rect x="64" y="48" width="32" height="22" rx="2" fill="none" stroke={t.muted} />
                <rect x="65" y="60" width="30" height="9" fill={t.accentCyan} fillOpacity="0.4" />
                <text x="142" y="34" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">Residue</text>
                <text x="142" y="62" textAnchor="middle" fill={t.accentCyan} fontSize="9.5" fontFamily="monospace">Filtrate</text>
              </g>
            )}
            {item.draw === 'evap' && (
              <g>
                <path d="M 48 34 Q 80 56 112 34 Z" fill={t.accentAmber} fillOpacity="0.25" stroke={t.accentAmber} strokeWidth="1.4" />
                <path d="M 68 24 Q 72 18 68 12" fill="none" stroke={t.accentCyan} strokeWidth="1.3" />
                <path d="M 90 24 Q 94 18 90 12" fill="none" stroke={t.accentCyan} strokeWidth="1.3" />
                <polygon points="75,68 85,68 80,54" fill={t.accentRose} />
                <text x="142" y="34" textAnchor="middle" fill={t.accentCyan} fontSize="9.5" fontFamily="monospace">Vapour ↑</text>
                <text x="142" y="54" textAnchor="middle" fill={t.accentAmber} fontSize="9.5" fontFamily="monospace">Crystals</text>
              </g>
            )}
            {item.draw === 'dist' && (
              <g>
                <circle cx="42" cy="48" r="14" fill="none" stroke={t.accentAmber} strokeWidth="1.5" />
                <path d="M 48 35 L 52 20 L 116 36" fill="none" stroke={t.accentCyan} strokeWidth="1.5" />
                <rect x="72" y="21" width="32" height="12" transform="rotate(14 72 21)" fill={t.accentCyan} fillOpacity="0.25" stroke={t.accentCyan} />
                <rect x="122" y="42" width="24" height="24" rx="2" fill="none" stroke={t.muted} />
                <rect x="123" y="56" width="22" height="9" fill={t.accentEmerald} fillOpacity="0.5" />
                <text x="136" y="34" textAnchor="middle" fill={t.accentEmerald} fontSize="9" fontFamily="monospace">Distillate</text>
              </g>
            )}
            {item.draw === 'sep' && (
              <g>
                <polygon points="56,12 104,12 83,48 77,48" fill="none" stroke={t.muted} strokeWidth="1.5" />
                <polygon points="62,20 98,20 91,34 69,34" fill={t.accentAmber} fillOpacity="0.55" />
                <polygon points="69,34 91,34 83,48 77,48" fill={t.accentCyan} fillOpacity="0.6" />
                <line x1="80" y1="48" x2="80" y2="66" stroke={t.muted} strokeWidth="1.5" />
                <text x="142" y="28" textAnchor="middle" fill={t.accentAmber} fontSize="9" fontFamily="monospace">Light Oil</text>
                <text x="142" y="46" textAnchor="middle" fill={t.accentCyan} fontSize="9" fontFamily="monospace">Dense H₂O</text>
              </g>
            )}
            {item.draw === 'sub' && (
              <g>
                <polygon points="54,50 106,50 84,14 76,14" fill="none" stroke={t.accentCyan} strokeWidth="1.4" />
                <rect x="52" y="50" width="56" height="10" rx="2" fill={t.accentAmber} fillOpacity="0.35" stroke={t.accentAmber} />
                <circle cx="80" cy="24" r="3" fill={t.accentRose} />
                <circle cx="72" cy="34" r="2.5" fill={t.accentRose} />
                <text x="140" y="30" textAnchor="middle" fill={t.accentRose} fontSize="9" fontFamily="monospace">Sublimate↑</text>
                <text x="140" y="56" textAnchor="middle" fill={t.muted} fontSize="9" fontFamily="monospace">Residue</text>
              </g>
            )}
            {item.draw === 'mag' && (
              <g>
                <path d="M 48 16 L 48 34 A 14 14 0 0 0 76 34 L 76 16" fill="none" stroke={t.accentRose} strokeWidth="4" />
                <circle cx="52" cy="48" r="2.8" fill={t.text} />
                <circle cx="66" cy="50" r="2.8" fill={t.text} />
                <circle cx="110" cy="60" r="3" fill={t.accentAmber} />
                <circle cx="122" cy="62" r="3" fill={t.accentAmber} />
                <text x="136" y="34" textAnchor="middle" fill={t.accentRose} fontSize="9" fontFamily="monospace">Fe pulled↑</text>
                <text x="136" y="54" textAnchor="middle" fill={t.accentAmber} fontSize="9" fontFamily="monospace">S left</text>
              </g>
            )}
          </svg>
          <div className="text-[12px] font-mono leading-snug" style={{ color: t.muted }}>{item.cond}</div>
        </div>
      ))}
    </div>
  );
};

export const NuclearNotationAndIsotopesSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <>
      <svg viewBox="0 0 320 218" className="block sm:hidden h-auto w-full" role="img" aria-label="Atomic representation AZX, isotopes and isobars">
        <rect x="6" y="6" width="308" height="98" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="160" y="25" textAnchor="middle" fill={t.accentAmber} fontSize="12" fontWeight="bold" fontFamily="monospace">Nuclear Notation ᴬ_Z X</text>
        <text x="64" y="57" textAnchor="end" fill={t.accentRose} fontSize="17" fontWeight="bold" fontFamily="monospace">A</text>
        <text x="64" y="83" textAnchor="end" fill={t.accentCyan} fontSize="17" fontWeight="bold" fontFamily="monospace">Z</text>
        <text x="72" y="76" fill={t.text} fontSize="32" fontWeight="bold" fontFamily="serif">X</text>
        <text x="108" y="54" fill={t.accentRose} fontSize="11.5" fontFamily="monospace">← Mass No. (p + n)</text>
        <text x="108" y="80" fill={t.accentCyan} fontSize="11.5" fontFamily="monospace">← Atomic No. (p)</text>
        <text x="160" y="96" textAnchor="middle" fill={t.muted} fontSize="10.5" fontFamily="monospace">Neutral atom: e⁻ = Z</text>

        <rect x="6" y="112" width="308" height="100" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="160" y="131" textAnchor="middle" fill={t.accentCyan} fontSize="12" fontWeight="bold" fontFamily="monospace">Isotopes vs. Isobars</text>
        <text x="18" y="152" fill={t.accentEmerald} fontSize="11" fontWeight="bold" fontFamily="monospace">ISOTOPES (Same Z, Diff A):</text>
        <text x="22" y="168" fill={t.text} fontSize="11" fontFamily="monospace">¹²₆C (6p,6n) vs ¹⁴₆C (6p,8n)</text>
        <text x="18" y="187" fill={t.accentAmber} fontSize="11" fontWeight="bold" fontFamily="monospace">ISOBARS (Same A, Diff Z):</text>
        <text x="22" y="203" fill={t.text} fontSize="11" fontFamily="monospace">⁴⁰₁₈Ar (18p,22n) vs ⁴⁰₂₀Ca (20p,20n)</text>
      </svg>

      <svg viewBox="0 0 420 132" className="hidden sm:block h-auto w-full" role="img" aria-label="Atomic representation AZX, isotopes and isobars">
        <rect x="10" y="12" width="182" height="108" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="101" y="28" textAnchor="middle" fill={t.accentAmber} fontSize="10.5" fontWeight="bold" fontFamily="monospace">Nuclear Notation ᴬ_Z X</text>
        <text x="58" y="64" textAnchor="end" fill={t.accentRose} fontSize="16" fontWeight="bold" fontFamily="monospace">A</text>
        <text x="58" y="92" textAnchor="end" fill={t.accentCyan} fontSize="16" fontWeight="bold" fontFamily="monospace">Z</text>
        <text x="64" y="84" fill={t.text} fontSize="34" fontWeight="bold" fontFamily="serif">X</text>
        <text x="98" y="60" fill={t.accentRose} fontSize="9.5" fontFamily="monospace">← Mass No. (p+n)</text>
        <text x="98" y="90" fill={t.accentCyan} fontSize="9.5" fontFamily="monospace">← Atomic No. (p)</text>
        <text x="101" y="111" textAnchor="middle" fill={t.muted} fontSize="9" fontFamily="monospace">Neutral atom: e⁻ = Z</text>

        <rect x="200" y="12" width="210" height="108" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="305" y="28" textAnchor="middle" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">Isotopes vs. Isobars</text>
        <text x="210" y="49" fill={t.accentEmerald} fontSize="9.5" fontWeight="bold" fontFamily="monospace">ISOTOPES (Same Z, Diff A):</text>
        <text x="214" y="64" fill={t.text} fontSize="9.5" fontFamily="monospace">¹²₆C (6p,6n) vs ¹⁴₆C (6p,8n)</text>
        <text x="214" y="77" fill={t.muted} fontSize="9" fontFamily="monospace">¹₁H, ²₁H (D), ³₁H (T)</text>
        <text x="210" y="95" fill={t.accentAmber} fontSize="9.5" fontWeight="bold" fontFamily="monospace">ISOBARS (Same A, Diff Z):</text>
        <text x="214" y="109" fill={t.text} fontSize="9.5" fontFamily="monospace">⁴⁰₁₈Ar vs ⁴⁰₂₀Ca</text>
      </svg>
    </>
  );
};

export const MolecularVsIonicLatticeSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <>
      {/* 2x2 Grid for Mobile */}
      <svg viewBox="0 0 320 226" className="block sm:hidden h-auto w-full" role="img" aria-label="Comparing molecular O2, H2O, CO2 with ionic lattice NaCl">
        <text x="160" y="16" textAnchor="middle" fill={t.accentCyan} fontSize="11.5" fontWeight="bold" fontFamily="monospace">Molecules vs. Ionic Lattice</text>

        <rect x="8" y="26" width="146" height="92" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="68" cy="60" r="12" fill={t.accentRose} />
        <circle cx="94" cy="60" r="12" fill={t.accentRose} />
        <text x="81" y="94" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">O₂ Molecule</text>
        <text x="81" y="109" textAnchor="middle" fill={t.muted} fontSize="10" fontFamily="monospace">Element (Atomicity 2)</text>

        <rect x="166" y="26" width="146" height="92" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="239" cy="52" r="12" fill={t.accentRose} />
        <circle cx="220" cy="70" r="8" fill={t.accentCyan} />
        <circle cx="258" cy="70" r="8" fill={t.accentCyan} />
        <text x="239" y="94" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">H₂O Molecule</text>
        <text x="239" y="109" textAnchor="middle" fill={t.muted} fontSize="10" fontFamily="monospace">Bent Compound (3)</text>

        <rect x="8" y="126" width="146" height="92" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="81" cy="160" r="10.5" fill={t.muted} />
        <circle cx="57" cy="160" r="10.5" fill={t.accentRose} />
        <circle cx="105" cy="160" r="10.5" fill={t.accentRose} />
        <text x="81" y="194" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">CO₂ Molecule</text>
        <text x="81" y="209" textAnchor="middle" fill={t.muted} fontSize="10" fontFamily="monospace">Linear Compound</text>

        <rect x="166" y="126" width="146" height="92" rx="8" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="1.4" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const isNa = (r + c) % 2 === 0;
            return <circle key={`mlat${r}${c}`} cx={216 + c * 22} cy={140 + r * 18} r={isNa ? 6 : 8} fill={isNa ? t.accentAmber : t.accentEmerald} />;
          })
        )}
        <text x="239" y="196" textAnchor="middle" fill={t.accentAmber} fontSize="11.5" fontWeight="bold" fontFamily="monospace">NaCl Lattice</text>
        <text x="239" y="210" textAnchor="middle" fill={t.muted} fontSize="10" fontFamily="monospace">1:1 Formula Unit</text>
      </svg>

      {/* Desktop 4x1 row */}
      <svg viewBox="0 0 420 135" className="hidden sm:block h-auto w-full" role="img" aria-label="Comparing molecular O2, H2O, CO2 with ionic lattice NaCl">
        <text x="210" y="14" textAnchor="middle" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">Discrete Molecules vs. Extended Ionic Lattice (Formula Units)</text>

        <rect x="12" y="22" width="84" height="96" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="42" cy="64" r="11" fill={t.accentRose} />
        <circle cx="64" cy="64" r="11" fill={t.accentRose} />
        <text x="54" y="98" textAnchor="middle" fill={t.text} fontSize="10" fontWeight="bold" fontFamily="monospace">O₂ Molecule</text>
        <text x="54" y="110" textAnchor="middle" fill={t.muted} fontSize="8.5" fontFamily="monospace">Element (2)</text>

        <rect x="106" y="22" width="88" height="96" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="150" cy="54" r="11" fill={t.accentRose} />
        <circle cx="134" cy="72" r="7" fill={t.accentCyan} />
        <circle cx="166" cy="72" r="7" fill={t.accentCyan} />
        <text x="150" y="98" textAnchor="middle" fill={t.text} fontSize="10" fontWeight="bold" fontFamily="monospace">H₂O Molecule</text>
        <text x="150" y="110" textAnchor="middle" fill={t.muted} fontSize="8.5" fontFamily="monospace">Bent Compound</text>

        <rect x="204" y="22" width="92" height="96" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="250" cy="64" r="10" fill={t.muted} />
        <circle cx="228" cy="64" r="10" fill={t.accentRose} />
        <circle cx="272" cy="64" r="10" fill={t.accentRose} />
        <text x="250" y="98" textAnchor="middle" fill={t.text} fontSize="10" fontWeight="bold" fontFamily="monospace">CO₂ Molecule</text>
        <text x="250" y="110" textAnchor="middle" fill={t.muted} fontSize="8.5" fontFamily="monospace">Linear (1:2)</text>

        <rect x="306" y="22" width="102" height="96" rx="8" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="1.3" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const isNa = (r + c) % 2 === 0;
            return <circle key={`${r}${c}`} cx={332 + c * 22} cy={42 + r * 20} r={isNa ? 6.5 : 8.5} fill={isNa ? t.accentAmber : t.accentEmerald} />;
          })
        )}
        <text x="357" y="98" textAnchor="middle" fill={t.accentAmber} fontSize="10" fontWeight="bold" fontFamily="monospace">NaCl Lattice</text>
        <text x="357" y="110" textAnchor="middle" fill={t.muted} fontSize="8.5" fontFamily="monospace">1:1 Formula Unit</text>
      </svg>
    </>
  );
};

export const AtomicityGallerySVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <>
      {/* 3x2 Mobile Grid */}
      <svg viewBox="0 0 320 198" className="block sm:hidden h-auto w-full" role="img" aria-label="Molecular atomicity examples: He, N2, O3, P4, S8, CH4">
        <text x="160" y="16" textAnchor="middle" fill={t.accentAmber} fontSize="11.5" fontWeight="bold" fontFamily="monospace">Molecular Atomicity Spectrum</text>

        <rect x="8" y="26" width="96" height="76" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="56" cy="56" r="11" fill={t.accentCyan} />
        <text x="56" y="92" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">He (1)</text>

        <rect x="112" y="26" width="96" height="76" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="150" cy="56" r="10" fill={t.accentCyan} />
        <circle cx="170" cy="56" r="10" fill={t.accentCyan} />
        <text x="160" y="92" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">N₂ (2)</text>

        <rect x="216" y="26" width="96" height="76" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="248" cy="64" r="9" fill={t.accentRose} />
        <circle cx="264" cy="46" r="9" fill={t.accentRose} />
        <circle cx="280" cy="64" r="9" fill={t.accentRose} />
        <text x="264" y="92" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">O₃ (3)</text>

        <rect x="8" y="110" width="96" height="80" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <line x1="40" y1="158" x2="72" y2="158" stroke={t.accentAmber} strokeWidth="1.5" />
        <line x1="40" y1="158" x2="56" y2="130" stroke={t.accentAmber} strokeWidth="1.5" />
        <line x1="72" y1="158" x2="56" y2="130" stroke={t.accentAmber} strokeWidth="1.5" />
        <circle cx="56" cy="130" r="6.5" fill={t.accentAmber} />
        <circle cx="40" cy="158" r="6.5" fill={t.accentAmber} />
        <circle cx="72" cy="158" r="6.5" fill={t.accentAmber} />
        <circle cx="56" cy="148" r="5.5" fill={t.accentAmber} fillOpacity="0.7" />
        <text x="56" y="181" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">P₄ (4)</text>

        <rect x="112" y="110" width="96" height="80" rx="8" fill={t.cardBg} stroke={t.stroke} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const ang = (i * Math.PI) / 4;
          const x = 160 + 24 * Math.cos(ang);
          const y = 144 + (i % 2 === 0 ? 12 : 18) * Math.sin(ang);
          return <circle key={`ms8${i}`} cx={x} cy={y} r="5.5" fill="#facc15" stroke={t.bg} strokeWidth="0.9" />;
        })}
        <text x="160" y="181" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">S₈ (8)</text>

        <rect x="216" y="110" width="96" height="80" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <circle cx="264" cy="146" r="8.5" fill={t.muted} />
        <circle cx="264" cy="128" r="5" fill={t.accentEmerald} />
        <circle cx="264" cy="164" r="5" fill={t.accentEmerald} />
        <circle cx="246" cy="146" r="5" fill={t.accentEmerald} />
        <circle cx="282" cy="146" r="5" fill={t.accentEmerald} />
        <text x="264" y="181" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">CH₄ (5)</text>
      </svg>

      {/* Desktop single strip */}
      <svg viewBox="0 0 420 112" className="hidden sm:block h-auto w-full" role="img" aria-label="Molecular atomicity examples: He, N2, O3, P4, S8, CH4">
        <text x="210" y="15" textAnchor="middle" fill={t.accentAmber} fontSize="10.5" fontWeight="bold" fontFamily="monospace">Molecular Atomicity Spectrum (Discrete Covalent Entities)</text>
        <circle cx="38" cy="56" r="10" fill={t.accentCyan} />
        <text x="38" y="94" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">He (1)</text>
        <circle cx="96" cy="56" r="9" fill={t.accentCyan} />
        <circle cx="114" cy="56" r="9" fill={t.accentCyan} />
        <text x="105" y="94" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">N₂ (2)</text>
        <circle cx="160" cy="64" r="8" fill={t.accentRose} />
        <circle cx="174" cy="48" r="8" fill={t.accentRose} />
        <circle cx="188" cy="64" r="8" fill={t.accentRose} />
        <text x="174" y="94" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">O₃ (3)</text>
        <line x1="230" y1="68" x2="258" y2="68" stroke={t.accentAmber} strokeWidth="1.3" />
        <line x1="230" y1="68" x2="244" y2="44" stroke={t.accentAmber} strokeWidth="1.3" />
        <line x1="258" y1="68" x2="244" y2="44" stroke={t.accentAmber} strokeWidth="1.3" />
        <line x1="244" y1="44" x2="244" y2="60" stroke={t.accentAmber} strokeWidth="1.3" />
        <circle cx="244" cy="44" r="6" fill={t.accentAmber} />
        <circle cx="230" cy="68" r="6" fill={t.accentAmber} />
        <circle cx="258" cy="68" r="6" fill={t.accentAmber} />
        <circle cx="244" cy="60" r="5" fill={t.accentAmber} fillOpacity="0.7" />
        <text x="244" y="94" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">P₄ (4)</text>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const ang = (i * Math.PI) / 4;
          const x = 324 + 22 * Math.cos(ang);
          const y = 58 + (i % 2 === 0 ? 11 : 17) * Math.sin(ang);
          return <circle key={i} cx={x} cy={y} r="5" fill="#facc15" stroke={t.bg} strokeWidth="0.8" />;
        })}
        <text x="324" y="94" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">S₈ (8)</text>
        <circle cx="386" cy="58" r="7.5" fill={t.muted} />
        <circle cx="386" cy="42" r="4.5" fill={t.accentEmerald} />
        <circle cx="386" cy="74" r="4.5" fill={t.accentEmerald} />
        <circle cx="370" cy="58" r="4.5" fill={t.accentEmerald} />
        <circle cx="402" cy="58" r="4.5" fill={t.accentEmerald} />
        <text x="386" y="94" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">CH₄ (5)</text>
      </svg>
    </>
  );
};

export const LawConservationAndProportionsSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <>
      <svg viewBox="0 0 320 222" className="block sm:hidden h-auto w-full" role="img" aria-label="Lavoisier Conservation of Mass and Multiple Proportions">
        <rect x="6" y="6" width="308" height="100" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="160" y="24" textAnchor="middle" fill={t.accentEmerald} fontSize="11.5" fontWeight="bold" fontFamily="monospace">Closed-System Mass Conservation</text>
        <line x1="48" y1="80" x2="272" y2="80" stroke={t.accentEmerald} strokeWidth="2.5" />
        <polygon points="160,80 150,96 170,96" fill={t.accentEmerald} />
        <text x="92" y="48" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">12 g C + 32 g O₂</text>
        <text x="92" y="66" textAnchor="middle" fill={t.accentCyan} fontSize="12" fontWeight="bold" fontFamily="monospace">= 44.0 g</text>
        <text x="228" y="48" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">CO₂(g) Product</text>
        <text x="228" y="66" textAnchor="middle" fill={t.accentEmerald} fontSize="12" fontWeight="bold" fontFamily="monospace">= 44.0 g</text>

        <rect x="6" y="114" width="308" height="102" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="160" y="133" textAnchor="middle" fill={t.accentAmber} fontSize="11.5" fontWeight="bold" fontFamily="monospace">Multiple Proportions (Per 12 g C)</text>
        <text x="20" y="159" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">CO:</text>
        <rect x="64" y="146" width="58" height="18" rx="3" fill={t.muted} />
        <text x="93" y="159" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">12g C</text>
        <rect x="126" y="146" width="60" height="18" rx="3" fill={t.accentRose} />
        <text x="156" y="159" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">16g O</text>

        <text x="20" y="187" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">CO₂:</text>
        <rect x="64" y="174" width="58" height="18" rx="3" fill={t.muted} />
        <text x="93" y="187" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">12g C</text>
        <rect x="126" y="174" width="120" height="18" rx="3" fill={t.accentRose} />
        <text x="186" y="187" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">32g O</text>
        <text x="160" y="209" textAnchor="middle" fill={t.accentAmber} fontSize="11" fontWeight="bold" fontFamily="monospace">Oxygen Ratio = 16 : 32 = 1 : 2</text>
      </svg>

      <svg viewBox="0 0 420 130" className="hidden sm:block h-auto w-full" role="img" aria-label="Lavoisier Conservation of Mass and Multiple Proportions">
        <rect x="10" y="14" width="194" height="106" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="107" y="29" textAnchor="middle" fill={t.accentEmerald} fontSize="9.5" fontWeight="bold" fontFamily="monospace">Closed-System Mass Conservation</text>
        <line x1="42" y1="88" x2="172" y2="88" stroke={t.accentEmerald} strokeWidth="2.5" />
        <polygon points="107,88 99,106 115,106" fill={t.accentEmerald} />
        <text x="64" y="54" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">12 g C + 32 g O₂</text>
        <text x="64" y="70" textAnchor="middle" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">= 44.0 g</text>
        <text x="148" y="54" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">CO₂(g) Product</text>
        <text x="148" y="70" textAnchor="middle" fill={t.accentEmerald} fontSize="10.5" fontWeight="bold" fontFamily="monospace">= 44.0 g</text>
        <text x="107" y="116" textAnchor="middle" fill={t.muted} fontSize="8" fontFamily="monospace">Total atoms and mass conserved</text>

        <rect x="214" y="14" width="196" height="106" rx="8" fill={t.cardBg} stroke={t.stroke} />
        <text x="312" y="29" textAnchor="middle" fill={t.accentAmber} fontSize="9.5" fontWeight="bold" fontFamily="monospace">Multiple Proportions (Per 12 g C)</text>
        <text x="228" y="52" fill={t.text} fontSize="9" fontWeight="bold" fontFamily="monospace">CO:</text>
        <rect x="256" y="42" width="44" height="14" rx="2" fill={t.muted} />
        <text x="278" y="52" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">12g C</text>
        <rect x="302" y="42" width="46" height="14" rx="2" fill={t.accentRose} />
        <text x="325" y="52" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">16g O</text>

        <text x="228" y="78" fill={t.text} fontSize="9" fontWeight="bold" fontFamily="monospace">CO₂:</text>
        <rect x="256" y="68" width="44" height="14" rx="2" fill={t.muted} />
        <text x="278" y="78" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">12g C</text>
        <rect x="302" y="68" width="92" height="14" rx="2" fill={t.accentRose} />
        <text x="348" y="78" textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace">32g O</text>
        <text x="312" y="106" textAnchor="middle" fill={t.accentAmber} fontSize="9.5" fontWeight="bold" fontFamily="monospace">Oxygen Ratio = 16 : 32 = 1 : 2</text>
      </svg>
    </>
  );
};

export const Carbon12ScaleSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <svg viewBox="0 0 360 124" className="block h-auto w-full" role="img" aria-label="Carbon-12 atomic mass scale definition">
      <text x="180" y="16" textAnchor="middle" fill={t.accentAmber} fontSize="11.5" fontWeight="bold" fontFamily="monospace">
        Carbon-12 Scale: 1 u = 1/12 Mass of ¹²C
      </text>
      <text x="12" y="46" fill={t.text} fontSize="11" fontWeight="bold" fontFamily="monospace">1 ¹²C = 12 u:</text>
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={i}
          x={106 + i * 20}
          y="31"
          width="18"
          height="22"
          rx="3"
          fill={i === 0 ? t.accentAmber : t.accentCyan}
          fillOpacity={i === 0 ? 0.92 : 0.32}
          stroke={t.accentCyan}
        />
      ))}
      <text x="115" y="46" textAnchor="middle" fill="#000" fontSize="9" fontWeight="bold" fontFamily="monospace">1u</text>

      <text x="180" y="79" textAnchor="middle" fill={t.text} fontSize="11" fontFamily="monospace">
        1 u ≈ 1.66054 × 10⁻²⁷ kg ≈ 1 / N_A g
      </text>
      <text x="180" y="103" textAnchor="middle" fill={t.accentEmerald} fontSize="11" fontWeight="bold" fontFamily="monospace">
        Entity Mass (u) = Numeric Value of M (g/mol)
      </text>
    </svg>
  );
};

export const UniversalMoleTriangleSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <svg viewBox="0 0 380 195" className="block h-auto w-full" role="img" aria-label="Universal mole conversion triangle">
      <defs>
        <marker id="m-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={t.accentCyan} />
        </marker>
      </defs>

      <rect x="125" y="74" width="130" height="46" rx="10" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="2.2" />
      <text x="190" y="95" textAnchor="middle" fill={t.accentAmber} fontSize="13.5" fontWeight="bold" fontFamily="monospace">MOLES (n)</text>
      <text x="190" y="111" textAnchor="middle" fill={t.muted} fontSize="10" fontFamily="monospace">SI Hub (mol)</text>

      <rect x="125" y="10" width="130" height="36" rx="8" fill={t.cardBg} stroke={t.accentCyan} strokeWidth="1.6" />
      <text x="190" y="32" textAnchor="middle" fill={t.text} fontSize="12" fontWeight="bold" fontFamily="monospace">MASS m (g)</text>

      <rect x="8" y="144" width="160" height="42" rx="8" fill={t.cardBg} stroke={t.accentEmerald} strokeWidth="1.6" />
      <text x="88" y="163" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">ENTITIES N</text>
      <text x="88" y="178" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">Atoms / Molecules / Ions</text>

      <rect x="212" y="144" width="160" height="42" rx="8" fill={t.cardBg} stroke={t.accentRose} strokeWidth="1.6" />
      <text x="292" y="163" textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">GAS VOL V (L)</text>
      <text x="292" y="178" textAnchor="middle" fill={t.muted} fontSize="9.5" fontFamily="monospace">Ideal Gas: V_m = RT/P</text>

      <line x1="174" y1="47" x2="174" y2="72" stroke={t.accentCyan} strokeWidth="1.7" markerEnd="url(#m-arr)" />
      <text x="167" y="64" textAnchor="end" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">÷ M</text>
      <line x1="206" y1="72" x2="206" y2="47" stroke={t.accentCyan} strokeWidth="1.7" markerEnd="url(#m-arr)" />
      <text x="213" y="64" fill={t.accentAmber} fontSize="10.5" fontWeight="bold" fontFamily="monospace">× M</text>

      <line x1="142" y1="120" x2="98" y2="142" stroke={t.accentEmerald} strokeWidth="1.7" markerEnd="url(#m-arr)" />
      <text x="95" y="128" fill={t.accentEmerald} fontSize="10.5" fontWeight="bold" fontFamily="monospace">× N_A</text>
      <line x1="116" y1="145" x2="160" y2="122" stroke={t.accentEmerald} strokeWidth="1.7" markerEnd="url(#m-arr)" />
      <text x="148" y="139" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">÷ N_A</text>

      <line x1="238" y1="120" x2="282" y2="142" stroke={t.accentRose} strokeWidth="1.7" markerEnd="url(#m-arr)" />
      <text x="268" y="128" fill={t.accentRose} fontSize="10.5" fontWeight="bold" fontFamily="monospace">× V_m</text>
      <line x1="264" y1="145" x2="220" y2="122" stroke={t.accentRose} strokeWidth="1.7" markerEnd="url(#m-arr)" />
      <text x="232" y="139" fill={t.accentCyan} fontSize="10.5" fontWeight="bold" fontFamily="monospace">÷ V_m</text>
    </svg>
  );
};

export const EmpiricalAlgorithmFlowchartSVG: React.FC = () => {
  const t = useSvgTheme();
  const boxes = [
    { label: '1. % → Mass', sub: 'Assume 100 g' },
    { label: '2. ÷ Atomic Mass', sub: 'Find moles n_i' },
    { label: '3. ÷ min(n_i)', sub: 'Clear fractions' },
    { label: '4. Mol. Formula', sub: 'k = M_M / M_E' },
  ];
  return (
    <>
      <svg viewBox="0 0 320 132" className="block sm:hidden h-auto w-full" role="img" aria-label="Empirical and molecular formula derivation flowchart">
        {[
          { x: 10, y: 10, b: boxes[0], idx: 0 },
          { x: 168, y: 10, b: boxes[1], idx: 1 },
          { x: 168, y: 74, b: boxes[2], idx: 2 },
          { x: 10, y: 74, b: boxes[3], idx: 3 },
        ].map((item) => (
          <g key={item.idx}>
            <rect x={item.x} y={item.y} width="142" height="48" rx="8" fill={t.cardBg} stroke={item.idx === 3 ? t.accentEmerald : t.accentCyan} strokeWidth="1.5" />
            <text x={item.x + 71} y={item.y + 21} textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="bold" fontFamily="monospace">{item.b.label}</text>
            <text x={item.x + 71} y={item.y + 38} textAnchor="middle" fill={t.accentAmber} fontSize="10.5" fontFamily="monospace">{item.b.sub}</text>
          </g>
        ))}
        <path d="M 153 34 L 166 34" stroke={t.accentAmber} strokeWidth="2.2" />
        <path d="M 239 59 L 239 72" stroke={t.accentAmber} strokeWidth="2.2" />
        <path d="M 166 98 L 153 98" stroke={t.accentAmber} strokeWidth="2.2" />
      </svg>

      <svg viewBox="0 0 420 76" className="hidden sm:block h-auto w-full" role="img" aria-label="Empirical and molecular formula derivation flowchart">
        {boxes.map((b, i) => {
          const x = 10 + i * 102;
          return (
            <g key={i}>
              <rect x={x} y="14" width="92" height="48" rx="8" fill={t.cardBg} stroke={i === 3 ? t.accentEmerald : t.accentCyan} strokeWidth="1.5" />
              <text x={x + 46} y="33" textAnchor="middle" fill={t.text} fontSize="9.5" fontWeight="bold" fontFamily="monospace">{b.label}</text>
              <text x={x + 46} y="50" textAnchor="middle" fill={t.accentAmber} fontSize="8.8" fontFamily="monospace">{b.sub}</text>
              {i < boxes.length - 1 && (
                <path d={`M ${x + 93} 38 L ${x + 101} 38`} stroke={t.accentAmber} strokeWidth="2" />
              )}
            </g>
          );
        })}
      </svg>
    </>
  );
};

export const CoeffVsSubscriptAndStoichSVG: React.FC = () => {
  const t = useSvgTheme();
  return (
    <>
      <svg viewBox="0 0 320 206" className="block sm:hidden h-auto w-full" role="img" aria-label="Coefficients vs subscripts and 4-stage stoichiometry bridge">
        <rect x="8" y="6" width="304" height="44" rx="8" fill={t.cardBg} stroke={t.accentEmerald} strokeWidth="1.4" />
        <text x="160" y="24" textAnchor="middle" fill={t.accentEmerald} fontSize="11.5" fontWeight="bold" fontFamily="monospace">2 H₂O  =  2 Water Molecules</text>
        <text x="160" y="41" textAnchor="middle" fill={t.muted} fontSize="10.5" fontFamily="monospace">Coefficient scales QUANTITY (4 H, 2 O)</text>

        <rect x="8" y="56" width="304" height="44" rx="8" fill={t.cardBg} stroke={t.accentRose} strokeWidth="1.4" />
        <text x="160" y="74" textAnchor="middle" fill={t.accentRose} fontSize="11.5" fontWeight="bold" fontFamily="monospace">H₂O₂  ≠  H₂O (Identity Changed!)</text>
        <text x="160" y="91" textAnchor="middle" fill={t.muted} fontSize="10.5" fontFamily="monospace">Subscript defines MOLECULAR IDENTITY</text>

        <text x="160" y="117" textAnchor="middle" fill={t.accentCyan} fontSize="11.5" fontWeight="bold" fontFamily="monospace">4-Step Stoichiometry Bridge</text>
        {[
          { x: 8, y: 126, s: '1. Balance Eq.' },
          { x: 164, y: 126, s: '2. Qty → Moles' },
          { x: 164, y: 166, s: '3. × ν_req / ν_giv' },
          { x: 8, y: 166, s: '4. Moles → g / L / N' },
        ].map((step, idx) => (
          <g key={idx}>
            <rect x={step.x} y={step.y} width="148" height="32" rx="6" fill={t.cardBg} stroke={t.accentAmber} strokeWidth="1.3" />
            <text x={step.x + 74} y={step.y + 20} textAnchor="middle" fill={t.text} fontSize="11" fontWeight="bold" fontFamily="monospace">{step.s}</text>
          </g>
        ))}
      </svg>

      <svg viewBox="0 0 420 122" className="hidden sm:block h-auto w-full" role="img" aria-label="Coefficients vs subscripts and 4-stage stoichiometry bridge">
        <rect x="10" y="10" width="194" height="46" rx="8" fill={t.cardBg} stroke={t.accentEmerald} />
        <text x="107" y="27" textAnchor="middle" fill={t.accentEmerald} fontSize="10" fontWeight="bold" fontFamily="monospace">2 H₂O  =  2 Water Molecules</text>
        <text x="107" y="44" textAnchor="middle" fill={t.muted} fontSize="8.8" fontFamily="monospace">Coefficient adjusts QUANTITY</text>

        <rect x="216" y="10" width="194" height="46" rx="8" fill={t.cardBg} stroke={t.accentRose} />
        <text x="313" y="27" textAnchor="middle" fill={t.accentRose} fontSize="10" fontWeight="bold" fontFamily="monospace">H₂O₂  ≠  H₂O (Identity Changed!)</text>
        <text x="313" y="44" textAnchor="middle" fill={t.muted} fontSize="8.8" fontFamily="monospace">Subscript defines IDENTITY</text>

        <text x="210" y="72" textAnchor="middle" fill={t.accentCyan} fontSize="9.5" fontWeight="bold" fontFamily="monospace">Universal 4-Step Stoichiometry Workflow</text>
        {[
          { x: 10, s: 'Balance Eq.' },
          { x: 112, s: 'Qty → Moles' },
          { x: 214, s: '× ν_req / ν_giv' },
          { x: 316, s: 'Moles → g / L / N' },
        ].map((step, idx) => (
          <g key={idx}>
            <rect x={step.x} y="80" width="92" height="32" rx="6" fill={t.cardBg} stroke={t.accentAmber} />
            <text x={step.x + 46} y="100" textAnchor="middle" fill={t.text} fontSize="9" fontWeight="bold" fontFamily="monospace">{step.s}</text>
            {idx < 3 && <line x1={step.x + 93} y1="96" x2={step.x + 101} y2="96" stroke={t.accentCyan} strokeWidth="1.8" />}
          </g>
        ))}
      </svg>
    </>
  );
};
