import { useState } from 'react';
import { Hash, RotateCcw } from 'lucide-react';
import { Matrix, determinant, getSubmatrix, formatEntry } from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function DeterminantEvaluationStudio() {
  const [order, setOrder] = useState<1 | 2 | 3>(3);
  const [matrix, setMatrix] = useState<Matrix>([
    [1, 2, 3],
    [0, 1, 4],
    [5, 6, 0],
  ]);
  const [expandMode, setExpandMode] = useState<'r0' | 'r1' | 'r2' | 'c0' | 'c1' | 'c2' | 'sarrus'>('r0');

  const handleOrder = (n: 1 | 2 | 3) => {
    setOrder(n);
    if (n === 1) setMatrix([[7]]);
    else if (n === 2) setMatrix([[2, 3], [1, 4]]);
    else setMatrix([[1, 2, 3], [0, 1, 4], [5, 6, 0]]);
    setExpandMode('r0');
  };

  const resetAll = () => handleOrder(order);

  const detRes = determinant(matrix);
  const detVal = detRes.ok ? detRes.value : 0;

  // Compute cofactor expansion terms for order 3
  const expansionTerms =
    order === 3 && expandMode !== 'sarrus'
      ? [0, 1, 2].map((idx) => {
          const isRow = expandMode.startsWith('r');
          const fixed = Number(expandMode.slice(1));
          const r = isRow ? fixed : idx;
          const c = isRow ? idx : fixed;
          const sign = (r + c) % 2 === 0 ? 1 : -1;
          const sub = getSubmatrix(matrix, r, c);
          const subDet = determinant(sub);
          const subVal = subDet.ok ? subDet.value : 0;
          return {
            r,
            c,
            entry: matrix[r][c],
            sign,
            sub,
            subVal,
            term: sign * matrix[r][c] * subVal,
          };
        })
      : [];

  // Sarrus diagonals for 3x3
  const m = matrix;
  const sarrusPos =
    order === 3
      ? [
          { label: 'a₁₁a₂₂a₃₃', val: m[0][0] * m[1][1] * m[2][2] },
          { label: 'a₁₂a₂₃a₃₁', val: m[0][1] * m[1][2] * m[2][0] },
          { label: 'a₁₃a₂₁a₃₂', val: m[0][2] * m[1][0] * m[2][1] },
        ]
      : [];
  const sarrusNeg =
    order === 3
      ? [
          { label: 'a₃₁a₂₂a₁₃', val: m[2][0] * m[1][1] * m[0][2] },
          { label: 'a₃₂a₂₃a₁₁', val: m[2][1] * m[1][2] * m[0][0] },
          { label: 'a₃₃a₂₁a₁₂', val: m[2][2] * m[1][0] * m[0][1] },
        ]
      : [];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Hash className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 08: Determinant Evaluation Studio
            </h4>
            <p className="text-xs text-white/55">
              Evaluate determinants of order 1, 2, or 3 along any row/column or via Sarrus rule.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            {([1, 2, 3] as const).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleOrder(n)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                  order === n ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
                }`}
              >
                {n}×{n}
              </button>
            ))}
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

      {order === 3 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          <span className="text-white/50 mr-1">Expand via:</span>
          {[
            { id: 'r0', label: 'Row 1' },
            { id: 'r1', label: 'Row 2' },
            { id: 'r2', label: 'Row 3' },
            { id: 'c0', label: 'Col 1' },
            { id: 'c1', label: 'Col 2' },
            { id: 'c2', label: 'Col 3' },
            { id: 'sarrus', label: 'Sarrus Rule' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setExpandMode(m.id as any)}
              className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                expandMode === m.id
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/10'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center gap-3">
          <MatrixGrid
            matrix={matrix}
            variant="determinant"
            label={`det(A) — Order ${order}`}
            editable
            onChangeCell={(r, c, v) =>
              setMatrix((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
            }
            highlightRow={order === 3 && expandMode.startsWith('r') ? Number(expandMode.slice(1)) : null}
            highlightCol={order === 3 && expandMode.startsWith('c') ? Number(expandMode.slice(1)) : null}
            accentColor="cyan"
          />

          <div className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 font-mono text-sm font-bold text-emerald-300">
            det(A) = {formatEntry(detVal)}
          </div>
          <span className="text-[11px] font-mono text-white/55 text-center">
            {detVal > 0
              ? 'Positive: preserves geometric orientation.'
              : detVal < 0
              ? 'Negative: reverses geometric orientation.'
              : 'Zero: singular / collapses area or volume to 0.'}
          </span>
        </div>

        <div className="lg:col-span-7 p-4 rounded-xl bg-[#050711] border border-white/10 space-y-3 text-xs font-mono">
          {order === 1 && (
            <div className="text-center py-6 text-sm text-cyan-200">
              Order 1 determinant equals its single entry: <strong className="text-white">{formatEntry(matrix[0][0])}</strong>
            </div>
          )}

          {order === 2 && (
            <div className="space-y-2 text-center py-4">
              <div className="text-cyan-300 font-bold">Main Diagonal − Anti-Diagonal Formula:</div>
              <div className="text-sm text-white">
                ({formatEntry(matrix[0][0])})({formatEntry(matrix[1][1])}) − ({formatEntry(matrix[0][1])})({formatEntry(matrix[1][0])}) ={' '}
                {formatEntry(matrix[0][0] * matrix[1][1])} − ({formatEntry(matrix[0][1] * matrix[1][0])}) ={' '}
                <strong className="text-emerald-300">{formatEntry(detVal)}</strong>
              </div>
            </div>
          )}

          {order === 3 && expandMode !== 'sarrus' && (
            <div className="space-y-3">
              <span className="text-cyan-300 font-bold block">Subdeterminant Expansion Steps:</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {expansionTerms.map((t, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#090D22] border border-white/10 flex flex-col items-center gap-1.5">
                    <span className="text-amber-300 font-bold">
                      {t.sign === 1 ? '+' : '−'} ({formatEntry(t.entry)}) × det
                    </span>
                    <MatrixGrid matrix={t.sub} variant="determinant" accentColor="violet" compact />
                    <span className="text-white/75">
                      = {t.sign === 1 ? '' : '−'}({formatEntry(t.entry)})({formatEntry(t.subVal)}) ={' '}
                      <strong className="text-emerald-300">{formatEntry(t.term)}</strong>
                    </span>
                  </div>
                ))}
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 text-center text-white">
                Sum = {expansionTerms.map((t) => formatEntry(t.term)).join(' + ')} ={' '}
                <strong className="text-emerald-300">{formatEntry(detVal)}</strong>
              </div>
            </div>
          )}

          {order === 3 && expandMode === 'sarrus' && (
            <div className="space-y-3">
              <span className="text-amber-300 font-bold block">
                Sarrus Rule (3×3 Only — Sum of Downward Diagonals − Upward Diagonals)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 space-y-1">
                  <span className="text-emerald-300 font-bold block">+ Downward Products:</span>
                  {sarrusPos.map((p, i) => (
                    <div key={i}>{p.label} = {formatEntry(p.val)}</div>
                  ))}
                  <div className="border-t border-white/10 pt-1 font-bold text-white">
                    Sum₁ = {formatEntry(sarrusPos.reduce((a, b) => a + b.val, 0))}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 space-y-1">
                  <span className="text-rose-300 font-bold block">− Upward Products:</span>
                  {sarrusNeg.map((p, i) => (
                    <div key={i}>{p.label} = {formatEntry(p.val)}</div>
                  ))}
                  <div className="border-t border-white/10 pt-1 font-bold text-white">
                    Sum₂ = {formatEntry(sarrusNeg.reduce((a, b) => a + b.val, 0))}
                  </div>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 text-center text-white font-bold">
                det(A) = Sum₁ − Sum₂ = <span className="text-emerald-300">{formatEntry(detVal)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
