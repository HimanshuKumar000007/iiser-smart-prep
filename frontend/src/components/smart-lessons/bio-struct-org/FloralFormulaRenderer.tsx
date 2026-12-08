import React from 'react';
import type { FloralFormulaSpec } from './bioStructData';

// Re-export Biology Ch 1's shared reusable components cleanly so Ch 2 avoids duplication
export {
  ScientificName,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  BiologicalProcessStepper,
  BiologicalComparisonTable,
} from '../bio-diversity/bioComponents';
export type { AnatomyHotspot, ProcessStage } from '../bio-diversity/bioComponents';

/**
 * Renders an exact, typographically valid botanical floral formula:
 * - Superior ovary: horizontal bar UNDER G (`border-b-2 border-amber-300`)
 * - Inferior ovary: horizontal bar OVER G (`border-t-2 border-rose-300`)
 * - Half-inferior ovary: horizontal bar across/beside middle marker
 * - Inter-whorl adhesion (epipetalous C—A or epiphyllous P—A): overhead SVG arc connecting the two tokens!
 */
export const FloralFormulaRenderer: React.FC<{ spec: FloralFormulaSpec }> = ({ spec }) => {
  const ovarySymbol = (
    <span
      className={`inline-block px-0.5 leading-tight ${
        spec.ovaryPosition === 'superior'
          ? 'border-b-2 border-amber-300 text-amber-200'
          : spec.ovaryPosition === 'inferior'
          ? 'border-t-2 border-rose-300 text-rose-200'
          : 'underline decoration-dashed text-cyan-200'
      }`}
      title={`Ovary position: ${spec.ovaryPosition}`}
    >
      G<sub>{spec.carpelText}</sub>
    </span>
  );

  const symSymbol = spec.symmetry === 'Asymmetric' ? '⊘' : spec.symmetry;

  return (
    <div className="inline-flex flex-wrap items-center gap-2 font-mono text-base sm:text-xl font-bold text-white bg-[#060916] border border-cyan-500/30 rounded-xl px-4 py-3">
      <span className="text-slate-300">{spec.bract}</span>
      <span className="text-cyan-300">{symSymbol}</span>
      <span className="text-emerald-300">{spec.sexuality}</span>

      {spec.usePerianth ? (
        <span className="relative inline-flex items-baseline gap-2">
          {spec.adhesion === 'P-A' && (
            <svg
              viewBox="0 0 80 12"
              className="absolute -top-2.5 left-1 right-1 w-[calc(100%-8px)] h-3 pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M4 11 Q40 1 76 11" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
            </svg>
          )}
          <span className="text-pink-300">
            P<sub>{spec.perianthText || '3+3'}</sub>
          </span>
          <span className="text-amber-300">
            A<sub>{spec.androeciumText}</sub>
          </span>
        </span>
      ) : (
        <span className="inline-flex items-baseline gap-2">
          <span className="text-green-300">
            K<sub>{spec.calyxText}</sub>
          </span>
          <span className="relative inline-flex items-baseline gap-2">
            {spec.adhesion === 'C-A' && (
              <svg
                viewBox="0 0 80 12"
                className="absolute -top-2.5 left-1 right-1 w-[calc(100%-8px)] h-3 pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M4 11 Q40 1 76 11" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
              </svg>
            )}
            <span className="text-pink-300">
              C<sub>{spec.corollaText}</sub>
            </span>
            <span className="text-amber-300">
              A<sub>{spec.androeciumText}</sub>
            </span>
          </span>
        </span>
      )}

      {ovarySymbol}
    </div>
  );
};

/**
 * Schematic Floral Diagram SVG generator from structured FloralFormulaSpec.
 * Shows: Mother axis dot at top, Calyx/Perianth outer arcs, Corolla inner arcs,
 * Stamen dots (fused ring, 9+1 diadelphous, epipetalous radial bridge), and central Ovary locules/placentation.
 */
export const FloralDiagramSvg: React.FC<{ spec: FloralFormulaSpec }> = ({ spec }) => {
  const countFromText = (txt: string, fallback: number) => {
    const nums = txt.match(/\d+/g);
    if (!nums) return fallback;
    return Math.min(12, nums.reduce((a, b) => a + parseInt(b, 10), 0));
  };

  const sepalN = spec.usePerianth ? 6 : countFromText(spec.calyxText, 5);
  const petalN = spec.usePerianth ? 0 : countFromText(spec.corollaText, 5);
  const stamenN = countFromText(spec.androeciumText, 5);
  const carpelN = Math.min(5, countFromText(spec.carpelText, 2));

  const ringPoints = (r: number, count: number, offsetDeg = -90) =>
    Array.from({ length: count }, (_, i) => {
      const rad = ((offsetDeg + (360 / count) * i) * Math.PI) / 180;
      return { x: 140 + r * Math.cos(rad), y: 135 + r * Math.sin(rad), deg: offsetDeg + (360 / count) * i };
    });

  const sepals = ringPoints(96, sepalN);
  const petals = ringPoints(72, petalN || 0, sepalN === 4 ? -45 : -90 + 180 / Math.max(1, petalN));
  const stamens = ringPoints(48, stamenN, spec.usePerianth ? -90 : -90);

  return (
    <svg viewBox="0 0 280 270" className="w-full max-w-[270px] h-auto mx-auto block" role="img" aria-label={`Schematic floral diagram for ${spec.presetName}`}>
      <rect width="280" height="270" rx="16" fill="#050814" />
      {/* Mother axis dot at 12 o'clock */}
      <circle cx="140" cy="20" r="6" fill="#e2e8f0" />
      <text x="152" y="23" fill="#94a3b8" fontSize="9">Mother Axis</text>

      {/* Outer Calyx / Perianth */}
      {sepals.map((pt, i) => (
        <circle
          key={`s-${i}`}
          cx={pt.x}
          cy={pt.y}
          r="9"
          fill="#16a34a"
          fillOpacity="0.28"
          stroke={spec.usePerianth ? '#ec4899' : '#4ade80'}
          strokeWidth="2.5"
        />
      ))}
      {(spec.calyxText.includes('(') || (spec.usePerianth && spec.perianthText.includes('('))) && (
        <circle cx="140" cy="135" r="96" fill="none" stroke="#4ade80" strokeOpacity="0.45" strokeDasharray="4 4" />
      )}

      {/* Corolla */}
      {petals.map((pt, i) => (
        <ellipse
          key={`p-${i}`}
          cx={pt.x}
          cy={pt.y}
          rx={spec.symmetry === '%' && i === 0 ? 15 : 10}
          ry="7"
          transform={`rotate(${pt.deg + 90} ${pt.x} ${pt.y})`}
          fill="#ec4899"
          fillOpacity="0.35"
          stroke="#f472b6"
          strokeWidth="2"
        />
      ))}
      {spec.corollaText.includes('(') && !spec.usePerianth && (
        <circle cx="140" cy="135" r="72" fill="none" stroke="#f472b6" strokeOpacity="0.45" strokeDasharray="4 4" />
      )}

      {/* Stamens (+ optional adhesion radial lines) */}
      {stamens.map((pt, i) => (
        <g key={`a-${i}`}>
          {(spec.adhesion === 'C-A' || spec.adhesion === 'P-A') && (
            <line
              x1={pt.x}
              y1={pt.y}
              x2={140 + (spec.usePerianth ? 90 : 68) * Math.cos(((pt.deg) * Math.PI) / 180)}
              y2={135 + (spec.usePerianth ? 90 : 68) * Math.sin(((pt.deg) * Math.PI) / 180)}
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
          )}
          <circle cx={pt.x} cy={pt.y} r="4.5" fill="#fbbf24" />
        </g>
      ))}

      {/* Central Gynoecium (Placentation cross-section) */}
      <circle cx="140" cy="135" r="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
      {spec.placentation === 'Axile' && (
        <>
          <line x1="140" y1="111" x2="140" y2="159" stroke="#f59e0b" strokeWidth="1.5" />
          {carpelN >= 3 && <line x1="119" y1="147" x2="161" y2="123" stroke="#f59e0b" strokeWidth="1.5" />}
          <circle cx="133" cy="130" r="3" fill="#38bdf8" />
          <circle cx="147" cy="140" r="3" fill="#38bdf8" />
        </>
      )}
      {spec.placentation === 'Marginal' && <circle cx="152" cy="135" r="4" fill="#38bdf8" />}
      {spec.placentation === 'Parietal' && (
        <>
          <line x1="140" y1="112" x2="140" y2="158" stroke="#f59e0b" strokeDasharray="3 2" strokeWidth="1.5" />
          <circle cx="120" cy="135" r="3.5" fill="#38bdf8" />
          <circle cx="160" cy="135" r="3.5" fill="#38bdf8" />
        </>
      )}
      {spec.placentation === 'Free-central' && (
        <>
          <circle cx="140" cy="135" r="6" fill="#f59e0b" />
          <circle cx="132" cy="135" r="2.5" fill="#38bdf8" />
          <circle cx="148" cy="135" r="2.5" fill="#38bdf8" />
        </>
      )}
      {spec.placentation === 'Basal' && <circle cx="140" cy="148" r="5" fill="#38bdf8" />}

      {/* Bract / Bracteate arc at bottom */}
      {spec.bract === 'Br' && (
        <path d="M110 245 Q140 262 170 245" fill="none" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" />
      )}
    </svg>
  );
};
