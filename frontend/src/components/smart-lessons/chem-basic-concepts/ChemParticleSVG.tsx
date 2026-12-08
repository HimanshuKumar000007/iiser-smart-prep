import React from 'react';
import { ELEMENTS_DATA } from './chemEngine';

interface MatterStateParticleSVGProps {
  stateKind: 'solid' | 'liquid' | 'gas';
  showMotion?: boolean;
  showLabels?: boolean;
}

/**
 * Renders Solid, Liquid, and Gas particulate states using IDENTICAL particle radius
 * (teaching that phase change alters spacing and motion, NEVER particle size!).
 */
export const MatterStateParticleSVG: React.FC<MatterStateParticleSVGProps> = ({
  stateKind,
  showMotion = true,
  showLabels = true,
}) => {
  const W = 320;
  const H = 180;
  const R = 10; // Constant particle radius across ALL physical states!

  const solidCoords = Array.from({ length: 16 }, (_, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    return { x: 112 + col * 24, y: 74 + row * 24 };
  });

  const liquidCoords = [
    { x: 64, y: 148 }, { x: 92, y: 150 }, { x: 120, y: 145 }, { x: 148, y: 152 },
    { x: 176, y: 146 }, { x: 204, y: 150 }, { x: 232, y: 147 }, { x: 258, y: 150 },
    { x: 76, y: 122 }, { x: 108, y: 118 }, { x: 136, y: 125 }, { x: 168, y: 119 },
    { x: 196, y: 124 }, { x: 226, y: 120 }, { x: 250, y: 125 }, { x: 154, y: 98 },
  ];

  const gasCoords = [
    { x: 56, y: 42 }, { x: 142, y: 36 }, { x: 248, y: 48 }, { x: 88, y: 88 },
    { x: 192, y: 76 }, { x: 274, y: 102 }, { x: 62, y: 138 }, { x: 160, y: 142 },
    { x: 242, y: 150 },
  ];

  const activeCoords = stateKind === 'solid' ? solidCoords : stateKind === 'liquid' ? liquidCoords : gasCoords;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050814] p-3 space-y-1.5">
      <div className="flex justify-between text-[10px] font-mono text-slate-400">
        <span>Schematic Particle State ({stateKind.toUpperCase()})</span>
        <span>Particle radius preserved</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Particle model of ${stateKind}`} className="w-full h-auto block">
        <rect x={28} y={14} width={264} height={154} rx={12} fill="#070B18" stroke="rgba(148,163,184,0.35)" strokeWidth={1.5} />

        {activeCoords.map((pt, idx) => (
          <g key={idx}>
            {showMotion && stateKind === 'gas' && (
              <line x1={pt.x} y1={pt.y} x2={pt.x + (idx % 2 === 0 ? 18 : -16)} y2={pt.y + (idx % 3 === 0 ? 12 : -14)} stroke="#38bdf8" strokeWidth={1.4} strokeDasharray="2 2" />
            )}
            {showMotion && stateKind === 'liquid' && (
              <path d={`M ${pt.x - 14} ${pt.y - 4} Q ${pt.x - 8} ${pt.y - 10} ${pt.x - 2} ${pt.y - 4}`} fill="none" stroke="#f59e0b" strokeWidth={1.1} />
            )}
            <circle cx={pt.x} cy={pt.y} r={R} fill="#38bdf8" fillOpacity={0.85} stroke="#e0f2fe" strokeWidth={1.3} />
            {showLabels && (
              <text x={pt.x} y={pt.y + 3} textAnchor="middle" fill="#050814" fontSize={8.5} fontWeight="bold" fontFamily="monospace">
                M
              </text>
            )}
          </g>
        ))}

        {showLabels && (
          <text x={160} y={178} textAnchor="middle" fill="#94a3b8" fontSize={8.5} fontFamily="monospace">
            {stateKind === 'solid'
              ? 'Closely packed (vibrational motion)'
              : stateKind === 'liquid'
              ? 'Closely spaced & mobile'
              : 'Widely separated (fast translation)'}
          </text>
        )}
      </svg>
    </div>
  );
};

interface AtomBallSpec {
  symbol: string;
  dx: number;
  dy: number;
  r: number;
}

const SPECIES_LAYOUTS: Record<string, AtomBallSpec[]> = {
  H2: [{ symbol: 'H', dx: -10, dy: 0, r: 9 }, { symbol: 'H', dx: 10, dy: 0, r: 9 }],
  O2: [{ symbol: 'O', dx: -12, dy: 0, r: 12 }, { symbol: 'O', dx: 12, dy: 0, r: 12 }],
  N2: [{ symbol: 'N', dx: -12, dy: 0, r: 11 }, { symbol: 'N', dx: 12, dy: 0, r: 11 }],
  O3: [{ symbol: 'O', dx: -14, dy: 5, r: 11 }, { symbol: 'O', dx: 0, dy: -8, r: 11 }, { symbol: 'O', dx: 14, dy: 5, r: 11 }],
  H2O: [{ symbol: 'O', dx: 0, dy: -4, r: 12 }, { symbol: 'H', dx: -14, dy: 9, r: 8 }, { symbol: 'H', dx: 14, dy: 9, r: 8 }],
  CO2: [{ symbol: 'C', dx: 0, dy: 0, r: 11 }, { symbol: 'O', dx: -20, dy: 0, r: 11 }, { symbol: 'O', dx: 20, dy: 0, r: 11 }],
  NH3: [{ symbol: 'N', dx: 0, dy: -4, r: 12 }, { symbol: 'H', dx: -14, dy: 10, r: 7.5 }, { symbol: 'H', dx: 0, dy: 13, r: 7.5 }, { symbol: 'H', dx: 14, dy: 10, r: 7.5 }],
  CH4: [{ symbol: 'C', dx: 0, dy: 0, r: 11 }, { symbol: 'H', dx: 0, dy: -16, r: 7.5 }, { symbol: 'H', dx: 0, dy: 16, r: 7.5 }, { symbol: 'H', dx: -16, dy: 0, r: 7.5 }, { symbol: 'H', dx: 16, dy: 0, r: 7.5 }],
  NaCl: [{ symbol: 'Na', dx: -12, dy: 0, r: 12 }, { symbol: 'Cl', dx: 12, dy: 0, r: 14 }],
};

export const SpeciesClusterSVG: React.FC<{
  speciesId: string;
  count: number;
  showLabels?: boolean;
}> = ({ speciesId, count, showLabels = true }) => {
  const atoms = SPECIES_LAYOUTS[speciesId] ?? [{ symbol: 'C', dx: 0, dy: 0, r: 12 }];
  const safeCount = Math.max(1, Math.min(4, count));
  const W = 320;
  const H = 120;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050814] p-3 space-y-1.5">
      <div className="flex justify-between text-[10px] font-mono text-slate-400">
        <span>Schematic Particle Entities ({safeCount} × {speciesId})</span>
        <span>Symbols labeled explicitly</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Schematic clusters of ${speciesId}`} className="w-full h-auto block">
        {Array.from({ length: safeCount }).map((_, idx) => {
          const cx = ((idx + 1) * W) / (safeCount + 1);
          const cy = H / 2;
          return (
            <g key={idx}>
              {atoms.map((a, aIdx) => {
                const col = ELEMENTS_DATA[a.symbol]?.color ?? '#94a3b8';
                return (
                  <g key={aIdx}>
                    <circle cx={cx + a.dx} cy={cy + a.dy} r={a.r} fill={col} stroke="#050814" strokeWidth={1.5} />
                    {showLabels && (
                      <text x={cx + a.dx} y={cy + a.dy + 3} textAnchor="middle" fill="#050814" fontSize={8} fontWeight="bold" fontFamily="monospace">
                        {a.symbol}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
