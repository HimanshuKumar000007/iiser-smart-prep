import React, { useState } from 'react';
import { Sliders, GitCommit, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  computeSymmetricMargulesPoint,
  findSymmetricMargulesAzeotrope,
} from './chemSolutionsEngine';

export const Module05IdealNonIdeal: React.FC = () => {
  const [margulesA, setMargulesA] = useState<number>(1.5);
  const [p1Deg, setP1Deg] = useState<number>(80);
  const [p2Deg, setP2Deg] = useState<number>(40);
  const [x1Cur, setX1Cur] = useState<number>(0.5);

  const pt = computeSymmetricMargulesPoint(p1Deg, p2Deg, x1Cur, margulesA);
  const az = findSymmetricMargulesAzeotrope(p1Deg, p2Deg, margulesA);

  // Plot curve x1 from 0 to 1
  const pts: { x1: number; P: number; P_ideal: number }[] = [];
  for (let i = 0; i <= 40; i++) {
    const x1 = i / 40;
    const m = computeSymmetricMargulesPoint(p1Deg, p2Deg, x1, margulesA);
    pts.push({ x1, P: m.P_total, P_ideal: x1 * p1Deg + (1 - x1) * p2Deg });
  }
  const maxP = Math.max(...pts.map((p) => Math.max(p.P, p.P_ideal)), 60) * 1.1;
  const mapX = (x1: number) => 42 + x1 * 280;
  const mapY = (p: number) => 165 - (p / maxP) * 135;

  const curveNonIdeal = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x1).toFixed(1)} ${mapY(p.P).toFixed(1)}`).join(' ');
  const curveIdeal = `M ${mapX(0)} ${mapY(p2Deg)} L ${mapX(1)} ${mapY(p1Deg)}`;

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <GitCommit className="w-4 h-4" />
          5.1 Ideal Mixing, Positive/Negative Deviations &amp; Azeotropes (<InlineMath math="x_i = y_i" />)
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          An <strong className="text-white">ideal solution</strong> (e.g., benzene–toluene, n-hexane–n-heptane)
          has <InlineMath math="\Delta H_{\text{mix}} = 0" />, <InlineMath math="\Delta V_{\text{mix}} = 0" />,
          and spontaneous mixing driven purely by entropy (<InlineMath math="\Delta G_{\text{mix}} = -T\Delta S_{\text{mix}} < 0" />).
          Weaker A–B attractions raise vapour pressure (<strong className="text-amber-300">positive deviation</strong>,{' '}
          e.g., ethanol–water), potentially forming a <strong className="text-white">minimum-boiling azeotrope</strong>;
          stronger A–B attractions (H-bonding in acetone–chloroform or <InlineMath math="\text{HNO}_3\text{–H}_2\text{O}" />)
          lower vapour pressure (<strong className="text-cyan-300">negative deviation</strong>), potentially
          forming a <strong className="text-white">maximum-boiling azeotrope</strong> where{' '}
          <InlineMath math="x_i = y_i" /> prevents further distillation separation!
        </p>
        <BlockMath math={String.raw`\ln \gamma_1 = A x_2^2,\qquad \ln \gamma_2 = A x_1^2,\qquad P = x_1 \gamma_1 p_1^\circ + x_2 \gamma_2 p_2^\circ`} />
      </section>

      {/* Lab 05: Azeotrope Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 05 · Non-Ideal Deviations &amp; Azeotrope Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Symmetric Margules Activity-Coefficient Model (<InlineMath math="-1.5 \le A \le +1.5" />)
            </h3>
          </div>
          <div className="flex gap-1.5 text-xs">
            {[
              ['Positive (+1.5)', 1.5],
              ['Ideal (0)', 0],
              ['Negative (−1.5)', -1.5],
            ].map(([lbl, val]) => (
              <button
                key={String(lbl)}
                type="button"
                onClick={() => setMargulesA(Number(val))}
                className={`px-2.5 py-1.5 rounded-xl font-bold border cursor-pointer ${
                  margulesA === val
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center text-xs">
          <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#060916] p-4">
            <svg viewBox="0 0 340 192" className="w-full h-auto">
              <line x1="42" y1="22" x2="42" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <line x1="42" y1="165" x2="322" y2="165" stroke="#64748B" strokeWidth="1.5" />
              <path d={curveIdeal} fill="none" stroke="#64748B" strokeWidth="1.8" strokeDasharray="4 4" />
              <path d={curveNonIdeal} fill="none" stroke="#38BDF8" strokeWidth="3" />
              {az.exists && az.x1 !== undefined && az.P_az !== undefined && (
                <>
                  <circle cx={mapX(az.x1)} cy={mapY(az.P_az)} r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                  <text x={mapX(az.x1)} y={mapY(az.P_az) - 10} textAnchor="middle" fill="#FBBF24" fontSize="9.5" fontFamily="monospace">
                    Azeotrope x₁={az.x1.toFixed(3)}
                  </text>
                </>
              )}
              <circle cx={mapX(x1Cur)} cy={mapY(pt.P_total)} r="5" fill="#34D399" />
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 font-mono">
            <div className="grid grid-cols-2 gap-2.5 font-sans">
              <div>
                <div className="flex justify-between mb-1"><span>Margules A</span><span className="font-mono text-amber-300 font-bold">{margulesA.toFixed(2)}</span></div>
                <input type="range" min={-1.5} max={1.5} step={0.25} value={margulesA} onChange={(e) => setMargulesA(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>Liquid x₁</span><span className="font-mono text-emerald-300 font-bold">{x1Cur.toFixed(2)}</span></div>
                <input type="range" min={0} max={1} step={0.05} value={x1Cur} onChange={(e) => setX1Cur(parseFloat(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>p₁° (kPa)</span><span className="font-mono text-cyan-300">{p1Deg}</span></div>
                <input type="range" min={20} max={120} step={10} value={p1Deg} onChange={(e) => setP1Deg(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
              <div>
                <div className="flex justify-between mb-1"><span>p₂° (kPa)</span><span className="font-mono text-cyan-300">{p2Deg}</span></div>
                <input type="range" min={20} max={120} step={10} value={p2Deg} onChange={(e) => setP2Deg(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#060916] border border-white/10 space-y-1">
              <div>γ₁ = {pt.gamma1.toFixed(3)}, γ₂ = {pt.gamma2.toFixed(3)} → P = <strong className="text-cyan-300">{pt.P_total.toFixed(2)} kPa</strong></div>
              <div>Liquid x₁={pt.x1.toFixed(3)} vs Vapour y₁={pt.y1.toFixed(3)}</div>
              <div className={az.exists ? 'text-amber-300 font-bold' : 'text-emerald-300'}>
                {az.exists && az.x1 !== undefined
                  ? `${az.type === 'minimum_boiling' ? 'Minimum-Boiling' : 'Maximum-Boiling'} Azeotrope at x₁ = y₁ = ${az.x1.toFixed(4)}`
                  : 'No interior binary azeotrope under current A and p° ratio.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Pressure Maximum = Minimum-Boiling Azeotrope:</strong>{' '}
          Higher vapour pressure reaches external atmospheric pressure at a <em>lower</em> boiling temperature!
          So positive deviation gives minimum-boiling azeotropes, while negative deviation gives maximum-boiling azeotropes.
        </p>
      </div>
    </div>
  );
};
