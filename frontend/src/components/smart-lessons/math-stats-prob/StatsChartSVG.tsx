import React from 'react';
import { GroupedComputedRow } from './statsEngine';

interface AlignedDotPlotProps {
  datasets: {
    label: string;
    values: number[];
    color: string;
    mean: number;
    median?: number;
    stdDev?: number;
    showMean?: boolean;
    showMedian?: boolean;
    showStdBand?: boolean;
    showDeviationStems?: boolean;
  }[];
  minDomain?: number;
  maxDomain?: number;
  ariaLabel?: string;
}

/**
 * Renders one or two aligned dot plots on IDENTICAL coordinate axes so visual spread
 * strictly matches mathematical dispersion without scale distortion.
 */
export const AlignedDotPlotSVG: React.FC<AlignedDotPlotProps> = ({
  datasets,
  minDomain,
  maxDomain,
  ariaLabel = 'Aligned statistical dot plot',
}) => {
  const allVals = datasets.flatMap((d) => d.values);
  const rawMin = minDomain ?? (allVals.length ? Math.min(...allVals) : 0);
  const rawMax = maxDomain ?? (allVals.length ? Math.max(...allVals) : 10);
  const pad = Math.max(1, (rawMax - rawMin) * 0.14);
  const xMin = rawMin - pad;
  const xMax = rawMax + pad;

  const W = 540;
  const rowH = 92;
  const H = Math.max(115, datasets.length * rowH + 34);
  const leftPad = 36;
  const rightPad = 24;
  const toX = (x: number) => leftPad + ((x - xMin) / Math.max(1e-6, xMax - xMin)) * (W - leftPad - rightPad);

  // Compute grid ticks
  const span = xMax - xMin;
  const step = span <= 6 ? 1 : span <= 16 ? 2 : span <= 40 ? 5 : 10;
  const ticks: number[] = [];
  for (let gx = Math.ceil(xMin / step) * step; gx <= xMax; gx += step) {
    ticks.push(Number(gx.toFixed(2)));
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050814] overflow-hidden p-2">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel} className="w-full h-auto block">
        {/* Shared Vertical Grid Lines */}
        {ticks.map((t) => (
          <g key={`tk-${t}`}>
            <line x1={toX(t)} y1={10} x2={toX(t)} y2={H - 24} stroke="rgba(148,163,184,0.12)" strokeWidth={1} />
            <text x={toX(t)} y={H - 8} textAnchor="middle" fill="#64748b" fontSize={9.5} fontFamily="monospace">
              {t}
            </text>
          </g>
        ))}

        {datasets.map((ds, dIdx) => {
          const baseY = 66 + dIdx * rowH;
          const counts = new Map<string, number>();

          return (
            <g key={`ds-${dIdx}`}>
              <text x={leftPad} y={baseY - 42} fill={ds.color} fontSize={10.5} fontWeight="bold" fontFamily="monospace">
                {ds.label}
              </text>

              {/* x̄ ± σ span highlight */}
              {ds.showStdBand && ds.stdDev !== undefined && (
                <rect
                  x={toX(ds.mean - ds.stdDev)}
                  y={baseY - 30}
                  width={Math.max(2, toX(ds.mean + ds.stdDev) - toX(ds.mean - ds.stdDev))}
                  height={32}
                  rx={4}
                  fill={ds.color}
                  fillOpacity={0.12}
                  stroke={ds.color}
                  strokeOpacity={0.35}
                  strokeDasharray="3 3"
                />
              )}

              {/* Axis baseline */}
              <line x1={leftPad} y1={baseY} x2={W - rightPad} y2={baseY} stroke="rgba(148,163,184,0.35)" strokeWidth={1.3} />

              {/* Deviation Stems from Mean */}
              {ds.showDeviationStems &&
                ds.values.map((v, i) => (
                  <line
                    key={`stem-${i}`}
                    x1={toX(ds.mean)}
                    y1={baseY - 10 - (i % 2) * 5}
                    x2={toX(v)}
                    y2={baseY - 10 - (i % 2) * 5}
                    stroke="#f59e0b"
                    strokeOpacity={0.65}
                    strokeWidth={1.6}
                  />
                ))}

              {/* Stacked Dots */}
              {ds.values.map((v, idx) => {
                const key = v.toFixed(3);
                const level = counts.get(key) ?? 0;
                counts.set(key, level + 1);
                return (
                  <circle
                    key={`dot-${idx}`}
                    cx={toX(v)}
                    cy={baseY - 8 - level * 12}
                    r={5}
                    fill={ds.color}
                    stroke="#050814"
                    strokeWidth={1.5}
                  />
                );
              })}

              {/* Mean Triangle / Dashed Line */}
              {ds.showMean !== false && (
                <g>
                  <line x1={toX(ds.mean)} y1={baseY - 34} x2={toX(ds.mean)} y2={baseY + 4} stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 2" />
                  <text x={toX(ds.mean)} y={baseY - 37} textAnchor="middle" fill="#fcd34d" fontSize={9} fontWeight="bold" fontFamily="monospace">
                    x̄={ds.mean.toFixed(2)}
                  </text>
                </g>
              )}

              {/* Median Diamond */}
              {ds.showMedian && ds.median !== undefined && (
                <g>
                  <circle cx={toX(ds.median)} cy={baseY + 8} r={3.8} fill="#34d399" />
                  <text x={toX(ds.median) + 6} y={baseY + 12} fill="#6ee7b7" fontSize={8.5} fontFamily="monospace">
                    M={ds.median.toFixed(2)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

interface GroupedHistogramProps {
  rows: GroupedComputedRow[];
  mean: number;
  stdDev: number;
  showPolygon?: boolean;
  showMeanSd?: boolean;
}

/**
 * Renders a continuous grouped histogram using rectangle AREA proportional to frequency
 * (bar height = frequency density f_i / width_i) so unequal class widths never distort data!
 */
export const GroupedHistogramSVG: React.FC<GroupedHistogramProps> = ({
  rows,
  mean,
  stdDev,
  showPolygon = true,
  showMeanSd = true,
}) => {
  const W = 540;
  const H = 260;
  const padL = 44;
  const padR = 24;
  const padT = 28;
  const padB = 34;

  const minBound = Math.min(...rows.map((r) => r.lower));
  const maxBound = Math.max(...rows.map((r) => r.upper));
  const maxDensity = Math.max(0.05, ...rows.map((r) => r.freqDensity)) * 1.2;

  const toX = (x: number) => padL + ((x - minBound) / Math.max(1e-6, maxBound - minBound)) * (W - padL - padR);
  const toY = (d: number) => H - padB - (d / maxDensity) * (H - padT - padB);

  const polygonPts = rows.map((r) => `${toX(r.classMark).toFixed(1)},${toY(r.freqDensity).toFixed(1)}`).join(' ');

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050814] overflow-hidden p-2">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Continuous grouped histogram using frequency density" className="w-full h-auto block">
        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="rgba(148,163,184,0.45)" strokeWidth={1.3} />
        <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="rgba(148,163,184,0.45)" strokeWidth={1.3} />

        {/* Mean ± SD band */}
        {showMeanSd && (
          <>
            <rect
              x={Math.max(padL, toX(mean - stdDev))}
              y={padT}
              width={Math.max(2, Math.min(W - padR, toX(mean + stdDev)) - Math.max(padL, toX(mean - stdDev)))}
              height={H - padT - padB}
              fill="#f59e0b"
              fillOpacity={0.08}
            />
            <line x1={toX(mean)} y1={padT} x2={toX(mean)} y2={H - padB} stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 3" />
            <text x={toX(mean)} y={padT - 8} textAnchor="middle" fill="#fcd34d" fontSize={9.5} fontWeight="bold" fontFamily="monospace">
              x̄={mean.toFixed(2)} (±σ={stdDev.toFixed(2)})
            </text>
          </>
        )}

        {/* Contiguous Density Bars */}
        {rows.map((r, idx) => {
          const rx = toX(r.lower);
          const rw = Math.max(2, toX(r.upper) - rx);
          const ry = toY(r.freqDensity);
          const rh = H - padB - ry;
          return (
            <g key={`bar-${idx}`}>
              <rect x={rx} y={ry} width={rw} height={rh} fill="#38bdf8" fillOpacity={0.28} stroke="#38bdf8" strokeWidth={1.3} />
              <text x={rx + rw / 2} y={Math.max(padT + 12, ry - 4)} textAnchor="middle" fill="#bae6fd" fontSize={8.5} fontFamily="monospace">
                f={r.f}
              </text>
              <text x={rx} y={H - 14} textAnchor="middle" fill="#64748b" fontSize={8.5} fontFamily="monospace">
                {r.lower}
              </text>
            </g>
          );
        })}
        <text x={toX(maxBound)} y={H - 14} textAnchor="middle" fill="#64748b" fontSize={8.5} fontFamily="monospace">
          {maxBound}
        </text>

        {/* Frequency Polygon */}
        {showPolygon && rows.length >= 2 && (
          <>
            <polyline fill="none" stroke="#34d399" strokeWidth={2.2} points={polygonPts} />
            {rows.map((r, idx) => (
              <circle key={`pt-${idx}`} cx={toX(r.classMark)} cy={toY(r.freqDensity)} r={3.5} fill="#34d399" stroke="#050814" strokeWidth={1.2} />
            ))}
          </>
        )}

        <text x={10} y={padT + 10} fill="#64748b" fontSize={8.5} fontFamily="monospace">
          Density
        </text>
      </svg>
    </div>
  );
};
