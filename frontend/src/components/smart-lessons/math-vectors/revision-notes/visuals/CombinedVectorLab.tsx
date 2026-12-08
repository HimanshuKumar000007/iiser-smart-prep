import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type CombinedTab = 'comparison' | 'bisectors' | 'decision-tree';

interface DecisionNode {
  goal: string;
  trigger: string;
  formula: string;
  keyRule: string;
}

const DECISION_NODES: DecisionNode[] = [
  {
    goal: 'Find Angle Between Vectors',
    trigger: 'Given two non-zero vectors a and b',
    formula: '\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}, \\quad \\theta = \\operatorname{atan2}(|\\vec{a}\\times\\vec{b}|, \\vec{a}\\cdot\\vec{b})',
    keyRule: 'Use dot product for cosine. If distinguishing quadrants or computing without sign loss, atan2(|a×b|, a·b) gives exact angle in [0, π].',
  },
  {
    goal: 'Test Perpendicularity (Orthogonality)',
    trigger: 'Vectors are orthogonal (θ = 90°)',
    formula: '\\vec{a} \\cdot \\vec{b} = 0 \\iff a_x b_x + a_y b_y + a_z b_z = 0',
    keyRule: 'Scalar product must vanish. Linear equation in unknown parameters. Requires non-zero vectors for geometric angle definition.',
  },
  {
    goal: 'Test Parallelism (Collinearity)',
    trigger: 'Vectors are parallel / collinear',
    formula: '\\vec{a} \\times \\vec{b} = \\vec{0} \\iff \\frac{b_x}{a_x} = \\frac{b_y}{a_y} = \\frac{b_z}{a_z} = \\lambda',
    keyRule: 'Cross product is zero or components are strictly proportional. Watch out for zero components when using ratios!',
  },
  {
    goal: 'Construct a Perpendicular Vector',
    trigger: 'Find a vector perpendicular to both a and b',
    formula: '\\vec{n} = \\vec{a} \\times \\vec{b}, \\quad \\hat{n} = \\pm\\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}',
    keyRule: 'Cross product provides normal. Prepend ± for the two opposite unit normal directions.',
  },
  {
    goal: 'Calculate Geometric Area',
    trigger: 'Triangle or Parallelogram area',
    formula: '\\text{Area}_{\\triangle} = \\frac{1}{2}|\\vec{a} \\times \\vec{b}|, \\quad \\text{Area}_{\\parallel} = |\\vec{a} \\times \\vec{b}|, \\quad \\text{Area}_{\\text{diag}} = \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|',
    keyRule: 'Triangle area needs 1/2 factor. Parallelogram from diagonals also needs 1/2 factor!',
  },
  {
    goal: 'Compute Projection',
    trigger: 'Projection of a on b',
    formula: '\\text{Scalar: } \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}, \\quad \\text{Vector: } \\left(\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\right)\\vec{b}',
    keyRule: 'Denominator has |b| for scalar, but |b|² for vector projection!',
  },
  {
    goal: 'Angle Bisector Directions',
    trigger: 'Unit vector along angle bisectors of a and b',
    formula: '\\hat{u}_{\\text{int}} = \\frac{\\hat{a} + \\hat{b}}{|\\hat{a} + \\hat{b}|}, \\quad \\hat{u}_{\\text{ext}} = \\frac{\\hat{a} - \\hat{b}}{|\\hat{a} - \\hat{b}|}',
    keyRule: 'Must normalize vectors first (â and b̂) to form an equilateral rhombus whose diagonals bisect interior and exterior angles!',
  },
];

export const CombinedVectorLab: React.FC = () => {
  const [tab, setTab] = useState<CombinedTab>('comparison');
  const [activeDecision, setActiveDecision] = useState<number>(0);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
            Integrated Vector Toolkit
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Dot vs Cross Matrix, Angle Bisectors &amp; Decision Tree
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setTab('comparison')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'comparison' ? 'bg-emerald-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Dot vs Cross Matrix
          </button>
          <button
            onClick={() => setTab('bisectors')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'bisectors' ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Angle Bisectors
          </button>
          <button
            onClick={() => setTab('decision-tree')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'decision-tree' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Problem Decision Tree
          </button>
        </div>
      </div>

      {/* Tab 1: Dot vs Cross Product Master Table */}
      {tab === 'comparison' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse border border-white/10 rounded-xl overflow-hidden">
            <thead>
              <tr className="bg-white/5 text-white/90 border-b border-white/10">
                <th className="p-2.5 font-bold">Property / Aspect</th>
                <th className="p-2.5 font-bold text-cyan-400">Dot Product (a · b)</th>
                <th className="p-2.5 font-bold text-pink-400">Cross Product (a × b)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Output Nature</td>
                <td className="p-2.5 text-cyan-300">Scalar quantity (real number)</td>
                <td className="p-2.5 text-pink-300">Vector quantity (axial / pseudovector)</td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Mathematical Definition</td>
                <td className="p-2.5"><InlineMath math="|\vec{a}||\vec{b}|\cos\theta" /></td>
                <td className="p-2.5"><InlineMath math="|\vec{a}||\vec{b}|\sin\theta\,\hat{n}" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Commutativity</td>
                <td className="p-2.5 text-emerald-400">Commutative: <InlineMath math="\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}" /></td>
                <td className="p-2.5 text-rose-400">Anti-commutative: <InlineMath math="\vec{a}\times\vec{b} = -(\vec{b}\times\vec{a})" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Zero Condition (Non-zero)</td>
                <td className="p-2.5 text-amber-300">Orthogonal: <InlineMath math="\vec{a} \perp \vec{b} \;(\theta = 90^\circ)" /></td>
                <td className="p-2.5 text-amber-300">Parallel / Collinear: <InlineMath math="\theta = 0^\circ, 180^\circ" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Self Product</td>
                <td className="p-2.5"><InlineMath math="\vec{a} \cdot \vec{a} = |\vec{a}|^2" /></td>
                <td className="p-2.5"><InlineMath math="\vec{a} \times \vec{a} = \vec{0}" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Unit Vector Basis</td>
                <td className="p-2.5"><InlineMath math="\hat{i}\cdot\hat{i}=1, \quad \hat{i}\cdot\hat{j}=0" /></td>
                <td className="p-2.5"><InlineMath math="\hat{i}\times\hat{j}=\hat{k}, \quad \hat{i}\times\hat{i}=\vec{0}" /></td>
              </tr>
              <tr className="hover:bg-white/[0.02]">
                <td className="p-2.5 font-bold text-white/90">Primary Applications</td>
                <td className="p-2.5 text-cyan-200">Angle between vectors, testing 90°, work done, scalar &amp; vector projections</td>
                <td className="p-2.5 text-pink-200">Triangle/parallelogram area, torque, finding normal unit vector</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Angle Bisectors Visual */}
      {tab === 'bisectors' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
            <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
              <defs>
                <marker id="ab-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
                </marker>
                <marker id="ab-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
                </marker>
                <marker id="ab-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
                </marker>
              </defs>

              <g transform="translate(100, 140)">
                {/* Unit vectors a_hat and b_hat forming a rhombus */}
                {/* a_hat along angle 0 */}
                <line x1="0" y1="0" x2="100" y2="0" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#ab-cyan)" />
                <text x="105" y="4" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">a&#770;</text>

                {/* b_hat along angle 60 deg */}
                <line x1="0" y1="0" x2="50" y2="-86.6" stroke="#06B6D4" strokeWidth="3" markerEnd="url(#ab-cyan)" />
                <text x="45" y="-92" fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">b&#770;</text>

                {/* Rhombus completion */}
                <line x1="100" y1="0" x2="150" y2="-86.6" stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
                <line x1="50" y1="-86.6" x2="150" y2="-86.6" stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />

                {/* Internal Bisector: a_hat + b_hat (along 30 deg) */}
                <line x1="0" y1="0" x2="150" y2="-86.6" stroke="#F59E0B" strokeWidth="3.5" markerEnd="url(#ab-amber)" />
                <text x="155" y="-75" fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  u&#770;<sub>int</sub> (a&#770; + b&#770;)
                </text>

                {/* External Bisector: a_hat - b_hat (perpendicular to internal) */}
                <line x1="0" y1="0" x2="50" y2="86.6" stroke="#EC4899" strokeWidth="2.5" markerEnd="url(#ab-pink)" />
                <text x="55" y="95" fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  u&#770;<sub>ext</sub> (a&#770; - b&#770;)
                </text>

                {/* 90 deg marker between bisectors */}
                <rect x="0" y="-12" width="12" height="12" fill="none" stroke="#FFFFFF" strokeWidth="1" transform="rotate(30 0 0)" />

                <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
                <text x="-14" y="14" fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
              </g>
            </svg>
            <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
              <span className="text-cyan-400">● Unit Vectors <InlineMath math="\hat{a}, \hat{b}" /></span>
              <span className="text-amber-400">● Internal Bisector</span>
              <span className="text-pink-400">● External Bisector (90°)</span>
            </div>
          </div>

          <div className="md:col-span-5 space-y-3">
            <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
              <h5 className="font-bold text-white text-sm">Angle Bisector Formulas</h5>

              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2 bg-amber-500/10 rounded border border-amber-500/20 text-amber-300">
                  <span className="text-[10px] text-amber-400 uppercase tracking-wider block font-bold mb-0.5">
                    Internal Bisector:
                  </span>
                  <InlineMath math="\vec{w}_{\text{int}} = \lambda (\hat{a} + \hat{b}) = \lambda \left(\frac{\vec{a}}{|\vec{a}|} + \frac{\vec{b}}{|\vec{b}|}\right)" />
                </div>

                <div className="p-2 bg-pink-500/10 rounded border border-pink-500/20 text-pink-300">
                  <span className="text-[10px] text-pink-400 uppercase tracking-wider block font-bold mb-0.5">
                    External Bisector:
                  </span>
                  <InlineMath math="\vec{w}_{\text{ext}} = \mu (\hat{a} - \hat{b}) = \mu \left(\frac{\vec{a}}{|\vec{a}|} - \frac{\vec{b}}{|\vec{b}|}\right)" />
                </div>
              </div>

              <div className="pt-1.5 border-t border-white/5 text-[11px] text-white/70">
                Notice that: <InlineMath math="(\hat{a}+\hat{b}) \cdot (\hat{a}-\hat{b}) = |\hat{a}|^2 - |\hat{b}|^2 = 1 - 1 = 0" />.
                Internal and external angle bisectors are always perpendicular!
              </div>
            </div>

            <div className="p-2.5 bg-emerald-950/20 rounded-xl border border-emerald-800/40 text-xs text-emerald-200/90 leading-relaxed">
              <span className="font-bold text-emerald-300 font-mono block mb-0.5">IISER Normalization Rule:</span>
              Never add <InlineMath math="\vec{a} + \vec{b}" /> directly to find the angle bisector unless <InlineMath math="|\vec{a}| = |\vec{b}|" />! You MUST normalize both to unit vectors <InlineMath math="\hat{a} + \hat{b}" /> first so they form an equilateral rhombus.
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Interactive Decision Tree */}
      {tab === 'decision-tree' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 space-y-1.5 max-h-72 overflow-y-auto pr-1">
            {DECISION_NODES.map((node, idx) => (
              <button
                key={node.goal}
                onClick={() => setActiveDecision(idx)}
                className={`w-full text-left p-2.5 rounded-lg border text-xs font-mono transition-all flex items-center justify-between ${
                  activeDecision === idx
                    ? 'bg-amber-500/20 border-amber-500/40 text-white font-bold'
                    : 'bg-[#090D22] border-white/5 text-white/70 hover:bg-white/5'
                }`}
              >
                <span>{node.goal}</span>
                <span className="text-[10px] text-white/40 font-normal">#{idx + 1}</span>
              </button>
            ))}
          </div>

          <div className="md:col-span-7 bg-[#090D22] p-4 rounded-xl border border-white/10 space-y-3 text-xs">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
                Problem Objective
              </span>
              <h5 className="text-base font-bold text-white">{DECISION_NODES[activeDecision].goal}</h5>
              <p className="text-white/60 font-mono text-[11px] mt-0.5">{DECISION_NODES[activeDecision].trigger}</p>
            </div>

            <div className="p-2.5 bg-white/5 rounded-lg border border-white/10 text-amber-300 font-mono text-xs overflow-x-auto">
              <InlineMath math={DECISION_NODES[activeDecision].formula} />
            </div>

            <div className="p-3 bg-cyan-950/20 rounded-lg border border-cyan-800/40 text-cyan-200/90 leading-relaxed text-[11px]">
              <span className="font-bold text-cyan-300 font-mono block mb-0.5">Execution Rule:</span>
              {DECISION_NODES[activeDecision].keyRule}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
