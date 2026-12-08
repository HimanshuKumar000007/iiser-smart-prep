import { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function IdentityProofExplorer() {
  const [selectedPreset, setSelectedPreset] = useState<'pythagorean' | 'tan_sec' | 'cot_csc'>('pythagorean');
  const [testAngleDeg, setTestAngleDeg] = useState<number>(30);

  const rad = (testAngleDeg * Math.PI) / 180;
  const sinV = Math.sin(rad);
  const cosV = Math.cos(rad);
  const tanV = Math.abs(cosV) < 1e-6 ? null : Math.tan(rad);
  const secV = Math.abs(cosV) < 1e-6 ? null : 1 / cosV;
  const cotV = Math.abs(sinV) < 1e-6 ? null : 1 / Math.tan(rad);
  const cscV = Math.abs(sinV) < 1e-6 ? null : 1 / sinV;

  let lhsVal = 0;
  let rhsVal = 1;
  let identityName = 'Fundamental Pythagorean Identity';
  let formulaLHS = '\\sin^2\\theta + \\cos^2\\theta';
  let formulaRHS = '1';
  let domainCondition = '\\theta \\in \\mathbb{R} \\text{ (No restrictions)}';

  if (selectedPreset === 'pythagorean') {
    lhsVal = sinV * sinV + cosV * cosV;
    rhsVal = 1;
    identityName = 'Fundamental Pythagorean Identity';
    formulaLHS = '\\sin^2\\theta + \\cos^2\\theta';
    formulaRHS = '1';
    domainCondition = '\\theta \\in \\mathbb{R}';
  } else if (selectedPreset === 'tan_sec') {
    lhsVal = tanV !== null ? 1 + tanV * tanV : NaN;
    rhsVal = secV !== null ? secV * secV : NaN;
    identityName = 'Tangent–Secant Pythagorean Identity';
    formulaLHS = '1 + \\tan^2\\theta';
    formulaRHS = '\\sec^2\\theta';
    domainCondition = '\\theta \\ne \\frac{\\pi}{2} + k\\pi \\quad (k \\in \\mathbb{Z})';
  } else {
    lhsVal = cotV !== null ? 1 + cotV * cotV : NaN;
    rhsVal = cscV !== null ? cscV * cscV : NaN;
    identityName = 'Cotangent–Cosecant Pythagorean Identity';
    formulaLHS = '1 + \\cot^2\\theta';
    formulaRHS = '\\csc^2\\theta';
    domainCondition = '\\theta \\ne k\\pi \\quad (k \\in \\mathbb{Z})';
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 04 • Fundamental Proofs
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Trigonometric Identity Proof &amp; Numerical Verification Explorer
          </h4>
        </div>
        <button
          onClick={() => {
            setSelectedPreset('pythagorean');
            setTestAngleDeg(30);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedPreset('pythagorean')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
            selectedPreset === 'pythagorean' ? 'bg-amber-500 text-black font-bold shadow-md' : 'bg-white/5 text-white/70 hover:text-white'
          }`}
        >
          sin²θ + cos²θ = 1
        </button>
        <button
          onClick={() => setSelectedPreset('tan_sec')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
            selectedPreset === 'tan_sec' ? 'bg-amber-500 text-black font-bold shadow-md' : 'bg-white/5 text-white/70 hover:text-white'
          }`}
        >
          1 + tan²θ = sec²θ
        </button>
        <button
          onClick={() => setSelectedPreset('cot_csc')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
            selectedPreset === 'cot_csc' ? 'bg-amber-500 text-black font-bold shadow-md' : 'bg-white/5 text-white/70 hover:text-white'
          }`}
        >
          1 + cot²θ = csc²θ
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Step-by-Step Formal Proof */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs">
          <span className="text-amber-400 font-bold block text-sm font-heading">{identityName}</span>
          <BlockMath math={`${formulaLHS} = ${formulaRHS}`} />
          <div className="space-y-1.5 text-white/75 text-[11px] leading-relaxed">
            <p><strong>Step 1:</strong> Unit circle equation is <InlineMath math="x^2 + y^2 = 1" />.</p>
            <p><strong>Step 2:</strong> Substitute unit circle coordinates <InlineMath math="x = \cos\theta" /> and <InlineMath math="y = \sin\theta" />.</p>
            <p><strong>Step 3:</strong> Yields the fundamental identity: <InlineMath math="\sin^2\theta + \cos^2\theta = 1" />.</p>
            {selectedPreset === 'tan_sec' && (
              <p className="text-cyan-300"><strong>Division:</strong> Divide both sides by <InlineMath math="\cos^2\theta \ne 0" />: <InlineMath math="\frac{\sin^2\theta}{\cos^2\theta} + 1 = \frac{1}{\cos^2\theta} \implies \tan^2\theta + 1 = \sec^2\theta" />.</p>
            )}
            {selectedPreset === 'cot_csc' && (
              <p className="text-cyan-300"><strong>Division:</strong> Divide both sides by <InlineMath math="\sin^2\theta \ne 0" />: <InlineMath math="1 + \frac{\cos^2\theta}{\sin^2\theta} = \frac{1}{\sin^2\theta} \implies 1 + \cot^2\theta = \csc^2\theta" />.</p>
            )}
          </div>
          <div className="p-2 rounded bg-white/[0.03] text-[11px] text-white/50 border border-white/5">
            <strong>Required Domain Restriction:</strong> <InlineMath math={domainCondition} />
          </div>
        </div>

        {/* Dynamic Angle Evaluation */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Test Angle (θ):</span>
              <span className="text-amber-300 font-bold">{testAngleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="15"
              value={testAngleDeg}
              onChange={(e) => setTestAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-2 font-mono text-xs">
            <div className="flex justify-between">
              <span className="text-white/50">LHS Value:</span>
              <span className="text-cyan-300 font-bold">{!isNaN(lhsVal) ? lhsVal.toFixed(4) : 'Undefined'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/50">RHS Value:</span>
              <span className="text-emerald-300 font-bold">{!isNaN(rhsVal) ? rhsVal.toFixed(4) : 'Undefined'}</span>
            </div>
            <div className="pt-2 border-t border-white/5 flex items-center gap-1.5 text-emerald-400 text-[11px]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{!isNaN(lhsVal) && Math.abs(lhsVal - rhsVal) < 1e-4 ? 'LHS ≡ RHS Verified!' : 'Domain singularity at this angle!'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
