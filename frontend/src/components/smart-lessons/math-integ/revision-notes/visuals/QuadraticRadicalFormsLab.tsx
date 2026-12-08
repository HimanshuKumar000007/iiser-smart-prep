import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { analyzeQuadraticDenominator } from '../../integEngine';

type QuadTab = 'forms' | 'square' | 'trig-sub';

interface StandardFormSpec {
  id: string;
  group: 'Quadratic Denominator' | 'Radical Denominator' | 'Radical Numerator';
  short: string;
  integrandLatex: string;
  resultLatex: string;
  domain: string;
  trap: string;
  fn: (x: number, a: number) => number | null;
}

const NINE_FORMS: StandardFormSpec[] = [
  {
    id: 'q1',
    group: 'Quadratic Denominator',
    short: '1/(x²+a²)',
    integrandLatex: String.raw`\frac{1}{x^2+a^2}`,
    resultLatex: String.raw`\frac{1}{a}\arctan\frac{x}{a} + C`,
    domain: String.raw`x \in \mathbb{R}`,
    trap: 'Do NOT omit the 1/a pre-factor in arctan!',
    fn: (x, a) => 1 / (x * x + a * a),
  },
  {
    id: 'q2',
    group: 'Quadratic Denominator',
    short: '1/(x²−a²)',
    integrandLatex: String.raw`\frac{1}{x^2-a^2}`,
    resultLatex: String.raw`\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C`,
    domain: String.raw`x \neq \pm a`,
    trap: 'Numerator is (x − a), NOT (x + a). Check signs!',
    fn: (x, a) => (Math.abs(Math.abs(x) - a) < 0.08 ? null : 1 / (x * x - a * a)),
  },
  {
    id: 'q3',
    group: 'Quadratic Denominator',
    short: '1/(a²−x²)',
    integrandLatex: String.raw`\frac{1}{a^2-x^2}`,
    resultLatex: String.raw`\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right| + C`,
    domain: String.raw`x \neq \pm a`,
    trap: 'Flipped denominator switches to (a+x)/(a−x).',
    fn: (x, a) => (Math.abs(Math.abs(x) - a) < 0.08 ? null : 1 / (a * a - x * x)),
  },
  {
    id: 'r1',
    group: 'Radical Denominator',
    short: '1/√(a²−x²)',
    integrandLatex: String.raw`\frac{1}{\sqrt{a^2-x^2}}`,
    resultLatex: String.raw`\arcsin\frac{x}{a} + C`,
    domain: String.raw`|x| < a`,
    trap: 'arcsin(x/a) has NO 1/a pre-multiplier!',
    fn: (x, a) => (Math.abs(x) >= a - 0.05 ? null : 1 / Math.sqrt(a * a - x * x)),
  },
  {
    id: 'r2',
    group: 'Radical Denominator',
    short: '1/√(x²+a²)',
    integrandLatex: String.raw`\frac{1}{\sqrt{x^2+a^2}}`,
    resultLatex: String.raw`\ln\left|x + \sqrt{x^2+a^2}\right| + C`,
    domain: String.raw`x \in \mathbb{R}`,
    trap: 'Derivable via x = a tan θ → ∫ sec θ dθ.',
    fn: (x, a) => 1 / Math.sqrt(x * x + a * a),
  },
  {
    id: 'r3',
    group: 'Radical Denominator',
    short: '1/√(x²−a²)',
    integrandLatex: String.raw`\frac{1}{\sqrt{x^2-a^2}}`,
    resultLatex: String.raw`\ln\left|x + \sqrt{x^2-a^2}\right| + C`,
    domain: String.raw`|x| > a`,
    trap: 'Undefined inside (−a, a); valid for x > a or x < −a.',
    fn: (x, a) => (Math.abs(x) <= a + 0.05 ? null : 1 / Math.sqrt(x * x - a * a)),
  },
  {
    id: 'n1',
    group: 'Radical Numerator',
    short: '√(a²−x²)',
    integrandLatex: String.raw`\sqrt{a^2-x^2}`,
    resultLatex: String.raw`\frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\arcsin\frac{x}{a} + C`,
    domain: String.raw`|x| \le a`,
    trap: 'Used directly to prove Circle Area πr² and Ellipse Area πab.',
    fn: (x, a) => (Math.abs(x) > a ? null : Math.sqrt(Math.max(0, a * a - x * x))),
  },
  {
    id: 'n2',
    group: 'Radical Numerator',
    short: '√(x²+a²)',
    integrandLatex: String.raw`\sqrt{x^2+a^2}`,
    resultLatex: String.raw`\frac{x}{2}\sqrt{x^2+a^2} + \frac{a^2}{2}\ln\left|x+\sqrt{x^2+a^2}\right| + C`,
    domain: String.raw`x \in \mathbb{R}`,
    trap: 'Middle sign is + (a²/2) ln|...|.',
    fn: (x, a) => Math.sqrt(x * x + a * a),
  },
  {
    id: 'n3',
    group: 'Radical Numerator',
    short: '√(x²−a²)',
    integrandLatex: String.raw`\sqrt{x^2-a^2}`,
    resultLatex: String.raw`\frac{x}{2}\sqrt{x^2-a^2} - \frac{a^2}{2}\ln\left|x+\sqrt{x^2-a^2}\right| + C`,
    domain: String.raw`|x| \ge a`,
    trap: 'CRITICAL: Middle sign is MINUS −(a²/2) ln|...|!',
    fn: (x, a) => (Math.abs(x) < a ? null : Math.sqrt(Math.max(0, x * x - a * a))),
  },
];

type TrigSubKind = 'a2-x2' | 'x2+a2' | 'x2-a2';

export const QuadraticRadicalFormsLab: React.FC<{ initialTab?: QuadTab }> = ({
  initialTab = 'forms',
}) => {
  const [tab, setTab] = useState<QuadTab>(initialTab);
  const [formId, setFormId] = useState<string>('n3');
  const [paramA, setParamA] = useState<number>(1.5);

  // Completing the square states
  const [coefA, setCoefA] = useState<number>(1);
  const [coefB, setCoefB] = useState<number>(4);
  const [coefC, setCoefC] = useState<number>(13);

  // Trig sub states
  const [trigSub, setTrigSub] = useState<TrigSubKind>('a2-x2');
  const [thetaDeg, setThetaDeg] = useState<number>(36);

  const activeForm = NINE_FORMS.find((f) => f.id === formId) ?? NINE_FORMS[0];
  const quadAnalysis = useMemo(() => analyzeQuadraticDenominator(coefA, coefB, coefC), [coefA, coefB, coefC]);

  // SVG plot for 9 forms
  const W = 400;
  const H = 175;
  const xMin = -3.2;
  const xMax = 3.2;
  const yMin = -2.5;
  const yMax = 3.5;
  const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

  const formCurve = (() => {
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 120; i++) {
      const x = xMin + (i / 120) * (xMax - xMin);
      const y = activeForm.fn(x, paramA);
      if (y === null || !Number.isFinite(y) || y < yMin || y > yMax) {
        up = true;
        continue;
      }
      pts.push(`${up ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      up = false;
    }
    return pts.join(' ');
  })();

  // Trig sub triangle metrics
  const thetaRad = (thetaDeg * Math.PI) / 180;
  const triData = useMemo(() => {
    const a = 3;
    if (trigSub === 'a2-x2') {
      const x = a * Math.sin(thetaRad);
      const adj = Math.sqrt(Math.max(0, a * a - x * x));
      return {
        radical: String.raw`\sqrt{a^2 - x^2}`,
        sub: String.raw`x = a\sin\theta`,
        dx: String.raw`dx = a\cos\theta\,d\theta`,
        simplified: String.raw`a\cos\theta`,
        interval: String.raw`\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \implies \cos\theta \ge 0`,
        oppLabel: `x = ${x.toFixed(2)}`,
        adjLabel: `√(a²−x²) = ${adj.toFixed(2)}`,
        hypLabel: `a = ${a}`,
        ratioSin: Math.sin(thetaRad),
        ratioCos: Math.cos(thetaRad),
      };
    }
    if (trigSub === 'x2+a2') {
      const x = a * Math.tan(thetaRad);
      const hyp = Math.sqrt(x * x + a * a);
      return {
        radical: String.raw`\sqrt{x^2 + a^2}`,
        sub: String.raw`x = a\tan\theta`,
        dx: String.raw`dx = a\sec^2\theta\,d\theta`,
        simplified: String.raw`a\sec\theta`,
        interval: String.raw`\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \implies \sec\theta > 0`,
        oppLabel: `x = ${x.toFixed(2)}`,
        adjLabel: `a = ${a}`,
        hypLabel: `√(x²+a²) = ${hyp.toFixed(2)}`,
        ratioSin: Math.sin(thetaRad),
        ratioCos: Math.cos(thetaRad),
      };
    }
    const x = a / Math.cos(thetaRad);
    const opp = Math.sqrt(Math.max(0, x * x - a * a));
    return {
      radical: String.raw`\sqrt{x^2 - a^2}`,
      sub: String.raw`x = a\sec\theta`,
      dx: String.raw`dx = a\sec\theta\tan\theta\,d\theta`,
      simplified: String.raw`a\tan\theta \;(x \ge a)`,
      interval: String.raw`\theta \in [0, \tfrac{\pi}{2}) \text{ for } x \ge a;\; (\tfrac{\pi}{2}, \pi] \text{ for } x \le -a`,
      oppLabel: `√(x²−a²) = ${opp.toFixed(2)}`,
      adjLabel: `a = ${a}`,
      hypLabel: `x = ${x.toFixed(2)}`,
      ratioSin: Math.sin(thetaRad),
      ratioCos: Math.cos(thetaRad),
    };
  }, [trigSub, thetaRad]);

  // Right triangle SVG coords scaled dynamically by theta
  const baseLen = 170;
  const heightLen = Math.max(28, Math.min(135, baseLen * Math.tan(thetaRad)));

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Modules 08–09 Lab · 9 Standard Forms, Completing Square &amp; Trig Sub
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Quadratic Discriminant Router &amp; Right-Triangle Radical Substitutions
          </h4>
        </div>
        <div className="flex items-center gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {([
            { id: 'forms', label: '9 Standard Forms' },
            { id: 'square', label: 'Complete the Square' },
            { id: 'trig-sub', label: 'Trig Sub Triangle' },
          ] as const).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer transition ${
                tab === t.id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'forms' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 grid grid-cols-3 gap-1.5">
            {NINE_FORMS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFormId(f.id)}
                className={`p-2 rounded-xl border text-center text-[11px] font-mono cursor-pointer transition ${
                  activeForm.id === f.id
                    ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                    : 'bg-[#090D22] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {f.short}
              </button>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-cyan-300 font-mono">{activeForm.group}</span>
                <span className="text-[11px] font-mono text-emerald-300">
                  Domain: <InlineMath math={activeForm.domain} />
                </span>
              </div>
              <div className="p-2 rounded bg-black/50 text-center overflow-x-auto">
                <BlockMath math={String.raw`\int ${activeForm.integrandLatex}\,dx = ${activeForm.resultLatex}`} />
              </div>
              <div className="flex items-center gap-3 font-mono">
                <span className="text-slate-300 whitespace-nowrap">a = {paramA.toFixed(1)}</span>
                <input
                  type="range"
                  min={0.6}
                  max={2.4}
                  step={0.1}
                  value={paramA}
                  onChange={(e) => setParamA(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <p className="text-[11px] text-rose-300">Watch out: {activeForm.trap}</p>
            </div>

            <div className="bg-[#090D22] p-2 rounded-xl border border-white/10">
              <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none" role="img" aria-label="Standard quadratic or radical integrand plot">
                <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="#334155" strokeWidth={1} />
                <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="#334155" strokeWidth={1} />
                <line x1={sx(-paramA)} y1={0} x2={sx(-paramA)} y2={H} stroke="#f59e0b" strokeOpacity={0.35} strokeDasharray="3 3" />
                <line x1={sx(paramA)} y1={0} x2={sx(paramA)} y2={H} stroke="#f59e0b" strokeOpacity={0.35} strokeDasharray="3 3" />
                <path d={formCurve} fill="none" stroke="#22d3ee" strokeWidth={2.2} />
                <text x={sx(paramA) + 4} y={14} fill="#f59e0b" fontSize={9} fontFamily="monospace">x = a</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'square' && (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-[#090D22] border border-white/10 font-mono">
            <div>
              <div className="flex justify-between mb-1">
                <span>A (leading):</span>
                <span className="text-cyan-300 font-bold">{coefA}</span>
              </div>
              <input type="range" min={-2} max={3} step={1} value={coefA} onChange={(e) => setCoefA(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>B (linear):</span>
                <span className="text-amber-300 font-bold">{coefB}</span>
              </div>
              <input type="range" min={-8} max={8} step={1} value={coefB} onChange={(e) => setCoefB(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>C (constant):</span>
                <span className="text-emerald-300 font-bold">{coefC}</span>
              </div>
              <input type="range" min={-6} max={16} step={1} value={coefC} onChange={(e) => setCoefC(parseInt(e.target.value, 10))} className="w-full accent-emerald-400 cursor-pointer" />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2 text-center">
            <BlockMath
              math={
                quadAnalysis.valid
                  ? String.raw`${coefA}x^2 ${coefB >= 0 ? '+' : ''} ${coefB}x ${coefC >= 0 ? '+' : ''} ${coefC} = ${coefA}\left[\left(x ${quadAnalysis.vertexH >= 0 ? '+' : ''} ${quadAnalysis.vertexH.toFixed(2)}\right)^2 ${quadAnalysis.constantShiftK >= 0 ? '+' : ''} ${quadAnalysis.constantShiftK.toFixed(2)}\right]`
                  : String.raw`0\cdot x^2 ${coefB >= 0 ? '+' : ''} ${coefB}x ${coefC >= 0 ? '+' : ''} ${coefC} \quad (\text{Linear denominator})`
              }
            />
            <div
              className={`p-2 rounded-lg text-xs font-mono border ${
                quadAnalysis.caseLabel === 'irreducible_arctan'
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                  : quadAnalysis.caseLabel === 'repeated_linear'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
              }`}
            >
              {quadAnalysis.summary}
            </div>
            <p className="text-[11px] text-slate-300 font-sans">
              If a linear numerator <InlineMath math="px + q" /> sits above <InlineMath math="Ax^2+Bx+C" />, write <InlineMath math={String.raw`px+q = \frac{p}{2A}(2Ax+B) + \left(q - \frac{pB}{2A}\right)`} /> first!
            </p>
          </div>
        </div>
      )}

      {tab === 'trig-sub' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
          <div className="lg:col-span-6 bg-[#090D22] p-3 rounded-xl border border-white/10 space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'a2-x2', label: '√(a² − x²)' },
                { id: 'x2+a2', label: '√(x² + a²)' },
                { id: 'x2-a2', label: '√(x² − a²)' },
              ] as const).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setTrigSub(k.id)}
                  className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer border ${
                    trigSub === k.id
                      ? 'bg-amber-500/25 border-amber-400/50 text-amber-200 font-bold'
                      : 'bg-black/40 border-white/10 text-slate-300'
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>
            <svg viewBox="0 0 360 210" className="w-full h-auto select-none font-mono" role="img" aria-label="Right triangle trigonometric substitution">
              {/* Right Triangle: Base from (70, 175) to (70+baseLen, 175), Apex at (70+baseLen, 175-heightLen) */}
              <polygon
                points={`70,175 ${70 + baseLen},175 ${70 + baseLen},${175 - heightLen}`}
                fill="#06b6d4"
                fillOpacity={0.14}
                stroke="#22d3ee"
                strokeWidth={2.2}
              />
              {/* Right angle square */}
              <rect x={70 + baseLen - 12} y={175 - 12} width={12} height={12} fill="none" stroke="#94a3b8" strokeWidth={1.2} />
              {/* Angle arc */}
              <path
                d={`M 105 175 A 35 35 0 0 0 ${70 + 35 * Math.cos(thetaRad)} ${175 - 35 * Math.sin(thetaRad)}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={2}
              />
              <text x={112} y={166} fill="#f59e0b" fontSize={11} fontWeight="bold">θ = {thetaDeg}°</text>
              {/* Side Labels */}
              <text x={70 + baseLen / 2} y={194} textAnchor="middle" fill="#34d399" fontSize={10.5}>
                Adj: {triData.adjLabel}
              </text>
              <text x={70 + baseLen + 8} y={175 - heightLen / 2} fill="#f59e0b" fontSize={10.5}>
                Opp: {triData.oppLabel}
              </text>
              <text x={70 + baseLen / 2 - 22} y={175 - heightLen / 2 - 12} fill="#38bdf8" fontSize={10.5}>
                Hyp: {triData.hypLabel}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-2.5 font-mono">
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-300">Reference Angle θ:</span>
                <span className="text-amber-300 font-bold">{thetaDeg}°</span>
              </div>
              <input
                type="range"
                min={12}
                max={68}
                step={1}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2 text-center">
              <div className="text-cyan-300">
                Substitution: <InlineMath math={triData.sub} /> &nbsp;|&nbsp; <InlineMath math={triData.dx} />
              </div>
              <div className="p-2 rounded bg-black/50 text-emerald-300">
                <InlineMath math={String.raw`${triData.radical} \longrightarrow ${triData.simplified}`} />
              </div>
              <div className="text-[11px] text-amber-200">
                Principal Interval: <InlineMath math={triData.interval} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
