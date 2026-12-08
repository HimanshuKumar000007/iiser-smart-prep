import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders } from 'lucide-react';
import { FunctionGraphSVG, MarkerSpec } from '../../FunctionGraphSVG';
import { fmtNum } from '../../limitsEngine';

type OneSidedPreset =
  | 'continuous'
  | 'signum'
  | 'floor'
  | 'hole'
  | 'jump'
  | 'reciprocal'
  | 'reciprocal_sq'
  | 'oscillatory';

export const OneSidedSimulatorLab: React.FC = () => {
  const [preset, setPreset] = useState<OneSidedPreset>('signum');
  const [hL, setHL] = useState(0.75);
  const [hR, setHR] = useState(0.75);
  const [syncApproach, setSyncApproach] = useState(false);

  useEffect(() => {
    if (!syncApproach) return;
    const id = window.setInterval(() => {
      setHL((v) => Math.max(0.02, v * 0.78));
      setHR((v) => {
        const next = Math.max(0.02, v * 0.78);
        if (next <= 0.025) setSyncApproach(false);
        return next;
      });
    }, 350);
    return () => window.clearInterval(id);
  }, [syncApproach]);

  const targetA = preset === 'floor' ? 2 : 0;

  const evalFn = (x: number): number | null => {
    if (preset === 'continuous') return x * x + 1;
    if (preset === 'signum') return x === 0 ? 0 : x > 0 ? 1 : -1;
    if (preset === 'floor') return Math.floor(x);
    if (preset === 'hole') return Math.abs(x) < 1e-7 ? null : (x * x + 2 * x) / x;
    if (preset === 'jump') return x < 0 ? x + 1 : x * x + 2;
    if (preset === 'reciprocal') return Math.abs(x) < 1e-5 ? null : 1 / x;
    if (preset === 'reciprocal_sq') return Math.abs(x) < 1e-5 ? null : 1 / (x * x);
    return Math.abs(x) < 1e-5 ? null : Math.sin(1 / x);
  };

  const xL = targetA - hL;
  const xR = targetA + hR;
  const yL = evalFn(xL);
  const yR = evalFn(xR);

  const markers: MarkerSpec[] = [];
  if (preset === 'signum') {
    markers.push(
      { x: 0, y: -1, kind: 'open', color: '#38bdf8', label: 'LHL=-1' },
      { x: 0, y: 0, kind: 'filled', color: '#f59e0b', label: 'f(0)=0' },
      { x: 0, y: 1, kind: 'open', color: '#34d399', label: 'RHL=+1' }
    );
  } else if (preset === 'floor') {
    markers.push(
      { x: 2, y: 1, kind: 'open', color: '#38bdf8', label: 'LHL=1' },
      { x: 2, y: 2, kind: 'filled', color: '#34d399', label: 'RHL=f(2)=2' }
    );
  } else if (preset === 'hole') {
    markers.push({ x: 0, y: 2, kind: 'open', color: '#38bdf8', label: 'Hole (0,2)' });
  } else if (preset === 'jump') {
    markers.push(
      { x: 0, y: 1, kind: 'open', color: '#38bdf8', label: 'LHL=1' },
      { x: 0, y: 2, kind: 'filled', color: '#34d399', label: 'RHL=2' }
    );
  }

  if (yL !== null && Math.abs(yL) < 12) markers.push({ x: xL, y: yL, kind: 'filled', color: '#e879f9', label: 'x_L' });
  if (yR !== null && Math.abs(yR) < 12) markers.push({ x: xR, y: yR, kind: 'filled', color: '#34d399', label: 'x_R' });

  const statusMap: Record<OneSidedPreset, { lhl: string; rhl: string; exists: string; reason: string }> = {
    continuous: { lhl: '1', rhl: '1', exists: 'Exists (= 1)', reason: 'LHL = RHL = 1 cleanly.' },
    signum: { lhl: '-1', rhl: '+1', exists: 'Does Not Exist', reason: 'LHL (-1) ≠ RHL (+1) — jump discontinuity.' },
    floor: { lhl: '1', rhl: '2', exists: 'Does Not Exist', reason: 'At integer n=2, ⌊2⁻⌋ = 1 ≠ ⌊2⁺⌋ = 2.' },
    hole: { lhl: '2', rhl: '2', exists: 'Exists (= 2)', reason: 'Both sides approach 2 even though f(0) is undefined.' },
    jump: { lhl: '1', rhl: '2', exists: 'Does Not Exist', reason: 'Left branch hits 1 while right branch starts at 2.' },
    reciprocal: { lhl: '-∞', rhl: '+∞', exists: 'Does Not Exist', reason: 'Incompatible unbounded vertical asymptote (-∞ vs +∞).' },
    reciprocal_sq: { lhl: '+∞', rhl: '+∞', exists: '+∞ (Unbounded)', reason: 'Both sides diverge to +∞ (not a finite real limit).' },
    oscillatory: { lhl: 'Oscillates in [-1,1]', rhl: 'Oscillates in [-1,1]', exists: 'Does Not Exist', reason: 'sin(1/x) swings infinitely rapidly across [-1, 1] without settling.' },
  };
  const status = statusMap[preset];

  const breaks =
    preset === 'signum' || preset === 'hole' || preset === 'jump' || preset === 'reciprocal' || preset === 'reciprocal_sq'
      ? [0]
      : preset === 'floor'
      ? [-2, -1, 0, 1, 2, 3, 4]
      : [];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 02 · Left-Hand and Right-Hand Limit Simulator
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Move x_L = a - h_L and x_R = a + h_R independently to compare one-sided limiting behaviour.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setSyncApproach(false); setHL(0.75); setHR(0.75); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'continuous', label: 'Continuous x²+1' },
          { id: 'signum', label: 'sgn(x)' },
          { id: 'floor', label: 'Floor ⌊x⌋ at x=2' },
          { id: 'hole', label: 'Hole (x²+2x)/x' },
          { id: 'jump', label: 'Jump Piecewise' },
          { id: 'reciprocal', label: '1/x Asymptote' },
          { id: 'reciprocal_sq', label: '1/x² (+∞)' },
          { id: 'oscillatory', label: 'sin(1/x) Oscillatory' },
        ] as { id: OneSidedPreset; label: string }[]).map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => { setPreset(p.id); setSyncApproach(false); }}
            className={`px-2.5 py-1.5 rounded-lg text-xs border transition-colors ${
              preset === p.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          {preset === 'oscillatory' ? (
            <div className="space-y-2">
              <FunctionGraphSVG
                initialHalfSpan={1.6}
                initialCenterX={0}
                initialCenterY={0}
                curves={[{ fn: (x) => (Math.abs(x) < 0.04 ? null : Math.sin(1 / x)), color: '#38bdf8', breaks: [0] }]}
                markers={markers}
                guides={[{ orientation: 'vertical', value: 0, color: 'rgba(148,163,184,0.5)', label: 'x=0' }]}
                ariaLabel="Oscillatory function sin(1/x) near zero"
              />
              <div className="text-[11px] text-amber-300 px-1">
                Notice: inside |x| &lt; 0.04, frequency exceeds discrete screen resolution — curves never falsely connect to a single limit!
              </div>
            </div>
          ) : (
            <FunctionGraphSVG
              initialHalfSpan={3.8}
              initialCenterX={targetA}
              initialCenterY={preset === 'floor' ? 1.5 : 0.8}
              curves={[{ fn: evalFn, color: '#38bdf8', breaks }]}
              markers={markers}
              guides={[
                { orientation: 'vertical', value: targetA, color: preset === 'reciprocal' || preset === 'reciprocal_sq' ? '#f43f5e' : 'rgba(148,163,184,0.5)', label: `a=${targetA}` },
              ]}
              ariaLabel="One-sided limit graph with left and right moving points"
            />
          )}
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-fuchsia-300">
              Left step h_L = {fmtNum(hL, 3)} (x_L = {fmtNum(xL, 3)})
              <input type="range" min={0.01} max={1.5} step={0.01} value={hL} onChange={(e) => setHL(Number(e.target.value))} className="w-full accent-fuchsia-400" />
            </label>
            <label className="block text-emerald-300">
              Right step h_R = {fmtNum(hR, 3)} (x_R = {fmtNum(xR, 3)})
              <input type="range" min={0.01} max={1.5} step={0.01} value={hR} onChange={(e) => setHR(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
            <button
              type="button"
              onClick={() => { if (hL <= 0.03) { setHL(1.2); setHR(1.2); } setSyncApproach((v) => !v); }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/30"
            >
              {syncApproach ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {syncApproach ? 'Pause Simultaneous Approach' : 'Animate Simultaneous Approach'}
            </button>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">One-Sided Comparison</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-black/30 p-2">
                <div className="text-fuchsia-300">LHL ({targetA}⁻)</div>
                <div className="font-mono text-white">{status.lhl}</div>
                <div className="text-[11px] text-slate-400">Now: {yL !== null ? fmtNum(yL, 3) : 'undef'}</div>
              </div>
              <div className="rounded-lg bg-black/30 p-2">
                <div className="text-emerald-300">RHL ({targetA}⁺)</div>
                <div className="font-mono text-white">{status.rhl}</div>
                <div className="text-[11px] text-slate-400">Now: {yR !== null ? fmtNum(yR, 3) : 'undef'}</div>
              </div>
            </div>
            <div className="font-bold text-white">Two-Sided Status: {status.exists}</div>
            <div className="text-slate-300 leading-relaxed">{status.reason}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
