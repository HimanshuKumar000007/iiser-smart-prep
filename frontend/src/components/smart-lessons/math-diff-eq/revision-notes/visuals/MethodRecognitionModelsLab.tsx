import React, { useMemo, useState } from 'react';
import { GitFork, Thermometer, Atom, Crosshair, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { evalGrowthDecay, evalNewtonCooling } from '../../diffEqEngine';

type LabTab = 'classifier' | 'cooling' | 'decay' | 'orthogonal';

interface ClassifierItem {
  id: string;
  label: string;
  eqTex: string;
  checks: { name: string; pass: boolean; note: string }[];
  bestMethod: string;
  solutionTex: string;
}

const CLASSIFIER_ITEMS: ClassifierItem[] = [
  {
    id: 'sep-exp',
    label: "y' = e^(x−y) + x²e^(−y)",
    eqTex: String.raw`\frac{dy}{dx} = e^{x-y} + x^2 e^{-y} = e^{-y}(e^x + x^2)`,
    checks: [
      { name: 'Separable?', pass: true, note: 'Factors cleanly as f(x)g(y) = (eˣ + x²)·e⁻ʸ' },
      { name: 'Homogeneous?', pass: false, note: 'Transcendental e^(x−y) not invariant under (λx, λy)' },
      { name: 'Linear in y?', pass: false, note: 'Nonlinear e⁻ʸ term' },
      { name: 'Linear in x?', pass: false, note: 'Nonlinear eˣ + x²' },
    ],
    bestMethod: 'Separation of Variables (Fastest!)',
    solutionTex: String.raw`e^y = e^x + \frac{x^3}{3} + C`,
  },
  {
    id: 'overlap-homog-lin',
    label: "xy' − y = x² cos x",
    eqTex: String.raw`x\frac{dy}{dx} - y = x^2\cos x \iff \frac{dy}{dx} - \frac{1}{x}y = x\cos x`,
    checks: [
      { name: 'Separable?', pass: false, note: 'Cannot separate y/x + x cos x' },
      { name: 'Homogeneous?', pass: false, note: 'x cos x breaks F(y/x) scaling' },
      { name: 'Linear in y?', pass: true, note: 'P(x) = −1/x, Q(x) = x cos x ⇒ μ(x) = 1/x' },
      { name: 'Exact Inspection?', pass: true, note: 'Divide by x²: d(y/x) = cos x dx!' },
    ],
    bestMethod: 'Linear in y OR Exact Quotient d(y/x)',
    solutionTex: String.raw`\frac{y}{x} = \sin x + C \implies y = x\sin x + Cx`,
  },
  {
    id: 'homog-ratio',
    label: "y' = (x² + y²) / (xy)",
    eqTex: String.raw`\frac{dy}{dx} = \frac{x^2 + y^2}{xy} = \frac{x}{y} + \frac{y}{x}`,
    checks: [
      { name: 'Separable?', pass: false, note: 'Ratio sum x/y + y/x cannot factor' },
      { name: 'Homogeneous?', pass: true, note: 'Degree-0 in (x, y) ⇒ substitute y = vx' },
      { name: 'Linear in y?', pass: false, note: 'Contains 1/y term' },
      { name: 'Bernoulli?', pass: true, note: 'Also y′ − (1/x)y = x y⁻¹ (Bernoulli n = −1)' },
    ],
    bestMethod: 'Homogeneous (y = vx) or Bernoulli',
    solutionTex: String.raw`v\,dv = \frac{dx}{x} \implies y^2 = 2x^2(\ln|x| + C)`,
  },
  {
    id: 'lin-x-flip',
    label: "(1 + y²) dx + (x − tan⁻¹y) dy = 0",
    eqTex: String.raw`(1 + y^2)\frac{dx}{dy} + x = \tan^{-1}y \iff \frac{dx}{dy} + \frac{1}{1+y^2}x = \frac{\tan^{-1}y}{1+y^2}`,
    checks: [
      { name: 'Separable?', pass: false, note: 'x and tan⁻¹y coupled additively' },
      { name: 'Homogeneous?', pass: false, note: 'Non-homogeneous 1 + y² and tan⁻¹y' },
      { name: 'Linear in y?', pass: false, note: 'In dy/dx, y appears inside tan⁻¹y and 1+y²' },
      { name: 'Linear in x?', pass: true, note: 'P(y) = 1/(1+y²), μ(y) = e^(tan⁻¹y)' },
    ],
    bestMethod: 'Linear in x: dx/dy + P(y)x = Q(y)',
    solutionTex: String.raw`x\,e^{\tan^{-1}y} = (\tan^{-1}y - 1)e^{\tan^{-1}y} + C`,
  },
  {
    id: 'exact-polar',
    label: "x dy − y dx = (x² + y²) dx",
    eqTex: String.raw`\frac{x\,dy - y\,dx}{x^2 + y^2} = dx \implies d\!\left(\tan^{-1}\frac{y}{x}\right) = dx`,
    checks: [
      { name: 'Separable?', pass: false, note: 'Mixed x, y terms' },
      { name: 'Homogeneous?', pass: false, note: 'LHS deg 1, RHS deg 2 (not degree-0)' },
      { name: 'Linear in y?', pass: false, note: 'Contains y²' },
      { name: 'Exact Inspection?', pass: true, note: 'Divide by x² + y² to spot d(tan⁻¹(y/x))!' },
    ],
    bestMethod: 'Exact Differential Inspection (10-Sec Trick!)',
    solutionTex: String.raw`\tan^{-1}\left(\frac{y}{x}\right) = x + C \implies y = x\tan(x + C)`,
  },
];

type OrthoFamilyId = 'circles' | 'parabolas' | 'hyperbolas';

export const MethodRecognitionModelsLab: React.FC = () => {
  const [tab, setTab] = useState<LabTab>('classifier');
  const [clsId, setClsId] = useState<string>('overlap-homog-lin');

  // Cooling params
  const [t0, setT0] = useState<number>(95);
  const [ts, setTs] = useState<number>(25);
  const [coolK, setCoolK] = useState<number>(0.18);
  const [coolT, setCoolT] = useState<number>(6);

  // Decay/Growth params
  const [gdMode, setGdMode] = useState<'decay' | 'growth'>('decay');
  const [n0, setN0] = useState<number>(100);
  const [gdK, setGdK] = useState<number>(0.22);
  const [gdT, setGdT] = useState<number>(5);

  // Orthogonal trajectories
  const [orthoId, setOrthoId] = useState<OrthoFamilyId>('circles');

  const clsItem = CLASSIFIER_ITEMS.find((c) => c.id === clsId) ?? CLASSIFIER_ITEMS[0];
  const coolRes = useMemo(() => evalNewtonCooling(t0, ts, coolK, coolT), [t0, ts, coolK, coolT]);
  const gdRes = useMemo(() => evalGrowthDecay(gdMode, n0, gdK, gdT), [gdMode, n0, gdK, gdT]);

  // SVG constants for Cooling / Decay / Ortho
  const W = 440;
  const H = 225;
  const pad = { l: 40, r: 16, t: 18, b: 28 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  // Cooling curve points (t from 0 to 20)
  const coolPath = useMemo(() => {
    const pts: string[] = [];
    const maxY = Math.max(t0, ts, 100);
    const minY = Math.min(t0, ts, 0);
    const spanY = Math.max(10, maxY - minY);
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * 20;
      const val = evalNewtonCooling(t0, ts, coolK, t).currentT;
      const sx = pad.l + (t / 20) * plotW;
      const sy = pad.t + plotH - ((val - minY) / spanY) * plotH;
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return { pts: pts.join(' '), minY, spanY };
  }, [t0, ts, coolK]);

  // Growth / Decay curve points (t from 0 to 12)
  const gdPath = useMemo(() => {
    const pts: string[] = [];
    const maxN = gdMode === 'decay' ? Math.max(10, n0 * 1.1) : Math.max(20, n0 * Math.exp(gdK * 12));
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * 12;
      const val = evalGrowthDecay(gdMode, n0, gdK, t).currentN;
      const sx = pad.l + (t / 12) * plotW;
      const sy = pad.t + plotH - (Math.min(val, maxN) / maxN) * plotH;
      pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
    }
    return { pts: pts.join(' '), maxN };
  }, [gdMode, n0, gdK]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 08 Lab: Method Classifier, Physics Models &amp; Orthogonal Trajectories
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            5-Gate Diagnostic Router + Newton Cooling, Radioactive Decay &amp; 90° Curve Families
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setT0(95);
            setTs(25);
            setCoolK(0.18);
            setCoolT(6);
            setN0(100);
            setGdK(0.22);
            setGdT(5);
          }}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10">
        {[
          { id: 'classifier', label: 'Method Classifier', icon: GitFork },
          { id: 'cooling', label: 'Newton Cooling', icon: Thermometer },
          { id: 'decay', label: 'Growth & Half-Life', icon: Atom },
          { id: 'orthogonal', label: 'Orthogonal Trajectories', icon: Crosshair },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as LabTab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer flex items-center gap-1.5 ${
                tab === item.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/50 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: METHOD CLASSIFIER */}
      {tab === 'classifier' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {CLASSIFIER_ITEMS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setClsId(c.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
                  clsId === c.id
                    ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold'
                    : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <BlockMath math={clsItem.eqTex} className="!my-0 !py-2.5" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {clsItem.checks.map((chk, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-xl border flex items-start gap-2 ${
                  chk.pass
                    ? 'bg-emerald-950/20 border-emerald-500/35'
                    : 'bg-[#090D22] border-white/10'
                }`}
              >
                {chk.pass ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400/70 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className={`font-bold font-mono ${chk.pass ? 'text-emerald-300' : 'text-slate-400'}`}>
                    {chk.name}
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{chk.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-cyan-950/25 border border-cyan-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-[10px] font-mono uppercase text-amber-300 font-bold block">
                Optimal Strategy
              </span>
              <span className="font-bold text-white font-heading">{clsItem.bestMethod}</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-cyan-200">
              <InlineMath math={clsItem.solutionTex} />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NEWTON COOLING */}
      {tab === 'cooling' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 rounded-xl bg-[#050814] border border-white/10 p-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block font-mono" role="img" aria-label="Newton cooling curve">
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />
              <line x1={pad.l} y1={pad.t + plotH} x2={pad.l + plotW} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />

              {/* Ambient Asymptote Ts */}
              <line
                x1={pad.l}
                y1={pad.t + plotH - ((ts - coolPath.minY) / coolPath.spanY) * plotH}
                x2={pad.l + plotW}
                y2={pad.t + plotH - ((ts - coolPath.minY) / coolPath.spanY) * plotH}
                stroke="#34d399"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />
              <text
                x={pad.l + 8}
                y={pad.t + plotH - ((ts - coolPath.minY) / coolPath.spanY) * plotH - 6}
                fill="#34d399"
                fontSize="9.5"
              >
                Ambient Tₛ = {ts}°C
              </text>

              <polyline points={coolPath.pts} fill="none" stroke="#22d3ee" strokeWidth="2.6" />

              {/* Probe marker */}
              <circle
                cx={pad.l + (coolT / 20) * plotW}
                cy={pad.t + plotH - ((coolRes.currentT - coolPath.minY) / coolPath.spanY) * plotH}
                r="5"
                fill="#fbbf24"
                stroke="#050814"
                strokeWidth="1.5"
              />
              <text x={pad.l + plotW - 18} y={H - 8} fill="#94a3b8" fontSize="9">t</text>
              <text x={10} y={pad.t + 10} fill="#94a3b8" fontSize="9">T(t)</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
              <BlockMath math={String.raw`T(t) = T_s + (T_0 - T_s)e^{-kt}`} className="!my-0 !py-1.5" />
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex justify-between"><span>Initial <InlineMath math="T_0" /></span><span className="font-mono text-amber-300">{t0}°C</span></div>
              <input type="range" min={0} max={100} step={5} value={t0} onChange={(e) => setT0(Number(e.target.value))} className="w-full accent-amber-400" />
              <div className="flex justify-between"><span>Ambient <InlineMath math="T_s" /></span><span className="font-mono text-emerald-300">{ts}°C</span></div>
              <input type="range" min={0} max={50} step={5} value={ts} onChange={(e) => setTs(Number(e.target.value))} className="w-full accent-emerald-400" />
              <div className="flex justify-between"><span>Rate <InlineMath math="k" /></span><span className="font-mono text-cyan-300">{coolK.toFixed(2)} min⁻¹</span></div>
              <input type="range" min={0.05} max={0.5} step={0.01} value={coolK} onChange={(e) => setCoolK(Number(e.target.value))} className="w-full accent-cyan-400" />
              <div className="flex justify-between"><span>Time <InlineMath math="t" /></span><span className="font-mono text-white">{coolT} min</span></div>
              <input type="range" min={0} max={20} step={0.5} value={coolT} onChange={(e) => setCoolT(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 font-mono text-[11px] space-y-1">
              <div>T({coolT}) = <strong className="text-amber-300">{coolRes.currentT.toFixed(2)}°C</strong></div>
              <div>Rate dT/dt = <strong className="text-cyan-300">{coolRes.rate.toFixed(2)} °C/min</strong></div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GROWTH & HALF-LIFE */}
      {tab === 'decay' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-7 rounded-xl bg-[#050814] border border-white/10 p-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block font-mono" role="img" aria-label="Growth and decay curve">
              <line x1={pad.l} y1={pad.t} x2={pad.l} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />
              <line x1={pad.l} y1={pad.t + plotH} x2={pad.l + plotW} y2={pad.t + plotH} stroke="#334155" strokeWidth="1.2" />

              {gdRes.halfLifeOrDoubling !== null && gdRes.halfLifeOrDoubling <= 12 && (
                <g>
                  <line
                    x1={pad.l + (gdRes.halfLifeOrDoubling / 12) * plotW}
                    y1={pad.t}
                    x2={pad.l + (gdRes.halfLifeOrDoubling / 12) * plotW}
                    y2={pad.t + plotH}
                    stroke="#34d399"
                    strokeDasharray="4 4"
                    strokeWidth="1.4"
                  />
                  <text
                    x={pad.l + (gdRes.halfLifeOrDoubling / 12) * plotW + 5}
                    y={pad.t + 14}
                    fill="#34d399"
                    fontSize="9"
                  >
                    {gdMode === 'decay' ? 'T½' : 'T₂'} = {gdRes.halfLifeOrDoubling.toFixed(2)}
                  </text>
                </g>
              )}

              <polyline points={gdPath.pts} fill="none" stroke="#22d3ee" strokeWidth="2.6" />
              <circle
                cx={pad.l + (gdT / 12) * plotW}
                cy={pad.t + plotH - (Math.min(gdRes.currentN, gdPath.maxN) / gdPath.maxN) * plotH}
                r="5"
                fill="#fbbf24"
                stroke="#050814"
                strokeWidth="1.5"
              />
              <text x={pad.l + plotW - 18} y={H - 8} fill="#94a3b8" fontSize="9">t</text>
              <text x={10} y={pad.t + 10} fill="#94a3b8" fontSize="9">N(t)</text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-2.5 text-xs">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setGdMode('decay')}
                className={`flex-1 py-1.5 rounded-lg font-mono border cursor-pointer ${
                  gdMode === 'decay' ? 'bg-rose-500/20 border-rose-400/50 text-rose-200 font-bold' : 'bg-[#090D22] border-white/10 text-white/60'
                }`}
              >
                Decay (−λN)
              </button>
              <button
                type="button"
                onClick={() => setGdMode('growth')}
                className={`flex-1 py-1.5 rounded-lg font-mono border cursor-pointer ${
                  gdMode === 'growth' ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 font-bold' : 'bg-[#090D22] border-white/10 text-white/60'
                }`}
              >
                Growth (+kN)
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex justify-between"><span>Initial <InlineMath math="N_0" /></span><span className="font-mono text-amber-300">{n0}</span></div>
              <input type="range" min={10} max={200} step={10} value={n0} onChange={(e) => setN0(Number(e.target.value))} className="w-full accent-amber-400" />
              <div className="flex justify-between"><span>Constant <InlineMath math="k" /></span><span className="font-mono text-cyan-300">{gdK.toFixed(2)}</span></div>
              <input type="range" min={0.05} max={0.45} step={0.01} value={gdK} onChange={(e) => setGdK(Number(e.target.value))} className="w-full accent-cyan-400" />
              <div className="flex justify-between"><span>Time <InlineMath math="t" /></span><span className="font-mono text-white">{gdT}</span></div>
              <input type="range" min={0} max={12} step={0.5} value={gdT} onChange={(e) => setGdT(Number(e.target.value))} className="w-full accent-cyan-400" />
            </div>

            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 font-mono text-[11px] space-y-1">
              <div>N({gdT}) = <strong className="text-amber-300">{gdRes.currentN.toFixed(2)}</strong></div>
              <div>
                {gdMode === 'decay' ? 'Half-life T½ = ln(2)/λ = ' : 'Doubling Time T₂ = ln(2)/k = '}
                <strong className="text-emerald-300">
                  {gdRes.halfLifeOrDoubling !== null ? gdRes.halfLifeOrDoubling.toFixed(2) : '∞'}
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ORTHOGONAL TRAJECTORIES */}
      {tab === 'orthogonal' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'circles', label: 'Circles x² + y² = c' },
              { id: 'parabolas', label: 'Parabolas y = cx²' },
              { id: 'hyperbolas', label: 'Hyperbolas xy = c' },
            ].map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setOrthoId(o.id as OrthoFamilyId)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                  orthoId === o.id
                    ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                    : 'bg-[#090D22] text-white/60 border-white/10 hover:text-white'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 rounded-xl bg-[#050814] border border-white/10 p-2">
              <svg viewBox="0 0 320 220" className="w-full h-auto block font-mono" role="img" aria-label="Orthogonal trajectories intersection">
                <line x1="160" y1="10" x2="160" y2="210" stroke="#334155" strokeWidth="1" />
                <line x1="10" y1="110" x2="310" y2="110" stroke="#334155" strokeWidth="1" />

                {orthoId === 'circles' && (
                  <g>
                    {[28, 52, 76, 98].map((r) => (
                      <circle key={r} cx="160" cy="110" r={r} fill="none" stroke="#22d3ee" strokeWidth="1.6" />
                    ))}
                    {[0, 30, 60, 90, 120, 150].map((deg) => {
                      const rad = (deg * Math.PI) / 180;
                      const dx = Math.cos(rad) * 110;
                      const dy = Math.sin(rad) * 100;
                      return (
                        <line
                          key={deg}
                          x1={160 - dx}
                          y1={110 - dy}
                          x2={160 + dx}
                          y2={110 + dy}
                          stroke="#fbbf24"
                          strokeWidth="1.4"
                          strokeDasharray="4 3"
                        />
                      );
                    })}
                  </g>
                )}

                {orthoId === 'parabolas' && (
                  <g>
                    {[-1.2, -0.5, 0.5, 1.2].map((cParam) => {
                      const pts: string[] = [];
                      for (let i = -30; i <= 30; i++) {
                        const x = i / 10;
                        const y = cParam * x * x;
                        const sx = 160 + x * 42;
                        const sy = 110 - y * 36;
                        if (sy >= 8 && sy <= 212) pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
                      }
                      return <polyline key={cParam} points={pts.join(' ')} fill="none" stroke="#22d3ee" strokeWidth="1.6" />;
                    })}
                    {[1.2, 2.2, 3.4].map((k2) => (
                      <ellipse
                        key={k2}
                        cx="160"
                        cy="110"
                        rx={Math.sqrt(k2) * 42}
                        ry={Math.sqrt(k2 / 2) * 36}
                        fill="none"
                        stroke="#fbbf24"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                      />
                    ))}
                  </g>
                )}

                {orthoId === 'hyperbolas' && (
                  <g>
                    {[-1.2, -0.4, 0.4, 1.2].map((cVal) => {
                      const posPts: string[] = [];
                      const negPts: string[] = [];
                      for (let i = 2; i <= 40; i++) {
                        const x = i / 12;
                        const y = cVal / x;
                        const sy = 110 - y * 32;
                        if (sy >= 8 && sy <= 212) posPts.push(`${(160 + x * 40).toFixed(1)},${sy.toFixed(1)}`);
                        const syNeg = 110 - (-cVal / x) * 32;
                        if (syNeg >= 8 && syNeg <= 212) negPts.push(`${(160 - x * 40).toFixed(1)},${syNeg.toFixed(1)}`);
                      }
                      return (
                        <g key={cVal}>
                          <polyline points={posPts.join(' ')} fill="none" stroke="#22d3ee" strokeWidth="1.6" />
                          <polyline points={negPts.join(' ')} fill="none" stroke="#22d3ee" strokeWidth="1.6" />
                        </g>
                      );
                    })}
                    {[0.6, 1.5].map((k) => {
                      const rPts: string[] = [];
                      const lPts: string[] = [];
                      for (let i = -30; i <= 30; i++) {
                        const y = i / 12;
                        const x = Math.sqrt(k + y * y);
                        const sxR = 160 + x * 40;
                        const sxL = 160 - x * 40;
                        const sy = 110 - y * 32;
                        if (sxR <= 312 && sy >= 8 && sy <= 212) rPts.push(`${sxR.toFixed(1)},${sy.toFixed(1)}`);
                        if (sxL >= 8 && sy >= 8 && sy <= 212) lPts.push(`${sxL.toFixed(1)},${sy.toFixed(1)}`);
                      }
                      return (
                        <g key={k}>
                          <polyline points={rPts.join(' ')} fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3" />
                          <polyline points={lPts.join(' ')} fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3" />
                        </g>
                      );
                    })}
                  </g>
                )}

                <text x="12" y="20" fill="#22d3ee" fontSize="9">Given Family</text>
                <text x="12" y="33" fill="#fbbf24" fontSize="9">Orthogonal (90°)</text>
              </svg>
            </div>

            <div className="lg:col-span-6 space-y-2 text-xs">
              {orthoId === 'circles' && (
                <>
                  <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
                    <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold mb-1">Step 1: ODE of Given Circles</div>
                    <InlineMath math={String.raw`x^2 + y^2 = c \implies \frac{dy}{dx} = -\frac{x}{y}`} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30">
                    <div className="text-[10px] font-mono uppercase text-amber-300 font-bold mb-1">Step 2: Replace dy/dx by −dx/dy</div>
                    <InlineMath math={String.raw`-\frac{dx}{dy} = -\frac{x}{y} \implies \frac{dy}{y} = \frac{dx}{x} \implies y = kx`} />
                  </div>
                </>
              )}
              {orthoId === 'parabolas' && (
                <>
                  <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
                    <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold mb-1">Step 1: Eliminate c from y = cx²</div>
                    <InlineMath math={String.raw`\frac{dy}{dx} = 2cx = \frac{2y}{x}`} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30">
                    <div className="text-[10px] font-mono uppercase text-amber-300 font-bold mb-1">Step 2: Orthogonal Slope &amp; Ellipses</div>
                    <InlineMath math={String.raw`\frac{dy}{dx} = -\frac{x}{2y} \implies 2y\,dy + x\,dx = 0 \implies x^2 + 2y^2 = k`} />
                  </div>
                </>
              )}
              {orthoId === 'hyperbolas' && (
                <>
                  <div className="p-3 rounded-xl bg-[#090D22] border border-white/10">
                    <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold mb-1">Step 1: Eliminate c from xy = c</div>
                    <InlineMath math={String.raw`x\frac{dy}{dx} + y = 0 \implies \frac{dy}{dx} = -\frac{y}{x}`} />
                  </div>
                  <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30">
                    <div className="text-[10px] font-mono uppercase text-amber-300 font-bold mb-1">Step 2: Orthogonal Hyperbolas</div>
                    <InlineMath math={String.raw`\frac{dy}{dx} = \frac{x}{y} \implies y\,dy = x\,dx \implies x^2 - y^2 = k`} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
