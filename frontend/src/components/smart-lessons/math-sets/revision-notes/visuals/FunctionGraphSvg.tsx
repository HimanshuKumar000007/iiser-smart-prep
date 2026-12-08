import React from 'react';
import {
  PlotViewport,
  mapPointToSvg,
  buildSvgPolylinePoints,
  generateIntegerTicks,
} from './mathPlotUtils';

export interface ReferenceCurve {
  branches: Array<Array<[number, number]>>;
  stroke?: string;
  dashed?: boolean;
  label?: string;
}

interface FunctionGraphSvgProps {
  title?: string;
  ariaLabel: string;
  branches: Array<Array<[number, number]>>;
  referenceCurves?: ReferenceCurve[];
  openPoints?: Array<[number, number]>;
  closedPoints?: Array<[number, number]>;
  asymptoteLines?: Array<{ axis: 'x' | 'y'; value: number; label?: string }>;
  xRange?: [number, number];
  yRange?: [number, number];
  heightClass?: string;
  primaryStroke?: string;
  highlightAnnotations?: Array<{ x: number; y: number; text: string }>;
}

export const FunctionGraphSvg: React.FC<FunctionGraphSvgProps> = ({
  ariaLabel,
  branches,
  referenceCurves = [],
  openPoints = [],
  closedPoints = [],
  asymptoteLines = [],
  xRange = [-5, 5],
  yRange = [-4, 4],
  heightClass = 'h-56 sm:h-64',
  primaryStroke = '#f59e0b',
  highlightAnnotations = [],
}) => {
  const width = 420;
  const height = 270;
  const pad = 28;
  const vp: PlotViewport = {
    width,
    height,
    xMin: xRange[0],
    xMax: xRange[1],
    yMin: yRange[0],
    yMax: yRange[1],
    pad,
  };

  const [ox, oy] = mapPointToSvg(0, 0, vp);
  const clipId = React.useId().replace(/:/g, '');

  const xTicks = generateIntegerTicks(
    vp.xMin,
    vp.xMax,
    vp.xMax - vp.xMin > 12 ? 2 : 1
  );
  const yTicks = generateIntegerTicks(
    vp.yMin,
    vp.yMax,
    vp.yMax - vp.yMin > 10 ? 2 : 1
  );

  const axisYClamped = Math.min(Math.max(oy, pad), height - pad);
  const axisXClamped = Math.min(Math.max(ox, pad), width - pad);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={ariaLabel}
      className={`w-full ${heightClass} rounded-xl bg-[#050814] border border-white/10 select-none`}
    >
      <defs>
        <clipPath id={`clip-${clipId}`}>
          <rect
            x={pad}
            y={pad}
            width={width - 2 * pad}
            height={height - 2 * pad}
          />
        </clipPath>
      </defs>

      {/* Subtle grid */}
      <g stroke="rgba(148,163,184,0.1)" strokeWidth="1">
        {xTicks.map((t) => {
          const [px] = mapPointToSvg(t, 0, vp);
          return <line key={`gx-${t}`} x1={px} y1={pad} x2={px} y2={height - pad} />;
        })}
        {yTicks.map((t) => {
          const [, py] = mapPointToSvg(0, t, vp);
          return <line key={`gy-${t}`} x1={pad} y1={py} x2={width - pad} y2={py} />;
        })}
      </g>

      {/* Axes */}
      <g stroke="rgba(226,232,240,0.42)" strokeWidth="1.25">
        <line x1={pad - 6} y1={axisYClamped} x2={width - pad + 8} y2={axisYClamped} />
        <line x1={axisXClamped} y1={height - pad + 6} x2={axisXClamped} y2={pad - 8} />
      </g>

      {/* Axis labels */}
      <text
        x={width - pad + 11}
        y={axisYClamped + 4}
        fill="#cbd5e1"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
      >
        x
      </text>
      <text
        x={axisXClamped + 6}
        y={pad - 11}
        fill="#cbd5e1"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
      >
        y
      </text>

      {/* Origin O */}
      {vp.xMin <= 0 && vp.xMax >= 0 && vp.yMin <= 0 && vp.yMax >= 0 && (
        <text
          x={axisXClamped - 11}
          y={axisYClamped + 13}
          fill="#94a3b8"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          O
        </text>
      )}

      {/* Tick marks & numeric labels */}
      <g fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace">
        {xTicks.map((t) => {
          const [px] = mapPointToSvg(t, 0, vp);
          return (
            <g key={`xt-${t}`}>
              <line
                x1={px}
                y1={axisYClamped - 3}
                x2={px}
                y2={axisYClamped + 3}
                stroke="rgba(226,232,240,0.4)"
                strokeWidth="1"
              />
              <text x={px} y={axisYClamped + 13} textAnchor="middle">
                {t}
              </text>
            </g>
          );
        })}
        {yTicks.map((t) => {
          const [, py] = mapPointToSvg(0, t, vp);
          return (
            <g key={`yt-${t}`}>
              <line
                x1={axisXClamped - 3}
                y1={py}
                x2={axisXClamped + 3}
                y2={py}
                stroke="rgba(226,232,240,0.4)"
                strokeWidth="1"
              />
              <text x={axisXClamped - 7} y={py + 3} textAnchor="end">
                {t}
              </text>
            </g>
          );
        })}
      </g>

      {/* Clipped Curves & Asymptotes */}
      <g clipPath={`url(#clip-${clipId})`}>
        {/* Asymptote lines */}
        {asymptoteLines.map((asym, idx) => {
          if (asym.axis === 'x') {
            const [px] = mapPointToSvg(asym.value, 0, vp);
            return (
              <g key={`ax-${idx}`}>
                <line
                  x1={px}
                  y1={pad}
                  x2={px}
                  y2={height - pad}
                  stroke="#fb7185"
                  strokeWidth="1.25"
                  strokeDasharray="5 4"
                  opacity="0.85"
                />
                {asym.label && (
                  <text
                    x={px + 4}
                    y={pad + 12}
                    fill="#fda4af"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {asym.label}
                  </text>
                )}
              </g>
            );
          } else {
            const [, py] = mapPointToSvg(0, asym.value, vp);
            return (
              <g key={`ay-${idx}`}>
                <line
                  x1={pad}
                  y1={py}
                  x2={width - pad}
                  y2={py}
                  stroke="#38bdf8"
                  strokeWidth="1.25"
                  strokeDasharray="5 4"
                  opacity="0.85"
                />
                {asym.label && (
                  <text
                    x={width - pad - 4}
                    y={py - 5}
                    textAnchor="end"
                    fill="#7dd3fc"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {asym.label}
                  </text>
                )}
              </g>
            );
          }
        })}

        {/* Reference curves */}
        {referenceCurves.map((refC, rIdx) =>
          refC.branches.map((br, bIdx) => (
            <polyline
              key={`ref-${rIdx}-${bIdx}`}
              fill="none"
              stroke={refC.stroke ?? 'rgba(148,163,184,0.5)'}
              strokeWidth="1.75"
              strokeDasharray={refC.dashed ? '5 4' : undefined}
              points={buildSvgPolylinePoints(br, vp)}
            />
          ))
        )}

        {/* Primary function branches */}
        {branches.map((br, bIdx) => (
          <polyline
            key={`br-${bIdx}`}
            fill="none"
            stroke={primaryStroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={buildSvgPolylinePoints(br, vp)}
          />
        ))}
      </g>

      {/* Open endpoints / holes */}
      {openPoints.map(([x, y], idx) => {
        const [px, py] = mapPointToSvg(x, y, vp);
        return (
          <circle
            key={`open-${idx}`}
            cx={px}
            cy={py}
            r={4.2}
            fill="#050814"
            stroke={primaryStroke}
            strokeWidth="2"
          />
        );
      })}

      {/* Closed endpoints / isolated points */}
      {closedPoints.map(([x, y], idx) => {
        const [px, py] = mapPointToSvg(x, y, vp);
        return (
          <circle
            key={`closed-${idx}`}
            cx={px}
            cy={py}
            r={4.2}
            fill={primaryStroke}
            stroke="#050814"
            strokeWidth="1.2"
          />
        );
      })}

      {/* Point Annotations */}
      {highlightAnnotations.map((ann, idx) => {
        const [px, py] = mapPointToSvg(ann.x, ann.y, vp);
        return (
          <g key={`ann-${idx}`}>
            <rect
              x={px + 6}
              y={py - 16}
              width={Math.max(46, ann.text.length * 5.8 + 10)}
              height={16}
              rx={4}
              fill="rgba(15,23,42,0.9)"
              stroke="rgba(245,158,11,0.4)"
            />
            <text
              x={px + 11}
              y={py - 5}
              fill="#fde68a"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              {ann.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
