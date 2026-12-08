import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

interface PFCase {
  id: string;
  label: string;
  degP: number;
  degQ: number;
  improper: boolean;
  rationalLatex: string;
  divisionLatex?: string;
  templateLatex: string;
  wrongTemplateLatex: string;
  wrongReason: string;
  coefficientsText: string;
  solvedLatex: string;
  poles: number[];
  fn: (x: number) => number | null;
}

const PF_CASES: PFCase[] = [
  {
    id: 'distinct-linear',
    label: '1. Distinct Linear',
    degP: 1,
    degQ: 2,
    improper: false,
    rationalLatex: String.raw`\frac{5x - 1}{(x - 1)(x + 2)}`,
    templateLatex: String.raw`\frac{A}{x - 1} + \frac{B}{x + 2}`,
    wrongTemplateLatex: String.raw`\frac{Ax + B}{(x-1)(x+2)} \;\text{(unsplit)}`,
    wrongReason: 'Linear factors require distinct constant numerators A and B.',
    coefficientsText: 'Cover-up: A = (5(1)−1)/(1+2) = 4/3; B = (5(−2)−1)/(−2−1) = 11/3.',
    solvedLatex: String.raw`\frac{4}{3}\ln|x - 1| + \frac{11}{3}\ln|x + 2| + C`,
    poles: [1, -2],
    fn: (x) => (Math.abs(x - 1) < 0.09 || Math.abs(x + 2) < 0.09 ? null : (5 * x - 1) / ((x - 1) * (x + 2))),
  },
  {
    id: 'repeated-linear',
    label: '2. Repeated Linear',
    degP: 1,
    degQ: 3,
    improper: false,
    rationalLatex: String.raw`\frac{3x + 1}{(x - 1)^2(x + 1)}`,
    templateLatex: String.raw`\frac{A}{x - 1} + \frac{B}{(x - 1)^2} + \frac{C}{x + 1}`,
    wrongTemplateLatex: String.raw`\frac{A}{(x - 1)^2} + \frac{C}{x + 1} \;\text{(omits } \frac{A}{x-1}\text{!)}`,
    wrongReason: 'Omitting the degree-1 term A/(x−1) makes the system inconsistent whenever x² terms are needed.',
    coefficientsText: 'B = 2, C = −1/2, and comparing x² coefficients gives A = 1/2.',
    solvedLatex: String.raw`\frac{1}{2}\ln|x - 1| - \frac{2}{x - 1} - \frac{1}{2}\ln|x + 1| + C`,
    poles: [1, -1],
    fn: (x) => (Math.abs(x - 1) < 0.1 || Math.abs(x + 1) < 0.09 ? null : (3 * x + 1) / ((x - 1) ** 2 * (x + 1))),
  },
  {
    id: 'irreducible-quad',
    label: '3. Irreducible Quadratic',
    degP: 2,
    degQ: 3,
    improper: false,
    rationalLatex: String.raw`\frac{2x^2 + 3}{(x - 1)(x^2 + 4)}`,
    templateLatex: String.raw`\frac{A}{x - 1} + \frac{Bx + C}{x^2 + 4}`,
    wrongTemplateLatex: String.raw`\frac{A}{x - 1} + \frac{B}{x^2 + 4} \;\text{(missing } Bx \text{!)}`,
    wrongReason: 'Irreducible quadratics (Δ < 0) ALWAYS require a full linear numerator Bx + C.',
    coefficientsText: 'A = (2+3)/(1+4) = 1; matching coefficients yields B = 1, C = 1.',
    solvedLatex: String.raw`\ln|x - 1| + \frac{1}{2}\ln(x^2 + 4) + \frac{1}{2}\arctan\frac{x}{2} + C`,
    poles: [1],
    fn: (x) => (Math.abs(x - 1) < 0.09 ? null : (2 * x * x + 3) / ((x - 1) * (x * x + 4))),
  },
  {
    id: 'repeated-quad',
    label: '4. Repeated Quadratic',
    degP: 3,
    degQ: 4,
    improper: false,
    rationalLatex: String.raw`\frac{x^3 + 2x}{(x^2 + 1)^2}`,
    templateLatex: String.raw`\frac{Ax + B}{x^2 + 1} + \frac{Cx + D}{(x^2 + 1)^2}`,
    wrongTemplateLatex: String.raw`\frac{Ax + B}{(x^2 + 1)^2} \;\text{(omits power 1)}`,
    wrongReason: 'Every multiplicity k of (x² + 1)^k needs linear numerators from power 1 up to power k.',
    coefficientsText: 'Write x(x²+1)+x: A = 1, B = 0, C = 1, D = 0.',
    solvedLatex: String.raw`\frac{1}{2}\ln(x^2 + 1) - \frac{1}{2(x^2 + 1)} + C`,
    poles: [],
    fn: (x) => (x ** 3 + 2 * x) / ((x * x + 1) ** 2),
  },
  {
    id: 'improper-deg',
    label: '5. Improper (deg P ≥ deg Q)',
    degP: 3,
    degQ: 2,
    improper: true,
    rationalLatex: String.raw`\frac{x^3 + x}{x^2 - 1}`,
    divisionLatex: String.raw`\frac{x^3 + x}{x^2 - 1} = x + \frac{2x}{x^2 - 1} \quad (\text{Polynomial Long Division first!})`,
    templateLatex: String.raw`x + \frac{A}{x - 1} + \frac{B}{x + 1}`,
    wrongTemplateLatex: String.raw`\frac{A}{x - 1} + \frac{B}{x + 1} \;\text{(skips long division!)}`,
    wrongReason: 'deg P = 3 ≥ deg Q = 2! Direct partial fractions FAIL because the quotient polynomial x is missing.',
    coefficientsText: 'Remainder 2x/(x²−1) splits with A = 1, B = 1.',
    solvedLatex: String.raw`\frac{x^2}{2} + \ln|x^2 - 1| + C`,
    poles: [-1, 1],
    fn: (x) => (Math.abs(x - 1) < 0.09 || Math.abs(x + 1) < 0.09 ? null : (x ** 3 + x) / (x * x - 1)),
  },
];

export const PartialFractionDecompLab: React.FC = () => {
  const [caseId, setCaseId] = useState<string>('improper-deg');
  const [inspectWrong, setInspectWrong] = useState<boolean>(false);

  const pf = PF_CASES.find((c) => c.id === caseId) ?? PF_CASES[0];

  const W = 420;
  const H = 190;
  const xMin = -3.4;
  const xMax = 3.4;
  const yMin = -6;
  const yMax = 6;
  const sx = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const sy = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

  const pathStr = (() => {
    const pts: string[] = [];
    let up = true;
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      const y = pf.fn(x);
      if (y === null || !Number.isFinite(y) || y < yMin || y > yMax) {
        up = true;
        continue;
      }
      pts.push(`${up ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      up = false;
    }
    return pts.join(' ');
  })();

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 06 Lab · Rational Degree Gate &amp; Partial Fractions
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            5 Canonical Rational Cases, Long Division Guard &amp; Pole Branches
          </h4>
        </div>
        <span
          className={`px-2.5 py-1 rounded-xl text-[11px] font-mono font-bold border ${
            pf.improper
              ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
              : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
          }`}
        >
          deg(P) = {pf.degP}, deg(Q) = {pf.degQ} → {pf.improper ? 'IMPROPER (Divide First!)' : 'PROPER'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PF_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCaseId(c.id)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono transition cursor-pointer border ${
              pf.id === c.id
                ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                : 'bg-[#090D22] border-white/10 text-slate-300 hover:border-white/25'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-6 space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="text-[10px] font-mono uppercase text-cyan-300 font-bold">Integrand &amp; Decomposition</div>
            <div className="p-2 rounded bg-black/50 text-center overflow-x-auto">
              <InlineMath math={pf.rationalLatex} />
            </div>
            {pf.divisionLatex && (
              <div className="p-2 rounded bg-rose-950/30 border border-rose-500/30 text-rose-200 text-center overflow-x-auto">
                <InlineMath math={pf.divisionLatex} />
              </div>
            )}
            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-400 font-mono text-[10px]">
                {inspectWrong ? 'COMMON WRONG SETUP:' : 'VALID PARTIAL FRACTION TEMPLATE:'}
              </span>
              <button
                type="button"
                onClick={() => setInspectWrong((v) => !v)}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/15 text-amber-300 cursor-pointer"
              >
                {inspectWrong ? 'Show Valid Setup' : 'Test Wrong Setup'}
              </button>
            </div>
            <div
              className={`p-2 rounded text-center overflow-x-auto border ${
                inspectWrong
                  ? 'bg-rose-950/30 border-rose-500/40 text-rose-200'
                  : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
              }`}
            >
              <InlineMath math={inspectWrong ? pf.wrongTemplateLatex : pf.templateLatex} />
            </div>
            {inspectWrong && <p className="text-[11px] text-rose-300">{pf.wrongReason}</p>}
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-1.5">
            <div className="text-[11px] text-slate-300">{pf.coefficientsText}</div>
            <div className="p-2 rounded bg-black/50 text-center overflow-x-auto">
              <BlockMath math={String.raw`\int ${pf.rationalLatex}\,dx = ${pf.solvedLatex}`} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#090D22] p-2.5 rounded-xl border border-white/10 space-y-1.5">
          <div className="flex items-center justify-between px-1 text-[10px] font-mono text-slate-400">
            <span>Integrand Branches &amp; Denominator Poles</span>
            <span className="text-rose-300">
              {pf.poles.length > 0 ? `Poles at x = ${pf.poles.join(', ')}` : 'No real poles (everywhere smooth)'}
            </span>
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono" role="img" aria-label="Rational function poles and branches">
            <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="#334155" strokeWidth={1} />
            <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="#334155" strokeWidth={1} />
            {pf.poles.map((p) => (
              <g key={p}>
                <line x1={sx(p)} y1={0} x2={sx(p)} y2={H} stroke="#f43f5e" strokeWidth={1.3} strokeDasharray="4 3" />
                <text x={sx(p) + 4} y={14} fill="#f43f5e" fontSize={9}>
                  x={p}
                </text>
              </g>
            ))}
            <path d={pathStr} fill="none" stroke="#22d3ee" strokeWidth={2.2} />
          </svg>
        </div>
      </div>
    </div>
  );
};
