import { useState } from 'react';
import { Layers, RotateCcw, Check } from 'lucide-react';
import { Matrix, classifyMatrix, createZeroMatrix } from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function MatrixTypeClassifierLab() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [matrix, setMatrix] = useState<Matrix>([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ]);

  const cls = classifyMatrix(matrix);

  const applyPreset = (name: string) => {
    switch (name) {
      case 'identity':
        setRows(3);
        setCols(3);
        setMatrix([
          [1, 0, 0],
          [0, 1, 0],
          [0, 0, 1],
        ]);
        break;
      case 'scalar':
        setRows(3);
        setCols(3);
        setMatrix([
          [5, 0, 0],
          [0, 5, 0],
          [0, 0, 5],
        ]);
        break;
      case 'diagonal':
        setRows(3);
        setCols(3);
        setMatrix([
          [2, 0, 0],
          [0, -3, 0],
          [0, 0, 0],
        ]);
        break;
      case 'upper':
        setRows(3);
        setCols(3);
        setMatrix([
          [1, 4, -2],
          [0, 3, 5],
          [0, 0, 7],
        ]);
        break;
      case 'symmetric':
        setRows(3);
        setCols(3);
        setMatrix([
          [2, -1, 4],
          [-1, 5, 3],
          [4, 3, -6],
        ]);
        break;
      case 'skew':
        setRows(3);
        setCols(3);
        setMatrix([
          [0, 2, -5],
          [-2, 0, 3],
          [5, -3, 0],
        ]);
        break;
      case 'row':
        setRows(1);
        setCols(3);
        setMatrix([[3, -1, 8]]);
        break;
      case 'column':
        setRows(3);
        setCols(1);
        setMatrix([[4], [0], [-2]]);
        break;
      default:
        setRows(2);
        setCols(2);
        setMatrix(createZeroMatrix(2, 2));
    }
  };

  const handleResize = (newR: number, newC: number) => {
    setRows(newR);
    setCols(newC);
    const out = createZeroMatrix(newR, newC);
    for (let i = 0; i < Math.min(matrix.length, newR); i++) {
      for (let j = 0; j < Math.min(matrix[0].length, newC); j++) {
        out[i][j] = matrix[i][j];
      }
    }
    setMatrix(out);
  };

  const updateCell = (r: number, c: number, val: number) => {
    setMatrix((prev) => prev.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row)));
  };

  const badges = [
    { name: 'Row Matrix', active: cls.isRow, reason: 'Order 1 × n (single row)' },
    { name: 'Column Matrix', active: cls.isColumn, reason: 'Order m × 1 (single column)' },
    { name: 'Square Matrix', active: cls.isSquare, reason: 'm = n (equal rows & columns)' },
    { name: 'Rectangular Matrix', active: cls.isRectangular, reason: 'm ≠ n (unequal dimensions)' },
    { name: 'Zero (Null) Matrix', active: cls.isZero, reason: 'All entries equal 0' },
    { name: 'Diagonal Matrix', active: cls.isDiagonal, reason: 'Square with a_ij = 0 for all i ≠ j' },
    { name: 'Scalar Matrix', active: cls.isScalar, reason: 'Diagonal with equal diagonal entries λ' },
    { name: 'Identity Matrix', active: cls.isIdentity, reason: 'Scalar matrix with λ = 1' },
    { name: 'Upper Triangular', active: cls.isUpperTriangular, reason: 'Square with a_ij = 0 for all i > j' },
    { name: 'Lower Triangular', active: cls.isLowerTriangular, reason: 'Square with a_ij = 0 for all i < j' },
    { name: 'Symmetric (Aᵀ = A)', active: cls.isSymmetric, reason: 'Square with a_ij = a_ji everywhere' },
    { name: 'Skew-Symmetric (Aᵀ = -A)', active: cls.isSkewSymmetric, reason: 'a_ij = -a_ji and zero main diagonal' },
  ];

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Layers className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 02: Matrix Type Classifier
            </h4>
            <p className="text-xs text-white/55">
              Edit entries or load presets to observe overlapping classifications and structural zeros.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => applyPreset('identity')}
          className="self-start sm:self-auto p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
          title="Reset to Identity Matrix"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'identity', label: 'Identity I₃' },
          { id: 'scalar', label: 'Scalar (5I₃)' },
          { id: 'diagonal', label: 'Diagonal' },
          { id: 'upper', label: 'Upper Triangular' },
          { id: 'symmetric', label: 'Symmetric' },
          { id: 'skew', label: 'Skew-Symmetric' },
          { id: 'row', label: 'Row (1×3)' },
          { id: 'column', label: 'Column (3×1)' },
          { id: 'zero', label: 'Zero Matrix' },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p.id)}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-white/75 hover:text-cyan-200 border border-white/10 text-xs font-mono cursor-pointer transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4 text-xs font-mono">
            <label className="flex items-center gap-1.5 text-white/60">
              <span>Rows:</span>
              <select
                value={rows}
                onChange={(e) => handleResize(Number(e.target.value), cols)}
                className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-cyan-300"
              >
                {[1, 2, 3].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-1.5 text-white/60">
              <span>Cols:</span>
              <select
                value={cols}
                onChange={(e) => handleResize(rows, Number(e.target.value))}
                className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-cyan-300"
              >
                {[1, 2, 3].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>

          <MatrixGrid
            matrix={matrix}
            label={`Active Matrix (${cls.orderLabel})`}
            editable
            onChangeCell={updateCell}
            highlightDiagonal={cls.isSquare}
            accentColor="cyan"
          />

          <p className="text-[11px] text-white/50 text-center font-mono">
            {cls.isSquare
              ? 'Green cells highlight the principal diagonal (i = j).'
              : 'Rectangular matrix (m ≠ n): no principal diagonal.'}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {badges.map((b) => (
            <div
              key={b.name}
              className={`p-2.5 rounded-xl border text-xs transition-all ${
                b.active
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-200'
                  : 'bg-[#050711]/70 border-white/5 text-white/35'
              }`}
            >
              <div className="flex items-center justify-between font-bold font-heading">
                <span>{b.name}</span>
                {b.active && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </div>
              <p className="text-[11px] mt-0.5 opacity-80">{b.reason}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-100">
        <strong className="text-cyan-300 font-heading">Notice Overlapping Hierarchy: </strong>
        An Identity matrix (<InlineMath math="I_3" />) simultaneously qualifies as a Scalar matrix (<InlineMath math="\lambda = 1" />), Diagonal matrix, Upper Triangular, Lower Triangular, Symmetric, and Square matrix!
      </div>
    </div>
  );
}
