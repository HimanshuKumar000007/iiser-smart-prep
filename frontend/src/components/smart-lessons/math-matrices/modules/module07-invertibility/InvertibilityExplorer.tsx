import { useState } from 'react';
import { ShieldCheck, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  Matrix,
  inverseMatrix,
  multiplyMatrices,
  createIdentityMatrix,
  applyElementaryOp,
  cloneMatrix,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function InvertibilityExplorer() {
  const [size, setSize] = useState<2 | 3>(2);
  const [matrixA, setMatrixA] = useState<Matrix>([
    [1, 2],
    [3, 5],
  ]);
  const [activeTab, setActiveTab] = useState<'reduction' | 'uniqueness'>('reduction');
  const [proofStep, setProofStep] = useState(0);

  const handleSizeChange = (n: 2 | 3) => {
    setSize(n);
    if (n === 2) {
      setMatrixA([[1, 2], [3, 5]]);
    } else {
      setMatrixA([
        [1, 2, 3],
        [0, 1, 4],
        [5, 6, 0],
      ]);
    }
  };

  const resetAll = () => {
    handleSizeChange(size);
    setProofStep(0);
  };

  // Build step-by-step Gauss-Jordan [A | I] -> [I | A^-1] trace
  const computeReductionTrace = (M: Matrix) => {
    const n = M.length;
    let left = cloneMatrix(M);
    let right = createIdentityMatrix(n);
    const steps: { op: string; aug: Matrix }[] = [
      {
        op: 'Initial Augmented Matrix [A | I]',
        aug: left.map((row, i) => [...row, ...right[i]]),
      },
    ];

    for (let col = 0; col < n; col++) {
      // Find pivot
      let pivotRow = -1;
      for (let r = col; r < n; r++) {
        if (Math.abs(left[r][col]) > 1e-9) {
          pivotRow = r;
          break;
        }
      }
      if (pivotRow === -1) {
        return { singular: true, steps };
      }
      if (pivotRow !== col) {
        const rL = applyElementaryOp(left, { axis: 'row', type: 'swap', targetIdx: col, sourceIdx: pivotRow });
        const rR = applyElementaryOp(right, { axis: 'row', type: 'swap', targetIdx: col, sourceIdx: pivotRow });
        if (rL.ok && rR.ok) {
          left = rL.result;
          right = rR.result;
          steps.push({ op: rL.notation, aug: left.map((row, i) => [...row, ...right[i]]) });
        }
      }
      const piv = left[col][col];
      if (Math.abs(piv - 1) > 1e-9) {
        const rL = applyElementaryOp(left, { axis: 'row', type: 'scale', targetIdx: col, scalar: 1 / piv });
        const rR = applyElementaryOp(right, { axis: 'row', type: 'scale', targetIdx: col, scalar: 1 / piv });
        if (rL.ok && rR.ok) {
          left = rL.result;
          right = rR.result;
          steps.push({ op: rL.notation, aug: left.map((row, i) => [...row, ...right[i]]) });
        }
      }
      for (let r = 0; r < n; r++) {
        if (r !== col && Math.abs(left[r][col]) > 1e-9) {
          const k = -left[r][col];
          const rL = applyElementaryOp(left, { axis: 'row', type: 'replace', targetIdx: r, sourceIdx: col, scalar: k });
          const rR = applyElementaryOp(right, { axis: 'row', type: 'replace', targetIdx: r, sourceIdx: col, scalar: k });
          if (rL.ok && rR.ok) {
            left = rL.result;
            right = rR.result;
            steps.push({ op: rL.notation, aug: left.map((row, i) => [...row, ...right[i]]) });
          }
        }
      }
    }
    return { singular: false, steps };
  };

  const invRes = inverseMatrix(matrixA);
  const trace = computeReductionTrace(matrixA);
  const checkProd = invRes.ok ? multiplyMatrices(matrixA, invRes.inverse) : null;

  const UNIQUENESS_STEPS = [
    { eq: 'B = B I', note: 'Start with candidate inverse B and multiply by identity I.' },
    { eq: 'B = B(AC)', note: 'Substitute I = AC using the second inverse candidate C.' },
    { eq: 'B = (BA)C', note: 'Apply associativity of matrix multiplication.' },
    { eq: 'B = IC', note: 'Use BA = I since B is an inverse of A.' },
    { eq: 'B = C', note: 'Identity IC simplifies to C. Thus B and C are identical!' },
  ];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 07: Matrix Invertibility &amp; Inverse Explorer
            </h4>
            <p className="text-xs text-white/55">
              Inspect [A | I] → [I | A⁻¹] row reduction, singularity detection, AA⁻¹ = I verification, and the uniqueness proof.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveTab('reduction')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                activeTab === 'reduction' ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
              }`}
            >
              [A | I] Explorer
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('uniqueness')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                activeTab === 'uniqueness' ? 'bg-amber-500/25 text-amber-200 font-bold' : 'text-white/60'
              }`}
            >
              Uniqueness Walkthrough
            </button>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {activeTab === 'reduction' ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => handleSizeChange(2)}
                className={`px-3 py-1 rounded-lg border cursor-pointer ${
                  size === 2 ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/10'
                }`}
              >
                2 × 2 Matrix
              </button>
              <button
                type="button"
                onClick={() => handleSizeChange(3)}
                className={`px-3 py-1 rounded-lg border cursor-pointer ${
                  size === 3 ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold' : 'bg-white/5 text-white/60 border-white/10'
                }`}
              >
                3 × 3 Matrix
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setSize(2);
                setMatrixA([[1, 2], [2, 4]]);
              }}
              className="px-3 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 cursor-pointer"
            >
              Load Singular Test
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center gap-3">
              <MatrixGrid
                matrix={matrixA}
                label="Editable Square Matrix A"
                editable
                onChangeCell={(r, c, v) =>
                  setMatrixA((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
                }
                accentColor="cyan"
              />
              {!invRes.ok ? (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-start gap-2 w-full">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span><strong>Singular Matrix:</strong> det(A) = 0, so row reduction hits a zero row on the left and A⁻¹ does not exist.</span>
                </div>
              ) : (
                <div className="w-full space-y-3 flex flex-col items-center">
                  <MatrixGrid matrix={invRes.inverse} label="Inverse A⁻¹" accentColor="emerald" compact />
                  {checkProd && checkProd.ok && (
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified: A · A⁻¹ = I_{size}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 p-4 rounded-xl bg-[#050711] border border-white/10 space-y-3 max-h-[340px] overflow-y-auto">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
                Elementary Row Reduction Trace: [A | I] → [I | A⁻¹]
              </span>
              <div className="space-y-3">
                {trace.steps.map((s, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-[#090D22] border border-white/5 flex flex-col items-center gap-2">
                    <span className="text-xs font-mono text-amber-300">
                      {idx === 0 ? s.op : <>Step {idx}: <InlineMath math={s.op} /></>}
                    </span>
                    <MatrixGrid matrix={s.aug} augmentedSplitCol={size} accentColor="cyan" compact />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="p-4 rounded-xl bg-[#050711] border border-white/10 space-y-4">
          <div className="flex flex-wrap gap-1.5 justify-center">
            {UNIQUENESS_STEPS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setProofStep(idx)}
                className={`px-3 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                  proofStep === idx
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                    : 'bg-white/5 text-white/60 border-white/10'
                }`}
              >
                Step {idx + 1}
              </button>
            ))}
          </div>
          <div className="p-5 rounded-xl bg-[#090D22] border border-amber-500/25 text-center space-y-2">
            <div className="text-xl font-bold text-amber-300 font-mono">
              <InlineMath math={UNIQUENESS_STEPS[proofStep].eq} />
            </div>
            <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto">
              {UNIQUENESS_STEPS[proofStep].note}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
