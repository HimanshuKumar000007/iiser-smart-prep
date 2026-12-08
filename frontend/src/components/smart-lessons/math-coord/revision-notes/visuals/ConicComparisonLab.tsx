import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

export const ConicComparisonLab: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedPreset, setSelectedPreset] = useState<string>('circle');

  // Coefficients of ax² + 2hxy + by² + 2gx + 2fy + c = 0
  const [a, setA] = useState<number>(1);
  const [h, setH] = useState<number>(0);
  const [b, setB] = useState<number>(1);
  const [g, setG] = useState<number>(0);
  const [f, setF] = useState<number>(0);
  const [c, setC] = useState<number>(-9);

  // Δ = abc + 2fgh - af² - bg² - ch²
  const delta = a * b * c + 2 * f * g * h - a * f * f - b * g * g - c * h * h;
  const h2MinusAb = h * h - a * b;

  // Apply Conic Presets
  const applyPreset = (type: string) => {
    setSelectedPreset(type);
    switch (type) {
      case 'circle':
        setA(1); setH(0); setB(1); setG(-2); setF(-3); setC(4); break;
      case 'parabola':
        setA(1); setH(2); setB(4); setG(-3); setF(1); setC(2); break;
      case 'ellipse':
        setA(4); setH(1); setB(3); setG(0); setF(0); setC(-12); break;
      case 'hyperbola':
        setA(2); setH(3); setB(1); setG(0); setF(0); setC(-6); break;
      case 'rectangular':
        setA(1); setH(2); setB(-1); setG(0); setF(0); setC(-5); break;
      case 'pair_lines':
        // (x - y)(x + y) = x² - y² = 0 => delta = 0, h² - ab = 1 > 0
        setA(1); setH(0); setB(-1); setG(0); setF(0); setC(0); break;
      case 'point':
        // x² + y² = 0 => delta = 0, h² - ab = -1 < 0
        setA(1); setH(0); setB(1); setG(0); setF(0); setC(0); break;
    }
  };

  // Decision Tree Steps
  const decisionTree = [
    {
      q: 'Step 1: Compute Determinant Δ',
      formula: '\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2',
      check: delta === 0 ? 'Δ = 0 (Degenerate Conic)' : 'Δ ≠ 0 (Non-Degenerate Conic)',
      status: Math.abs(delta) < 1e-5 ? 'degenerate' : 'non-degenerate',
    },
    {
      q: 'Step 2: Compute Discriminant h² - ab',
      formula: 'h^2 - ab',
      check:
        h2MinusAb < -1e-5
          ? 'h² - ab < 0 (Ellipse-like / Point / Real/Imaginary lines)'
          : Math.abs(h2MinusAb) <= 1e-5
          ? 'h² - ab = 0 (Parabola / Parallel lines)'
          : 'h² - ab > 0 (Hyperbola / Intersecting lines)',
      status: h2MinusAb < -1e-5 ? 'negative' : Math.abs(h2MinusAb) <= 1e-5 ? 'zero' : 'positive',
    },
    {
      q: 'Step 3: Check Special Invariants',
      formula: 'a = b \\text{ and } h = 0 \\implies \\text{Circle}; \\quad a + b = 0 \\implies \\text{Rectangular Hyperbola}',
      check:
        a === b && h === 0 && delta !== 0
          ? 'Circle: a = b and h = 0'
          : a + b === 0 && delta !== 0 && h2MinusAb > 0
          ? 'Rectangular Hyperbola: a + b = 0'
          : 'Standard Conic Section',
      status: 'special',
    },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Master Conic Classifier & Second-Degree Analysis</h4>
          <p className="text-xs text-slate-400">
            General form <InlineMath math="ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0" />
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {[
            ['circle', 'Circle'],
            ['parabola', 'Parabola'],
            ['ellipse', 'Ellipse'],
            ['hyperbola', 'Hyperbola'],
            ['rectangular', 'Rect. Hyp'],
            ['pair_lines', 'Pair of Lines'],
            ['point', 'Point'],
          ].map(([p, label]) => (
            <button
              key={p}
              onClick={() => applyPreset(p)}
              className={`px-2 py-0.5 text-xs rounded font-medium transition-colors ${
                selectedPreset === p
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Decision Pipeline Visualization */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-3">
        {decisionTree.map((step, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg border transition-all ${
              activeStep === idx
                ? 'bg-slate-950 border-amber-500/60 ring-1 ring-amber-500/30'
                : 'bg-slate-950/60 border-slate-800'
            }`}
            onClick={() => setActiveStep(idx)}
          >
            <div className="text-[11px] font-bold text-amber-300 mb-1">{step.q}</div>
            <div className="text-[10px] font-mono text-slate-300 mb-2">
              <InlineMath math={step.formula} />
            </div>
            <div className="text-[10.5px] font-semibold text-emerald-300 bg-emerald-950/30 p-1.5 rounded border border-emerald-900/40">
              {step.check}
            </div>
          </div>
        ))}
      </div>

      {/* Master Mathematical Comparison Table */}
      <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800 overflow-x-auto mb-3">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-slate-800 text-amber-300 font-semibold">
              <th className="pb-2">Conic Section</th>
              <th className="pb-2">Eccentricity (e)</th>
              <th className="pb-2">Condition (Δ ≠ 0)</th>
              <th className="pb-2">Standard Form</th>
              <th className="pb-2">Latus Rectum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono text-[11px]">
            <tr className={selectedPreset === 'circle' ? 'bg-amber-500/10 font-bold' : ''}>
              <td className="py-2 text-sky-400 font-sans">Circle</td>
              <td className="py-2">e = 0</td>
              <td className="py-2">h² - ab &lt; 0 (a = b, h = 0)</td>
              <td className="py-2">x² + y² = r²</td>
              <td className="py-2">2r (Diameter)</td>
            </tr>
            <tr className={selectedPreset === 'parabola' ? 'bg-amber-500/10 font-bold' : ''}>
              <td className="py-2 text-sky-400 font-sans">Parabola</td>
              <td className="py-2">e = 1</td>
              <td className="py-2">h² - ab = 0</td>
              <td className="py-2">y² = 4ax</td>
              <td className="py-2">4a</td>
            </tr>
            <tr className={selectedPreset === 'ellipse' ? 'bg-amber-500/10 font-bold' : ''}>
              <td className="py-2 text-sky-400 font-sans">Ellipse</td>
              <td className="py-2">0 &lt; e &lt; 1</td>
              <td className="py-2">h² - ab &lt; 0</td>
              <td className="py-2">x²/a² + y²/b² = 1</td>
              <td className="py-2">2b²/a</td>
            </tr>
            <tr className={selectedPreset === 'hyperbola' || selectedPreset === 'rectangular' ? 'bg-amber-500/10 font-bold' : ''}>
              <td className="py-2 text-sky-400 font-sans">Hyperbola</td>
              <td className="py-2">e &gt; 1 (Rect: e = √2)</td>
              <td className="py-2">h² - ab &gt; 0</td>
              <td className="py-2">x²/a² - y²/b² = 1</td>
              <td className="py-2">2b²/a</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Numerical Invariant Values */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
        <div>
          <span className="text-slate-400 block text-[10px]">Δ (Determinant):</span>
          <span className={`font-bold ${Math.abs(delta) < 1e-5 ? 'text-amber-400' : 'text-emerald-300'}`}>
            {fmtNum(delta, 2)}
          </span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">h² - ab:</span>
          <span className="text-amber-300 font-bold">{fmtNum(h2MinusAb, 2)}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">a + b:</span>
          <span className="text-slate-200 font-bold">{a + b}</span>
        </div>
        <div>
          <span className="text-slate-400 block text-[10px]">Conic Nature:</span>
          <span className="text-sky-300 font-bold uppercase">{selectedPreset}</span>
        </div>
      </div>
    </div>
  );
};
