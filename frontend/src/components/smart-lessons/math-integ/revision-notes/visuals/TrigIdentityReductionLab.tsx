import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type TrigMode = 'sin2' | 'cos2' | 'tan2' | 'product' | 'odd-even';

export const TrigIdentityReductionLab: React.FC = () => {
  const [mode, setMode] = useState<TrigMode>('sin2');
  const [k, setK] = useState<number>(2);
  const [m, setM] = useState<number>(3);
  const [n, setN] = useState<number>(1);

  const info = useMemo(() => {
    switch (mode) {
      case 'sin2':
        return {
          title: `Power Reduction: sin²(${k}x)`,
          identityLatex: String.raw`\sin^2(${k}x) = \frac{1 - \cos(${2 * k}x)}{2}`,
          integralLatex: String.raw`\int \sin^2(${k}x)\,dx = \frac{x}{2} - \frac{\sin(${2 * k}x)}{${4 * k}} + C`,
          fnOrig: (x: number) => Math.sin(k * x) ** 2,
          fnDecomp: (x: number) => 0.5 - 0.5 * Math.cos(2 * k * x),
          fnAnti: (x: number) => 0.5 * x - Math.sin(2 * k * x) / (4 * k),
          strategy: 'Half-angle identity replaces degree-2 sine with linear cosine at double frequency.',
        };
      case 'cos2':
        return {
          title: `Power Reduction: cos²(${k}x)`,
          identityLatex: String.raw`\cos^2(${k}x) = \frac{1 + \cos(${2 * k}x)}{2}`,
          integralLatex: String.raw`\int \cos^2(${k}x)\,dx = \frac{x}{2} + \frac{\sin(${2 * k}x)}{${4 * k}} + C`,
          fnOrig: (x: number) => Math.cos(k * x) ** 2,
          fnDecomp: (x: number) => 0.5 + 0.5 * Math.cos(2 * k * x),
          fnAnti: (x: number) => 0.5 * x + Math.sin(2 * k * x) / (4 * k),
          strategy: 'Note the + sign for cos² vs − sign for sin². Their sum is 1 everywhere.',
        };
      case 'tan2':
        return {
          title: `Pythagorean Reduction: tan²(${k}x)`,
          identityLatex: String.raw`\tan^2(${k}x) = \sec^2(${k}x) - 1`,
          integralLatex: String.raw`\int \tan^2(${k}x)\,dx = \frac{\tan(${k}x)}{${k}} - x + C`,
          fnOrig: (x: number) => (Math.abs(Math.cos(k * x)) < 0.25 ? null : Math.tan(k * x) ** 2),
          fnDecomp: (x: number) => (Math.abs(Math.cos(k * x)) < 0.25 ? null : 1 / Math.cos(k * x) ** 2 - 1),
          fnAnti: (x: number) => (Math.abs(Math.cos(k * x)) < 0.25 ? null : Math.tan(k * x) / k - x),
          strategy: 'Never write tan³(x)/3! Replace tan² = sec² − 1 because sec² has known antiderivative tan.',
        };
      case 'product': {
        const same = m === n;
        return {
          title: `Product-to-Sum: sin(${m}x) cos(${n}x)`,
          identityLatex: same
            ? String.raw`\sin(${m}x)\cos(${m}x) = \frac{1}{2}\sin(${2 * m}x)`
            : String.raw`\sin(${m}x)\cos(${n}x) = \frac{1}{2}\left[\sin(${m + n}x) + \sin(${m - n}x)\right]`,
          integralLatex: same
            ? String.raw`\int \sin(${m}x)\cos(${m}x)\,dx = -\frac{\cos(${2 * m}x)}{${4 * m}} + C`
            : String.raw`\int \sin(${m}x)\cos(${n}x)\,dx = -\frac{\cos(${m + n}x)}{${2 * (m + n)}} - \frac{\cos(${m - n}x)}{${2 * (m - n)}} + C`,
          fnOrig: (x: number) => Math.sin(m * x) * Math.cos(n * x),
          fnDecomp: (x: number) => 0.5 * (Math.sin((m + n) * x) + Math.sin((m - n) * x)),
          fnAnti: (x: number) =>
            same
              ? -Math.cos(2 * m * x) / (4 * m)
              : -Math.cos((m + n) * x) / (2 * (m + n)) - Math.cos((m - n) * x) / (2 * (m - n)),
          strategy: same
            ? 'When m = n, the (m − n) = 0 frequency vanishes so NEVER divide by 2(m − n) = 0!'
            : 'Sum & difference frequencies (m + n) and (m − n) split the product cleanly.',
        };
      }
      case 'odd-even':
        return {
          title: 'Odd Power Peeling: sin³(x) cos²(x)',
          identityLatex: String.raw`\sin^3 x \cos^2 x = (1 - \cos^2 x)\cos^2 x \cdot \sin x`,
          integralLatex: String.raw`\int \sin^3 x\cos^2 x\,dx = -\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C \quad (u = \cos x)`,
          fnOrig: (x: number) => Math.sin(x) ** 3 * Math.cos(x) ** 2,
          fnDecomp: (x: number) => (1 - Math.cos(x) ** 2) * Math.cos(x) ** 2 * Math.sin(x),
          fnAnti: (x: number) => -(Math.cos(x) ** 3) / 3 + Math.cos(x) ** 5 / 5,
          strategy: 'Peel ONE factor from the ODD power (sin x dx) to form du = −sin x dx; convert remaining sin² x = 1 − cos² x.',
        };
    }
  }, [mode, k, m, n]);

  const W = 460;
  const H = 200;
  const pad = { l: 38, r: 16, t: 16, b: 26 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;
  const xMin = -Math.PI;
  const xMax = Math.PI;
  const yMin = mode === 'tan2' ? -2 : -1.5;
  const yMax = mode === 'tan2' ? 5 : 1.5;

  const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
  const sy = (y: number) => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;

  const pathFor = (fn: (x: number) => number | null) => {
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 120; i++) {
      const x = xMin + (i / 120) * (xMax - xMin);
      const y = fn(x);
      if (y === null || !Number.isFinite(y) || y < yMin - 0.5 || y > yMax + 0.5) {
        up = true;
        continue;
      }
      pts.push(`${up ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      up = false;
    }
    return pts.join(' ');
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 05 Lab · Trig Identity &amp; Waveform Analyzer
          </span>
          <h4 className="text-sm font-bold text-white font-heading">{info.title}</h4>
        </div>
        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {([
            { id: 'sin2', label: 'sin²(kx)' },
            { id: 'cos2', label: 'cos²(kx)' },
            { id: 'tan2', label: 'tan²(kx)' },
            { id: 'product', label: 'sin(mx)cos(nx)' },
            { id: 'odd-even', label: 'sin³x cos²x' },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={`px-2 py-1 rounded-lg text-xs font-mono cursor-pointer transition ${
                mode === t.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Trig identity decomposition waveform">
            <line x1={pad.l} y1={sy(0)} x2={pad.l + pw} y2={sy(0)} stroke="#334155" strokeWidth={1} />
            <line x1={sx(0)} y1={pad.t} x2={sx(0)} y2={pad.t + ph} stroke="#334155" strokeWidth={1} />
            <path d={pathFor(info.fnOrig)} fill="none" stroke="#22d3ee" strokeWidth={3} strokeOpacity={0.55} />
            <path d={pathFor(info.fnDecomp)} fill="none" stroke="#f59e0b" strokeWidth={1.6} strokeDasharray="4 3" />
            <path d={pathFor(info.fnAnti)} fill="none" stroke="#34d399" strokeWidth={2} />
            <text x={pad.l + 6} y={pad.t + 12} fill="#94a3b8" fontSize={9}>
              Cyan: Original · Amber dashed: Reduced Identity (exact match) · Emerald: Antiderivative
            </text>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          {(mode === 'sin2' || mode === 'cos2' || mode === 'tan2') && (
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-300">Frequency k:</span>
                <span className="text-cyan-300 font-bold">{k}</span>
              </div>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={k}
                onChange={(e) => setK(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          )}

          {mode === 'product' && (
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">m = {m}, n = {n}</span>
                {m === n && <span className="text-rose-300 text-[10px]">m = n special case!</span>}
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={m}
                onChange={(e) => setM(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={n}
                onChange={(e) => setN(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}

          <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-2 text-center overflow-x-auto">
            <div className="text-[10px] uppercase text-amber-300 font-bold">Step 1: Trig Identity</div>
            <InlineMath math={info.identityLatex} />
            <div className="text-[10px] uppercase text-emerald-300 font-bold pt-2 border-t border-white/10">Step 2: Antiderivative</div>
            <BlockMath math={info.integralLatex} />
          </div>

          <p className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-sans text-emerald-200">
            {info.strategy}
          </p>
        </div>
      </div>
    </div>
  );
};
