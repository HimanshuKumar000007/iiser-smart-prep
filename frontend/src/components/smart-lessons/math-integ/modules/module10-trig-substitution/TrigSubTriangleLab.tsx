import React, { useMemo, useState } from 'react';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type TrigSubMode = 'a2_minus_x2' | 'x2_plus_a2' | 'x2_minus_a2';

export const TrigSubTriangleLab: React.FC = () => {
  const [mode, setMode] = useState<TrigSubMode>('a2_minus_x2');
  const [paramA, setParamA] = useState<number>(3);
  const [xVal, setXVal] = useState<number>(1.8);

  const validX = useMemo(() => {
    if (mode === 'a2_minus_x2') return Math.max(0.2, Math.min(paramA - 0.15, Math.abs(xVal)));
    if (mode === 'x2_plus_a2') return Math.max(0.2, Math.abs(xVal));
    return Math.max(paramA + 0.2, Math.abs(xVal));
  }, [mode, paramA, xVal]);

  const info = useMemo(() => {
    if (mode === 'a2_minus_x2') {
      const theta = Math.asin(validX / paramA);
      const adj = Math.sqrt(paramA * paramA - validX * validX);
      return {
        radTex: String.raw`\sqrt{${fmtNum(paramA, 1)}^2 - x^2}`,
        subTex: String.raw`x = ${fmtNum(paramA, 1)}\sin\theta,\quad dx = ${fmtNum(paramA, 1)}\cos\theta\,d\theta`,
        simpTex: String.raw`\sqrt{a^2-x^2} = a|\cos\theta| = ${fmtNum(paramA, 1)}\cos\theta \quad \left(-\frac{\pi}{2}\le\theta\le\frac{\pi}{2}\right)`,
        opp: validX,
        adj,
        hyp: paramA,
        oppLbl: `x = ${fmtNum(validX, 2)}`,
        adjLbl: `√(a²−x²) = ${fmtNum(adj, 2)}`,
        hypLbl: `a = ${fmtNum(paramA, 1)}`,
        theta,
        backNote: 'Opposite = x, Hypotenuse = a ⇒ sin θ = x/a, cos θ = √(a² − x²)/a.',
      };
    }

    if (mode === 'x2_plus_a2') {
      const theta = Math.atan(validX / paramA);
      const hyp = Math.sqrt(validX * validX + paramA * paramA);
      return {
        radTex: String.raw`\sqrt{x^2 + ${fmtNum(paramA, 1)}^2}`,
        subTex: String.raw`x = ${fmtNum(paramA, 1)}\tan\theta,\quad dx = ${fmtNum(paramA, 1)}\sec^2\theta\,d\theta`,
        simpTex: String.raw`\sqrt{x^2+a^2} = a|\sec\theta| = ${fmtNum(paramA, 1)}\sec\theta \quad \left(-\frac{\pi}{2}<\theta<\frac{\pi}{2}\right)`,
        opp: validX,
        adj: paramA,
        hyp,
        oppLbl: `x = ${fmtNum(validX, 2)}`,
        adjLbl: `a = ${fmtNum(paramA, 1)}`,
        hypLbl: `√(x²+a²) = ${fmtNum(hyp, 2)}`,
        theta,
        backNote: 'Opposite = x, Adjacent = a ⇒ tan θ = x/a, sec θ = √(x² + a²)/a.',
      };
    }

    // x^2 - a^2, x > a
    const theta = Math.acos(paramA / validX);
    const opp = Math.sqrt(validX * validX - paramA * paramA);
    return {
      radTex: String.raw`\sqrt{x^2 - ${fmtNum(paramA, 1)}^2}`,
      subTex: String.raw`x = ${fmtNum(paramA, 1)}\sec\theta,\quad dx = ${fmtNum(paramA, 1)}\sec\theta\tan\theta\,d\theta`,
      simpTex: String.raw`\sqrt{x^2-a^2} = a|\tan\theta| = ${fmtNum(paramA, 1)}\tan\theta \quad \left(0\le\theta<\frac{\pi}{2}\text{ for } x\ge a\right)`,
      opp,
      adj: paramA,
      hyp: validX,
      oppLbl: `√(x²−a²) = ${fmtNum(opp, 2)}`,
      adjLbl: `a = ${fmtNum(paramA, 1)}`,
      hypLbl: `x = ${fmtNum(validX, 2)}`,
      theta,
      backNote: 'Hypotenuse = x, Adjacent = a ⇒ sec θ = x/a, tan θ = √(x² − a²)/a (for x < -a, tan θ ≤ 0 on (π/2, π]).',
    };
  }, [mode, paramA, validX]);

  // Scale right triangle proportionally to actual side lengths!
  const maxLeg = Math.max(info.adj, info.opp, 1);
  const scale = 145 / maxLeg;
  const wPx = Math.max(25, info.adj * scale * 0.85);
  const hPx = Math.max(25, info.opp * scale * 0.85);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 10
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Trigonometric Substitution and Right-Triangle Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['a2_minus_x2', '√(a² − x²) → x = a sin θ'],
            ['x2_plus_a2', '√(x² + a²) → x = a tan θ'],
            ['x2_minus_a2', '√(x² − a²) → x = a sec θ'],
          ] as [TrigSubMode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setXVal(m === 'x2_minus_a2' ? paramA + 1.2 : paramA * 0.6);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              mode === m ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-6 rounded-2xl bg-[#050814] border border-white/10 p-4">
          <div className="text-[11px] font-bold text-slate-400 mb-2">
            Metric Right Triangle (x &gt; 0 branch, θ = {fmtNum((info.theta * 180) / Math.PI, 1)}°)
          </div>
          <svg viewBox="0 0 280 210" className="w-full h-auto">
            {(() => {
              const x0 = 55;
              const y0 = 175;
              const x1 = x0 + wPx;
              const y2 = y0 - hPx;
              return (
                <g>
                  <polygon points={`${x0},${y0} ${x1},${y0} ${x1},${y2}`} fill="rgba(56,189,248,0.14)" stroke="#38BDF8" strokeWidth={2.2} />
                  <polyline points={`${x1 - 12},${y0} ${x1 - 12},${y0 - 12} ${x1},${y0 - 12}`} fill="none" stroke="#FBBF24" strokeWidth={1.5} />
                  <text x={(x0 + x1) / 2} y={y0 + 16} textAnchor="middle" fill="#34D399" fontSize={10} fontFamily="monospace">{info.adjLbl}</text>
                  <text x={x1 + 8} y={(y0 + y2) / 2} fill="#FBBF24" fontSize={10} fontFamily="monospace">{info.oppLbl}</text>
                  <text x={(x0 + x1) / 2 - 22} y={(y0 + y2) / 2 - 8} fill="#A78BFA" fontSize={10} fontFamily="monospace">{info.hypLbl}</text>
                  <text x={x0 + 22} y={y0 - 8} fill="#38BDF8" fontSize={10} fontFamily="monospace">θ</text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-white overflow-x-auto">
            <div><span className="text-slate-400">Radical: </span><InlineMath math={info.radTex} /></div>
            <div><span className="text-amber-300">Substitute: </span><InlineMath math={info.subTex} /></div>
            <div><span className="text-emerald-300">Simplifies: </span><InlineMath math={info.simpTex} /></div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            <div>
              <div className="flex justify-between"><span>Constant a (&gt; 0)</span><span className="font-mono text-cyan-300">{fmtNum(paramA, 1)}</span></div>
              <input type="range" min={1.5} max={5} step={0.5} value={paramA} onChange={(e) => setParamA(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div>
              <div className="flex justify-between"><span>Side input x</span><span className="font-mono text-amber-300">{fmtNum(validX, 2)}</span></div>
              <input
                type="range"
                min={mode === 'x2_minus_a2' ? paramA + 0.2 : 0.2}
                max={mode === 'a2_minus_x2' ? paramA - 0.15 : paramA + 4}
                step={0.1}
                value={validX}
                onChange={(e) => setXVal(parseFloat(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 text-emerald-100 leading-relaxed">
            <strong>Triangle Back-Substitution:</strong> {info.backNote}
          </div>
        </div>
      </div>
    </div>
  );
};
