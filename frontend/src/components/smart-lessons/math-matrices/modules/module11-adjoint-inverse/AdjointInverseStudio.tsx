import { useState } from 'react';
import { Sparkles, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  Matrix,
  adjointMatrix,
  inverseMatrix,
  minorOf,
  cofactorOf,
  multiplyMatrices,
  formatEntry,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function AdjointInverseStudio() {
  const [size, setSize] = useState<2 | 3>(2);
  const [matrix, setMatrix] = useState<Matrix>([
    [2, 3],
    [1, 4],
  ]);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 0]);

  const handleSize = (n: 2 | 3) => {
    setSize(n);
    if (n === 2) {
      setMatrix([[2, 3], [1, 4]]);
    } else {
      setMatrix([
        [1, 2, 3],
        [0, 1, 4],
        [5, 6, 0],
      ]);
    }
    setSelectedCell([0, 0]);
  };

  const resetAll = () => handleSize(size);

  const adjRes = adjointMatrix(matrix);
  const invRes = inverseMatrix(matrix);
  const [sr, sc] = selectedCell;
  const safeR = Math.min(sr, size - 1);
  const safeC = Math.min(sc, size - 1);
  const minor = minorOf(matrix, safeR, safeC);
  const cof = cofactorOf(matrix, safeR, safeC);
  const verifyProd = invRes.ok ? multiplyMatrices(matrix, invRes.inverse) : null;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Sparkles className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 11: Adjoint &amp; Inverse Matrix Studio
            </h4>
            <p className="text-xs text-white/55">
              Sequential pipeline: Original A → Cofactor C → Adjoint Cᵀ → det(A) → Inverse A⁻¹ → AA⁻¹ = I Verification.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            {([2, 3] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleSize(n)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  size === n ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
                }`}
              >
                {n}×{n}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setSize(2);
              setMatrix([[1, 2], [2, 4]]);
              setSelectedCell([0, 0]);
            }}
            className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 text-xs font-mono cursor-pointer"
          >
            Singular Test
          </button>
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

      {/* Pipeline Row */}
      <div className="p-4 rounded-xl bg-[#050711] border border-white/10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
        {/* Step 1: Original Matrix */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold">
            1. Original A (Click entry)
          </span>
          <MatrixGrid
            matrix={matrix}
            editable
            onChangeCell={(r, c, v) =>
              setMatrix((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
            }
            onSelectCell={(r, c) => setSelectedCell([r, c])}
            selectedCell={[safeR, safeC]}
            accentColor="cyan"
            compact
          />
        </div>

        {/* Step 2: Cofactor Matrix */}
        {adjRes.ok && (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-violet-300 font-bold">
              2. Cofactor Matrix C = [C_ij]
            </span>
            <MatrixGrid
              matrix={adjRes.cofactors}
              onSelectCell={(r, c) => setSelectedCell([r, c])}
              selectedCell={[safeR, safeC]}
              accentColor="violet"
              compact
            />
          </div>
        )}

        {/* Step 3: Adjoint Matrix C^T */}
        {adjRes.ok && (
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold">
              3. Adjoint adj(A) = Cᵀ
            </span>
            <MatrixGrid
              matrix={adjRes.adjoint}
              selectedCell={[safeC, safeR]}
              accentColor="amber"
              compact
            />
          </div>
        )}

        {/* Step 4: Inverse Matrix */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
            4. Inverse A⁻¹ = adj(A) / det(A)
          </span>
          {invRes.ok ? (
            <>
              <MatrixGrid matrix={invRes.inverse} accentColor="emerald" compact />
              <span className="text-[11px] font-mono text-emerald-300">
                det(A) = {formatEntry(invRes.det)}
              </span>
            </>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>det(A) = 0 (Singular). Division by zero blocked; A⁻¹ does not exist, though adj(A) is still defined!</span>
            </div>
          )}
        </div>
      </div>

      {/* Entry Inspection & Verification Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-cyan-100">
          <strong className="text-cyan-300 block mb-1">
            Selected Entry ({safeR + 1}, {safeC + 1}) Inspection:
          </strong>
          {minor.ok && cof.ok && (
            <div>
              Minor <InlineMath math={`M_{${safeR + 1}${safeC + 1}} = ${formatEntry(minor.value)}`} />, Sign{' '}
              <InlineMath math={`(-1)^{${safeR + 1}+${safeC + 1}} = ${cof.sign === 1 ? '+1' : '-1'}`} /> ⇒{' '}
              <strong className="text-white">
                <InlineMath math={`C_{${safeR + 1}${safeC + 1}} = ${formatEntry(cof.value)}`} />
              </strong>{' '}
              ⟶ moves to <InlineMath math={`(\\operatorname{adj} A)_{${safeC + 1}${safeR + 1}}`} />.
            </div>
          )}
        </div>

        <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 flex items-center justify-between">
          {invRes.ok && verifyProd && verifyProd.ok ? (
            <div className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                Identity Verification: <InlineMath math={`A \\cdot A^{-1} = I_${size}`} /> holds exactly!
              </span>
            </div>
          ) : (
            <span className="text-rose-300">
              A·adj(A) = 0·I = O (Zero matrix confirms singularity).
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
