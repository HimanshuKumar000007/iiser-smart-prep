import { useState } from 'react';
import { Scale, RotateCcw, ArrowRight } from 'lucide-react';
import {
  Matrix,
  determinant,
  transposeMatrix,
  scaleMatrix,
  applyElementaryOp,
  cloneMatrix,
  formatEntry,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

const BASE_MAT: Matrix = [
  [2, 1, 0],
  [1, 3, -1],
  [0, 2, 4],
];

export function DeterminantPropertiesExplorer() {
  const [matrixA, setMatrixA] = useState<Matrix>(() => cloneMatrix(BASE_MAT));
  const [matrixB, setMatrixB] = useState<Matrix>(() => cloneMatrix(BASE_MAT));
  const [opLabel, setOpLabel] = useState<string>('Identity (No change)');
  const [ruleNote, setRuleNote] = useState<string>('Apply any transformation below to compare det(A) and det(B).');
  const [kScalar, setKScalar] = useState<number>(2);

  const detARes = determinant(matrixA);
  const detBRes = determinant(matrixB);
  const detA = detARes.ok ? detARes.value : 0;
  const detB = detBRes.ok ? detBRes.value : 0;

  const applyTransform = (kind: 'transpose' | 'swapRows' | 'scaleRow1' | 'scaleAll' | 'replaceRow2') => {
    if (kind === 'transpose') {
      setMatrixB(transposeMatrix(matrixA));
      setOpLabel('B = A^T');
      setRuleNote('Transpose leaves the determinant unchanged: det(Aᵀ) = det(A).');
    } else if (kind === 'swapRows') {
      const res = applyElementaryOp(matrixA, { axis: 'row', type: 'swap', targetIdx: 0, sourceIdx: 1 });
      if (res.ok) {
        setMatrixB(res.result);
        setOpLabel('R_1 \\leftrightarrow R_2');
        setRuleNote('Interchanging two rows multiplies the determinant by −1: det(B) = −det(A).');
      }
    } else if (kind === 'scaleRow1') {
      const k = kScalar || 2;
      const res = applyElementaryOp(matrixA, { axis: 'row', type: 'scale', targetIdx: 0, scalar: k });
      if (res.ok) {
        setMatrixB(res.result);
        setOpLabel(`R_1 \\to ${formatEntry(k)}R_1`);
        setRuleNote(`Scaling a single row by k = ${formatEntry(k)} multiplies the determinant by k: det(B) = ${formatEntry(k)}·det(A).`);
      }
    } else if (kind === 'scaleAll') {
      const k = kScalar || 2;
      setMatrixB(scaleMatrix(matrixA, k));
      setOpLabel(`B = ${formatEntry(k)}A`);
      setRuleNote(`Scaling ALL 3 rows of a 3×3 matrix extracts k³ = (${formatEntry(k)})³ = ${formatEntry(k * k * k)}: det(kA) = kⁿ det(A).`);
    } else if (kind === 'replaceRow2') {
      const k = kScalar || 2;
      const res = applyElementaryOp(matrixA, { axis: 'row', type: 'replace', targetIdx: 1, sourceIdx: 0, scalar: k });
      if (res.ok) {
        setMatrixB(res.result);
        setOpLabel(`R_2 \\to R_2 + (${formatEntry(k)})R_1`);
        setRuleNote('Row replacement preserves the determinant completely: det(B) = det(A).');
      }
    }
  };

  const resetAll = () => {
    setMatrixA(cloneMatrix(BASE_MAT));
    setMatrixB(cloneMatrix(BASE_MAT));
    setOpLabel('Identity (No change)');
    setRuleNote('Apply any transformation below to compare det(A) and det(B).');
    setKScalar(2);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Scale className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 09: Determinant Properties Explorer
            </h4>
            <p className="text-xs text-white/55">
              Test transpose, row swap, single-row scaling, full matrix scaling kA, and row replacement on det(A).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="self-start sm:self-auto p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Transformation Action Buttons */}
      <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 flex flex-wrap items-center gap-2 text-xs font-mono">
        <label className="flex items-center gap-1.5 text-amber-300 mr-2">
          <span>k =</span>
          <input
            type="number"
            step="any"
            value={kScalar}
            onChange={(e) => setKScalar(parseFloat(e.target.value) || 2)}
            className="w-14 px-1.5 py-1 rounded bg-[#090D22] border border-white/15 text-center"
          />
        </label>
        {[
          { id: 'transpose', label: 'Transpose (Aᵀ)' },
          { id: 'swapRows', label: 'Swap R₁ ↔ R₂' },
          { id: 'scaleRow1', label: `Scale Row 1 (kR₁)` },
          { id: 'scaleAll', label: `Scale Matrix (kA)` },
          { id: 'replaceRow2', label: `Replace R₂ → R₂ + kR₁` },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => applyTransform(btn.id as any)}
            className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-500/30 cursor-pointer transition-colors"
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Comparison Display */}
      <div className="p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col md:flex-row items-center justify-around gap-5">
        <div className="flex flex-col items-center gap-2">
          <MatrixGrid
            matrix={matrixA}
            variant="determinant"
            label="Original Matrix A (Editable)"
            editable
            onChangeCell={(r, c, v) => {
              const updated = matrixA.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row));
              setMatrixA(updated);
              setMatrixB(updated);
              setOpLabel('Updated A');
            }}
            accentColor="cyan"
          />
          <span className="px-3 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 font-mono text-xs font-bold text-cyan-300">
            det(A) = {formatEntry(detA)}
          </span>
        </div>

        <div className="flex flex-col items-center gap-1.5 font-mono text-xs">
          <ArrowRight className="w-5 h-5 text-amber-400" />
          <div className="px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-200">
            <InlineMath math={opLabel} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <MatrixGrid matrix={matrixB} variant="determinant" label="Transformed Matrix B" accentColor="emerald" />
          <span className="px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs font-bold text-emerald-300">
            det(B) = {formatEntry(detB)}
          </span>
        </div>
      </div>

      <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-cyan-100 text-center">
        {ruleNote}
      </div>
    </div>
  );
}
