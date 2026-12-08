import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { fmtNum } from '../../../math-limits/limitsEngine';

type InvId = 'arcsin' | 'arccos' | 'arctan' | 'arcsec';

interface InvConfig {
  id: InvId;
  label: string;
  tex: string;
  derivTex: string;
  principalRange: string;
  diffDomain: string;
  fn: (x: number) => number;
  df: (x: number) => number;
  fwdTex: string;
  fwdSlopeTex: string;
  xRange: [number, number];
  defaultX: number;
}

const INV_CONFIGS: InvConfig[] = [
  {
    id: 'arcsin',
    label: 'arcsin(x)',
    tex: String.raw`y = \arcsin x \iff x = \sin y`,
    derivTex: String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}`,
    principalRange: '[−π/2, π/2]',
    diffDomain: '(−1, 1)',
    fn: (x) => Math.asin(x),
    df: (x) => 1 / Math.sqrt(1 - x * x),
    fwdTex: String.raw`x = \sin y`,
    fwdSlopeTex: String.raw`\frac{dx}{dy} = \cos y > 0`,
    xRange: [-0.94, 0.94],
    defaultX: 0.6,
  },
  {
    id: 'arccos',
    label: 'arccos(x)',
    tex: String.raw`y = \arccos x \iff x = \cos y`,
    derivTex: String.raw`\frac{dy}{dx} = \frac{-1}{\sin y} = -\frac{1}{\sqrt{1 - x^2}}`,
    principalRange: '[0, π]',
    diffDomain: '(−1, 1)',
    fn: (x) => Math.acos(x),
    df: (x) => -1 / Math.sqrt(1 - x * x),
    fwdTex: String.raw`x = \cos y`,
    fwdSlopeTex: String.raw`\frac{dx}{dy} = -\sin y < 0`,
    xRange: [-0.94, 0.94],
    defaultX: 0.5,
  },
  {
    id: 'arctan',
    label: 'arctan(x)',
    tex: String.raw`y = \arctan x \iff x = \tan y`,
    derivTex: String.raw`\frac{dy}{dx} = \frac{1}{\sec^2 y} = \frac{1}{1 + x^2}`,
    principalRange: '(−π/2, π/2)',
    diffDomain: 'ℝ',
    fn: (x) => Math.atan(x),
    df: (x) => 1 / (1 + x * x),
    fwdTex: String.raw`x = \tan y`,
    fwdSlopeTex: String.raw`\frac{dx}{dy} = \sec^2 y = 1 + x^2`,
    xRange: [-2.8, 2.8],
    defaultX: 1.0,
  },
  {
    id: 'arcsec',
    label: 'arcsec(x)',
    tex: String.raw`y = \operatorname{arcsec} x \iff x = \sec y`,
    derivTex: String.raw`\frac{dy}{dx} = \frac{1}{\sec y \tan y} = \frac{1}{|x|\sqrt{x^2 - 1}}`,
    principalRange: '[0, π/2) ∪ (π/2, π]',
    diffDomain: '|x| > 1',
    fn: (x) => Math.acos(1 / x),
    df: (x) => 1 / (Math.abs(x) * Math.sqrt(x * x - 1)),
    fwdTex: String.raw`x = \sec y`,
    fwdSlopeTex: String.raw`\frac{dx}{dy} = \sec y \tan y > 0`,
    xRange: [-3.0, 3.0],
    defaultX: -1.8,
  },
];

export const InverseTrigPrincipalDerivLab: React.FC = () => {
  const [invId, setInvId] = useState<InvId>('arcsin');
  const [rawX, setRawX] = useState<number>(0.6);

  const cfg = INV_CONFIGS.find((c) => c.id === invId) ?? INV_CONFIGS[0];

  const x0 = useMemo(() => {
    if (invId === 'arcsec') {
      if (Math.abs(rawX) < 1.12) return rawX < 0 ? -1.15 : 1.15;
    }
    return Math.min(cfg.xRange[1], Math.max(cfg.xRange[0], rawX));
  }, [invId, rawX, cfg.xRange]);

  const y0 = cfg.fn(x0);
  const dyDx = cfg.df(x0);
  const dxDy = Math.abs(dyDx) > 1e-9 ? 1 / dyDx : 0;

  // Reflection Plot SVG
  const W = 250;
  const H = 220;
  const span = 3.2;
  const toSx = (x: number) => ((x + span) / (2 * span)) * W;
  const toSy = (y: number) => ((span - y) / (2 * span)) * H;

  const invPath = useMemo(() => {
    const segs: string[] = [];
    let started = false;
    for (let i = 0; i <= 140; i++) {
      const x = -span + (i / 140) * (2 * span);
      if ((invId === 'arcsin' || invId === 'arccos') && Math.abs(x) > 1) {
        started = false;
        continue;
      }
      if (invId === 'arcsec' && Math.abs(x) < 1.01) {
        started = false;
        continue;
      }
      const y = cfg.fn(x);
      if (!Number.isFinite(y)) {
        started = false;
        continue;
      }
      segs.push(`${started ? 'L' : 'M'} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
      started = true;
    }
    return segs.join(' ');
  }, [invId, cfg]);

  // Right-triangle labels
  const triLabels = useMemo(() => {
    const absX = Math.abs(x0);
    if (invId === 'arcsin') {
      return { opp: `x = ${fmtNum(x0, 2)}`, adj: `√(1-x²) = ${fmtNum(Math.sqrt(1 - x0 * x0), 3)}`, hyp: '1' };
    }
    if (invId === 'arccos') {
      return { opp: `√(1-x²) = ${fmtNum(Math.sqrt(1 - x0 * x0), 3)}`, adj: `x = ${fmtNum(x0, 2)}`, hyp: '1' };
    }
    if (invId === 'arctan') {
      return { opp: `x = ${fmtNum(x0, 2)}`, adj: '1', hyp: `√(1+x²) = ${fmtNum(Math.sqrt(1 + x0 * x0), 3)}` };
    }
    return {
      opp: `√(x²-1) = ${fmtNum(Math.sqrt(x0 * x0 - 1), 3)}`,
      adj: x0 < 0 ? '-1 (QII)' : '1 (QI)',
      hyp: `|x| = ${fmtNum(absX, 2)}`,
    };
  }, [invId, x0]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 05 Lab · Right-Triangle Proof &amp; Mirror Reciprocal Slope
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Inverse Trigonometric Derivatives &amp; Principal Branch Geometry
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {INV_CONFIGS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setInvId(item.id);
                setRawX(item.defaultX);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                invId === item.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Left: Right Triangle + y=x reflection */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Right Triangle SVG */}
          <div className="bg-[#090D22] p-2.5 rounded-xl border border-white/10 flex flex-col items-center">
            <div className="text-[10px] font-mono text-amber-300 font-bold mb-1">
              Reference Triangle for θ = {cfg.label}
            </div>
            <svg viewBox="0 0 240 190" className="w-full h-auto select-none font-mono">
              <polygon
                points="42,148 188,148 188,46"
                fill="rgba(56,189,248,0.12)"
                stroke="#38bdf8"
                strokeWidth={2}
              />
              {/* Right angle box */}
              <polyline points="176,148 176,136 188,136" fill="none" stroke="#94a3b8" strokeWidth={1.3} />
              {/* Angle arc */}
              <path d="M 74 148 A 32 32 0 0 0 68 130" fill="none" stroke="#fbbf24" strokeWidth={1.8} />
              <text x="80" y="140" fill="#fbbf24" fontSize="11" fontWeight="bold">
                θ
              </text>

              {/* Side Labels */}
              <text x="115" y="166" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="bold">
                Adj: {triLabels.adj}
              </text>
              <text x="193" y="98" fill="#fb7185" fontSize="9.5" fontWeight="bold" textAnchor="start">
                {triLabels.opp.split('=')[0]}
              </text>
              <text x="193" y="110" fill="#fb7185" fontSize="8.5" textAnchor="start">
                {triLabels.opp.includes('=') ? `=${triLabels.opp.split('=')[1]}` : ''}
              </text>
              <text x="102" y="86" textAnchor="end" fill="#fbbf24" fontSize="9.5" fontWeight="bold">
                Hyp: {triLabels.hyp}
              </text>
            </svg>
            <div className="text-[10px] font-mono text-white/60 text-center">
              θ = {fmtNum(y0, 3)} rad ({fmtNum((y0 * 180) / Math.PI, 1)}°)
            </div>
          </div>

          {/* Mirror Reflection Plot SVG */}
          <div className="bg-[#090D22] p-2.5 rounded-xl border border-white/10 flex flex-col items-center">
            <div className="text-[10px] font-mono text-cyan-300 font-bold mb-1">
              Inverse Graph &amp; Tangent Slope
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
              <line x1={0} y1={toSy(0)} x2={W} y2={toSy(0)} stroke="#334155" strokeWidth={1} />
              <line x1={toSx(0)} y1={0} x2={toSx(0)} y2={H} stroke="#334155" strokeWidth={1} />
              {/* y = x mirror line */}
              <line x1={toSx(-span)} y1={toSy(-span)} x2={toSx(span)} y2={toSy(span)} stroke="#475569" strokeDasharray="4 3" strokeWidth={1.2} />

              <path d={invPath} fill="none" stroke="#22d3ee" strokeWidth={2.4} />

              {/* Tangent at (x0, y0) */}
              <line
                x1={toSx(x0 - 0.9)}
                y1={toSy(y0 - dyDx * 0.9)}
                x2={toSx(x0 + 0.9)}
                y2={toSy(y0 + dyDx * 0.9)}
                stroke="#f59e0b"
                strokeWidth={2}
              />
              <circle cx={toSx(x0)} cy={toSy(y0)} r={4.5} fill="#fbbf24" stroke="#070A18" strokeWidth={1.4} />
              <circle cx={toSx(y0)} cy={toSy(x0)} r={3.5} fill="#10b981" />
              <line x1={toSx(x0)} y1={toSy(y0)} x2={toSx(y0)} y2={toSy(x0)} stroke="#10b981" strokeDasharray="2 2" strokeWidth={1} />

              <text x={8} y={14} fill="#94a3b8" fontSize="9">
                -- y = x mirror
              </text>
              <text x={8} y={26} fill="#f59e0b" fontSize="9">
                dy/dx = {fmtNum(dyDx, 3)}
              </text>
            </svg>
            <div className="text-[10px] font-mono text-emerald-300 text-center">
              (dy/dx)·(dx/dy) = 1
            </div>
          </div>
        </div>

        {/* Right Controls & Readout */}
        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
            <BlockMath math={`${cfg.tex} \\\\ ${cfg.derivTex}`} className="!my-1 !py-2" />
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex justify-between">
              <span className="text-cyan-300 font-bold">Input x₀:</span>
              <span className="text-white font-bold">x₀ = {fmtNum(x0, 2)}</span>
            </div>
            <input
              type="range"
              min={cfg.xRange[0]}
              max={cfg.xRange[1]}
              step="0.04"
              value={x0}
              onChange={(e) => setRawX(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            {invId === 'arcsec' && (
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRawX(-1.8)}
                  className={`flex-1 py-1 rounded text-[11px] border cursor-pointer ${
                    x0 < 0
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  Test x &lt; −1 (QII)
                </button>
                <button
                  type="button"
                  onClick={() => setRawX(1.8)}
                  className={`flex-1 py-1 rounded text-[11px] border cursor-pointer ${
                    x0 > 0
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  Test x &gt; +1 (QI)
                </button>
              </div>
            )}
          </div>

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
            <div className="flex justify-between text-amber-300">
              <span>Inverse Slope dy/dx:</span>
              <span className="font-bold">{fmtNum(dyDx, 4)}</span>
            </div>
            <div className="flex justify-between text-emerald-300">
              <span>Forward Slope dx/dy:</span>
              <span className="font-bold">{fmtNum(dxDy, 4)}</span>
            </div>
            <div className="flex justify-between text-slate-300 pt-1 border-t border-white/10">
              <span>Principal Range:</span>
              <span className="text-cyan-200 font-bold">{cfg.principalRange}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Diff Domain:</span>
              <span className="text-rose-300 font-bold">{cfg.diffDomain}</span>
            </div>
            {invId === 'arcsec' && (
              <div className="pt-1 text-[10px] text-amber-300 font-sans">
                When x &lt; −1, θ ∈ (π/2, π), so sec θ &lt; 0 AND tan θ &lt; 0 ⇒ sec θ tan θ = |x|√(x²−1) &gt; 0!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
