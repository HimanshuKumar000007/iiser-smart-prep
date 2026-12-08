import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders } from 'lucide-react';
import { FunctionGraphSVG } from '../../FunctionGraphSVG';
import { evalOneMinusCosOverX2, fmtNum } from '../../limitsEngine';
import { InlineMath } from '../../MathView';

type TrigMode = 'unit_circle' | 'ratios' | 'squeeze';
type RatioKind = 'sin_ax_x' | 'tan_ax_x' | 'one_minus_cos';

export const TrigLimitUnitCircleLab: React.FC = () => {
  const [mode, setMode] = useState<TrigMode>('unit_circle');
  const [theta, setTheta] = useState(0.7);
  const [ratioKind, setRatioKind] = useState<RatioKind>('sin_ax_x');
  const [aCoef, setACoef] = useState(3);
  const [bCoef, setBCoef] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isAnimating) return;
    const id = window.setInterval(() => {
      setTheta((t) => {
        const next = t * 0.85;
        if (next <= 0.04) {
          setIsAnimating(false);
          return 0.04;
        }
        return next;
      });
    }, 280);
    return () => window.clearInterval(id);
  }, [isAnimating]);

  // Mode A geometry on SVG unit circle (quadrant I focus)
  const W = 380;
  const H = 260;
  const R = 175;
  const ox = 65;
  const oy = 225;
  const ax = ox + R;
  const ay = oy;
  const bx = ox + R * Math.cos(theta);
  const by = oy - R * Math.sin(theta);
  const tanT = Math.tan(theta);
  const tx = ax;
  const ty = oy - Math.min(210, R * tanT);

  const areaInner = 0.5 * Math.sin(theta);
  const areaSector = 0.5 * theta;
  const areaOuter = 0.5 * tanT;
  const sinRatio = Math.sin(theta) / theta;
  const cosLower = Math.cos(theta);

  // Mode B functions
  const evalRatio = (x: number): number | null => {
    if (Math.abs(x) < 1e-6) return null;
    if (ratioKind === 'sin_ax_x') return Math.sin(aCoef * x) / (bCoef * x);
    if (ratioKind === 'tan_ax_x') {
      const den = Math.cos(aCoef * x) * bCoef * x;
      return Math.abs(den) < 1e-5 ? null : Math.sin(aCoef * x) / den;
    }
    return evalOneMinusCosOverX2(aCoef, x);
  };
  const limitRatio =
    ratioKind === 'one_minus_cos' ? (aCoef * aCoef) / 2 : aCoef / bCoef;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 05 · Trigonometric Limit &amp; Unit Circle Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect inner triangle &lt; sector &lt; outer tangent areas, standard trig ratios, and squeezed x·sin(1/x).
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setIsAnimating(false); setTheta(0.7); setACoef(3); setBCoef(1); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'unit_circle', label: 'Mode A · Unit Circle Geometric Proof' },
          { id: 'ratios', label: 'Mode B · Standard Trig Ratio Graphs' },
          { id: 'squeeze', label: 'Mode C · Squeeze x·sin(1/x)' },
        ] as { id: TrigMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === m.id ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'unit_circle' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto rounded-2xl border border-white/10 bg-[#060A16]" aria-label="Unit circle proof comparing inner triangle, circular sector, and outer tangent triangle">
              {/* Outer tangent triangle OAT (orange translucent) */}
              <polygon points={`${ox},${oy} ${ax},${ay} ${tx},${ty}`} fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth={1.6} />
              {/* Circular sector OAB (cyan translucent) */}
              <path d={`M ${ox} ${oy} L ${ax} ${ay} A ${R} ${R} 0 0 0 ${bx} ${by} Z`} fill="rgba(56,189,248,0.18)" stroke="#38bdf8" strokeWidth={2} />
              {/* Inner triangle OAB (emerald) */}
              <polygon points={`${ox},${oy} ${ax},${ay} ${bx},${by}`} fill="rgba(52,211,153,0.22)" stroke="#34d399" strokeWidth={1.8} />
              {/* Vertical altitude sin(theta) from B */}
              <line x1={bx} y1={by} x2={bx} y2={oy} stroke="#e879f9" strokeWidth={1.4} strokeDasharray="4 3" />

              {/* Points & Labels */}
              <circle cx={ox} cy={oy} r={4} fill="#f8fafc" />
              <circle cx={ax} cy={ay} r={4} fill="#f8fafc" />
              <circle cx={bx} cy={by} r={4.5} fill="#38bdf8" />
              <circle cx={tx} cy={ty} r={4.5} fill="#f59e0b" />
              <text x={ox - 14} y={oy + 14} fill="#cbd5e1" fontSize={11} fontFamily="monospace">O</text>
              <text x={ax + 6} y={ay + 14} fill="#cbd5e1" fontSize={11} fontFamily="monospace">A(1,0)</text>
              <text x={bx - 16} y={by - 7} fill="#38bdf8" fontSize={11} fontFamily="monospace">B</text>
              <text x={tx + 6} y={ty + 4} fill="#f59e0b" fontSize={11} fontFamily="monospace">T(1, tan θ)</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              <label className="block text-slate-300">
                Angle θ (radians) = {fmtNum(theta, 3)} rad ({fmtNum((theta * 180) / Math.PI, 1)}°)
                <input type="range" min={0.04} max={1.2} step={0.02} value={theta} onChange={(e) => setTheta(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
              <button
                type="button"
                onClick={() => { if (theta <= 0.06) setTheta(0.95); setIsAnimating((v) => !v); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/30"
              >
                {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isAnimating ? 'Pause' : 'Bring Angle Close to Zero'}
              </button>
            </div>

            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Live Area Squeeze Proof</div>
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                <div className="rounded bg-black/30 p-2"><div className="text-emerald-300">Inner Δ</div><div>{areaInner.toFixed(5)}</div></div>
                <div className="rounded bg-black/30 p-2"><div className="text-sky-300">Sector</div><div>{areaSector.toFixed(5)}</div></div>
                <div className="rounded bg-black/30 p-2"><div className="text-amber-300">Outer Δ</div><div>{areaOuter.toFixed(5)}</div></div>
              </div>
              <div className="text-slate-200 font-mono">
                {cosLower.toFixed(5)} &lt; sin(θ)/θ = {sinRatio.toFixed(6)} &lt; 1.00000
              </div>
              <div className="text-slate-400">
                As θ → 0⁺, cos θ → 1 squeezes sin(θ)/θ strictly to 1!
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'ratios' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <FunctionGraphSVG
              initialHalfSpan={3.2}
              initialCenterY={limitRatio}
              curves={[{ fn: evalRatio, color: '#38bdf8', breaks: [0] }]}
              markers={[{ x: 0, y: limitRatio, kind: 'open', color: '#f59e0b', label: `Hole (0, ${fmtNum(limitRatio, 2)})` }]}
              guides={[{ orientation: 'horizontal', value: limitRatio, color: '#34d399', label: `L=${fmtNum(limitRatio, 2)}` }]}
              ariaLabel="Standard trigonometric limit graph with removable hole at zero"
            />
          </div>
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {([
                  { id: 'sin_ax_x', label: 'sin(ax)/(bx)' },
                  { id: 'tan_ax_x', label: 'tan(ax)/(bx)' },
                  { id: 'one_minus_cos', label: '(1-cos ax)/x²' },
                ] as { id: RatioKind; label: string }[]).map((k) => (
                  <button key={k.id} type="button" onClick={() => setRatioKind(k.id)} className={`px-2.5 py-1 rounded border ${ratioKind === k.id ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200' : 'bg-white/[0.03] border-white/10 text-slate-300'}`}>
                    {k.label}
                  </button>
                ))}
              </div>
              <label className="block text-slate-300">a = {aCoef}<input type="range" min={1} max={5} step={1} value={aCoef} onChange={(e) => setACoef(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
              {ratioKind !== 'one_minus_cos' && (
                <label className="block text-slate-300">b = {bCoef}<input type="range" min={1} max={5} step={1} value={bCoef} onChange={(e) => setBCoef(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              )}
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5">
              <div className="font-bold text-white text-base">Limit = {fmtNum(limitRatio, 3)}</div>
              <div className="text-slate-300">
                <InlineMath math={ratioKind === 'one_minus_cos' ? `\\frac{a^2}{2} = \\frac{${aCoef * aCoef}}{2}` : `\\frac{a}{b} = \\frac{${aCoef}}{${bCoef}}`} />
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'squeeze' && (
        <div className="space-y-3">
          <FunctionGraphSVG
            initialHalfSpan={0.8}
            initialCenterY={0}
            curves={[
              { fn: (x) => Math.abs(x), color: '#f59e0b', dashed: true },
              { fn: (x) => -Math.abs(x), color: '#f59e0b', dashed: true },
              { fn: (x) => (Math.abs(x) < 0.008 ? null : x * Math.sin(1 / x)), color: '#22d3ee', breaks: [0] },
            ]}
            markers={[{ x: 0, y: 0, kind: 'open', color: '#34d399', label: 'Squeezed Limit (0, 0)' }]}
            ariaLabel="Squeeze theorem for x sin(1/x) between -|x| and |x|"
          />
          <div className="text-xs text-slate-300 px-1">
            Because <InlineMath math={String.raw`-|x| \le x\sin(1/x) \le |x|`} /> and both dashed envelopes approach <InlineMath math="0" />, the vanishing factor <InlineMath math="x" /> suppresses bounded oscillation completely!
          </div>
        </div>
      )}
    </div>
  );
};
