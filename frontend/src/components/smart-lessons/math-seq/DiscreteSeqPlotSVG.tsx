import React from 'react';
import { SequenceTermPoint, fmtNum } from './seqEngine';

export interface DiscreteSeqPlotSVGProps {
  points: SequenceTermPoint[];
  valueMode: 'term' | 'partial_sum' | 'both';
  showGuideLine?: boolean;
  limitLine?: number | null;
  selectedIndex?: number | null;
  comparisonPoints?: SequenceTermPoint[] | null;
  comparisonLabel?: string;
  useAbsLogScale?: boolean;
  ariaLabel?: string;
}

/**
 * Reusable discrete integer-indexed sequence and partial-sum plotter.
 * Never falsely draws a continuous curve; optional guide lines are dashed and labeled as guides.
 */
export const DiscreteSeqPlotSVG: React.FC<DiscreteSeqPlotSVGProps> = ({
  points,
  valueMode,
  showGuideLine = false,
  limitLine = null,
  selectedIndex = null,
  comparisonPoints = null,
  comparisonLabel = 'Comparison',
  useAbsLogScale = false,
  ariaLabel = 'Discrete sequence plot at integer indices',
}) => {
  const W = 520;
  const H = 280;
  const padL = 52;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const transformVal = (v: number) =>
    useAbsLogScale ? Math.log10(Math.max(1e-6, Math.abs(v))) : v;

  const collectedVals: number[] = [0];
  if (limitLine !== null && Number.isFinite(limitLine) && !useAbsLogScale) {
    collectedVals.push(limitLine);
  }
  for (const pt of points) {
    if (valueMode === 'term' || valueMode === 'both') collectedVals.push(transformVal(pt.a));
    if (valueMode === 'partial_sum' || valueMode === 'both') collectedVals.push(transformVal(pt.S));
  }
  if (comparisonPoints) {
    for (const pt of comparisonPoints) {
      collectedVals.push(transformVal(valueMode === 'partial_sum' ? pt.S : pt.a));
    }
  }

  let yMin = Math.min(...collectedVals);
  let yMax = Math.max(...collectedVals);
  if (Math.abs(yMax - yMin) < 1e-6) {
    yMin -= 1;
    yMax += 1;
  }
  const margin = (yMax - yMin) * 0.14;
  if (!useAbsLogScale) {
    yMin = Math.min(0, yMin - margin);
    yMax = Math.max(0, yMax + margin);
  } else {
    yMin -= margin;
    yMax += margin;
  }

  const maxN = Math.max(2, points.length, comparisonPoints?.length ?? 0);
  const toX = (n: number) => padL + ((n - 0.5) / maxN) * plotW;
  const toY = (v: number) => padT + ((yMax - v) / (yMax - yMin)) * plotH;
  const yZero = toY(Math.max(yMin, Math.min(yMax, 0)));

  const buildPolyline = (vals: { n: number; yVal: number }[]) =>
    vals.map((p) => `${toX(p.n).toFixed(1)},${toY(p.yVal).toFixed(1)}`).join(' ');

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={ariaLabel}
        className="w-full h-auto rounded-2xl border border-white/10 bg-[#060A16]"
      >
        {/* Horizontal Grid Lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
          const val = yMin + frac * (yMax - yMin);
          const py = toY(val);
          return (
            <g key={frac}>
              <line x1={padL} y1={py} x2={W - padR} y2={py} stroke="rgba(148,163,184,0.12)" strokeWidth={1} />
              <text x={padL - 7} y={py + 3.5} textAnchor="end" fill="#64748b" fontSize={9.5} fontFamily="monospace">
                {useAbsLogScale ? `1e${val.toFixed(1)}` : fmtNum(val, 2)}
              </text>
            </g>
          );
        })}

        {/* Zero Baseline */}
        {!useAbsLogScale && (
          <line x1={padL} y1={yZero} x2={W - padR} y2={yZero} stroke="rgba(148,163,184,0.45)" strokeWidth={1.2} />
        )}

        {/* Limit Line S_infinity */}
        {limitLine !== null && Number.isFinite(limitLine) && !useAbsLogScale && (
          <g>
            <line
              x1={padL}
              y1={toY(limitLine)}
              x2={W - padR}
              y2={toY(limitLine)}
              stroke="#34d399"
              strokeWidth={1.6}
              strokeDasharray="6 4"
            />
            <text
              x={W - padR - 4}
              y={Math.max(padT + 10, toY(limitLine) - 5)}
              textAnchor="end"
              fill="#34d399"
              fontSize={10}
              fontWeight="bold"
              fontFamily="monospace"
            >
              Limit S_∞ = {fmtNum(limitLine, 4)}
            </text>
          </g>
        )}

        {/* Optional Comparison Points */}
        {comparisonPoints && comparisonPoints.length > 0 && (
          <g>
            {showGuideLine && (
              <polyline
                fill="none"
                stroke="rgba(168,85,247,0.35)"
                strokeWidth={1.2}
                strokeDasharray="3 3"
                points={buildPolyline(
                  comparisonPoints.map((p) => ({
                    n: p.n,
                    yVal: transformVal(valueMode === 'partial_sum' ? p.S : p.a),
                  }))
                )}
              />
            )}
            {comparisonPoints.map((p) => {
              const val = transformVal(valueMode === 'partial_sum' ? p.S : p.a);
              return (
                <circle
                  key={`cmp-${p.n}`}
                  cx={toX(p.n)}
                  cy={toY(val)}
                  r={3.5}
                  fill="#a855f7"
                  stroke="#060A16"
                  strokeWidth={1}
                />
              );
            })}
          </g>
        )}

        {/* Optional Dashed Visual Guide Polylines */}
        {showGuideLine && points.length > 1 && (valueMode === 'term' || valueMode === 'both') && (
          <polyline
            fill="none"
            stroke="rgba(56,189,248,0.35)"
            strokeWidth={1.3}
            strokeDasharray="4 4"
            points={buildPolyline(points.map((p) => ({ n: p.n, yVal: transformVal(p.a) })))}
          />
        )}
        {showGuideLine && points.length > 1 && (valueMode === 'partial_sum' || valueMode === 'both') && (
          <polyline
            fill="none"
            stroke="rgba(245,158,11,0.4)"
            strokeWidth={1.3}
            strokeDasharray="4 4"
            points={buildPolyline(points.map((p) => ({ n: p.n, yVal: transformVal(p.S) })))}
          />
        )}

        {/* Discrete Stems & Points at Integer Indices */}
        {points.map((pt) => {
          const cx = toX(pt.n);
          const isSel = selectedIndex === pt.n;
          const showTerm = valueMode === 'term' || valueMode === 'both';
          const showSum = valueMode === 'partial_sum' || valueMode === 'both';
          const yA = toY(transformVal(pt.a));
          const yS = toY(transformVal(pt.S));

          return (
            <g key={pt.n}>
              {isSel && (
                <line x1={cx} y1={padT} x2={cx} y2={H - padB} stroke="rgba(232,121,249,0.3)" strokeWidth={2} />
              )}

              {showTerm && (
                <>
                  {!useAbsLogScale && (
                    <line
                      x1={cx}
                      y1={yZero}
                      x2={cx}
                      y2={yA}
                      stroke={isSel ? '#38bdf8' : 'rgba(56,189,248,0.45)'}
                      strokeWidth={isSel ? 2.4 : 1.5}
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={yA}
                    r={isSel ? 5.5 : 4}
                    fill={isSel ? '#e879f9' : '#38bdf8'}
                    stroke="#060A16"
                    strokeWidth={1.3}
                  />
                </>
              )}

              {showSum && (
                <>
                  {!useAbsLogScale && valueMode === 'partial_sum' && (
                    <line
                      x1={cx}
                      y1={yZero}
                      x2={cx}
                      y2={yS}
                      stroke={isSel ? '#f59e0b' : 'rgba(245,158,11,0.45)'}
                      strokeWidth={isSel ? 2.4 : 1.5}
                    />
                  )}
                  <rect
                    x={cx - (isSel ? 4.5 : 3.3)}
                    y={yS - (isSel ? 4.5 : 3.3)}
                    width={isSel ? 9 : 6.6}
                    height={isSel ? 9 : 6.6}
                    rx={1.5}
                    fill="#f59e0b"
                    stroke="#060A16"
                    strokeWidth={1.2}
                  />
                </>
              )}

              {(points.length <= 14 || pt.n === 1 || pt.n === points.length || pt.n % Math.ceil(points.length / 8) === 0) && (
                <text x={cx} y={H - 12} textAnchor="middle" fill="#94a3b8" fontSize={9.5} fontFamily="monospace">
                  {pt.n}
                </text>
              )}
            </g>
          );
        })}

        <text x={W / 2} y={H - 2} textAnchor="middle" fill="#64748b" fontSize={9}>
          Integer Index n
        </text>
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 px-1 text-[11px] text-slate-300">
        {(valueMode === 'term' || valueMode === 'both') && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            Discrete Term aₙ
          </span>
        )}
        {(valueMode === 'partial_sum' || valueMode === 'both') && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
            Partial Sum Sₙ
          </span>
        )}
        {comparisonPoints && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
            {comparisonLabel}
          </span>
        )}
        {showGuideLine && (
          <span className="text-slate-400">Dashed segments = visual guide only (domain is discrete ℕ)</span>
        )}
      </div>
    </div>
  );
};
