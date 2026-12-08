import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { Matrix, addMatrices, subtractMatrices, scaleMatrix, getDimensions } from '../../matrixEngine';

export const MatrixOperationsLab: React.FC = () => {
  const [op, setOp] = useState<'add' | 'sub' | 'scale'>('add');
  const [dimensionMode, setDimensionMode] = useState<'2x2' | '2x3' | 'mismatch'>('2x2');
  const [scalarLambda, setScalarLambda] = useState<number>(2);

  // Matrices state
  const [matrixA, setMatrixA] = useState<Matrix>([
    [2, -1],
    [4, 3],
  ]);

  const [matrixB, setMatrixB] = useState<Matrix>([
    [1, 5],
    [-2, 0],
  ]);

  const handleDimensionChange = (mode: '2x2' | '2x3' | 'mismatch') => {
    setDimensionMode(mode);
    if (mode === '2x2') {
      setMatrixA([
        [2, -1],
        [4, 3],
      ]);
      setMatrixB([
        [1, 5],
        [-2, 0],
      ]);
    } else if (mode === '2x3') {
      setMatrixA([
        [1, 2, -1],
        [0, 3, 4],
      ]);
      setMatrixB([
        [3, -1, 2],
        [4, 0, -2],
      ]);
    } else {
      // Mismatch to demonstrate impossibility
      setMatrixA([
        [2, 3],
        [1, -1],
      ]);
      setMatrixB([
        [1, 0, 4],
        [2, -1, 3],
      ]);
    }
  };

  const updateCellA = (r: number, c: number, val: number) => {
    const next = matrixA.map((row, i) => row.map((v, j) => (i === r && j === c ? val : v)));
    setMatrixA(next);
  };

  const updateCellB = (r: number, c: number, val: number) => {
    const next = matrixB.map((row, i) => row.map((v, j) => (i === r && j === c ? val : v)));
    setMatrixB(next);
  };

  // Compute operation result
  const operationResult = React.useMemo(() => {
    if (op === 'scale') {
      return { ok: true as const, result: scaleMatrix(matrixA, scalarLambda) };
    }
    if (op === 'add') {
      return addMatrices(matrixA, matrixB);
    }
    return subtractMatrices(matrixA, matrixB);
  }, [op, matrixA, matrixB, scalarLambda]);

  const dimA = getDimensions(matrixA);
  const dimB = getDimensions(matrixB);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Visual 03 — Linear Matrix Operations
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Matrix Addition, Subtraction & Scalar Scaling Lab
          </h4>
        </div>
        <div className="flex items-center gap-1.5 bg-[#090D22] p-1 rounded-xl border border-white/10 text-xs font-mono">
          <button
            onClick={() => setOp('add')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              op === 'add' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            A + B
          </button>
          <button
            onClick={() => setOp('sub')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              op === 'sub' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            A - B
          </button>
          <button
            onClick={() => setOp('scale')}
            className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
              op === 'scale' ? 'bg-amber-500 text-black font-bold' : 'text-white/60 hover:text-white'
            }`}
          >
            λ A
          </button>
        </div>
      </div>

      {/* Preset dimension selectors & Scalar Slider */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-[#090D22] p-2.5 rounded-xl border border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-white/60 font-mono">Dimensions:</span>
          {(['2x2', '2x3', 'mismatch'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => handleDimensionChange(mode)}
              className={`px-2.5 py-1 rounded font-mono transition-all cursor-pointer ${
                dimensionMode === mode
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                  : 'bg-white/5 text-white/50 hover:text-white'
              }`}
            >
              {mode === '2x2' ? '2×2' : mode === '2x3' ? '2×3' : 'Order Mismatch (2×2 with 2×3)'}
            </button>
          ))}
        </div>

        {op === 'scale' && (
          <div className="flex items-center gap-3">
            <span className="text-white/70 font-mono">
              Scalar <InlineMath math="\lambda" /> = <span className="text-amber-400 font-bold">{scalarLambda}</span>
            </span>
            <input
              type="range"
              min="-3"
              max="4"
              value={scalarLambda}
              onChange={(e) => setScalarLambda(parseInt(e.target.value, 10))}
              className="w-28 accent-amber-400 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Operation Visual Layout */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-3 py-2 overflow-x-auto">
        {/* Matrix A */}
        <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-[#090D22] border border-white/5">
          <span className="text-[11px] font-mono text-cyan-400 font-bold">
            Matrix A ({dimA.rows}×{dimA.cols})
          </span>
          <div className="inline-flex items-center gap-1.5">
            <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-cyan-400 rounded-l-[3px]" />
            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: `repeat(${dimA.cols}, minmax(40px, 1fr))` }}
            >
              {matrixA.map((row, r) =>
                row.map((val, c) => (
                  <input
                    key={`A-${r}-${c}`}
                    type="number"
                    value={val}
                    onChange={(e) => updateCellA(r, c, parseFloat(e.target.value) || 0)}
                    className="w-10 h-9 text-center bg-white/5 border border-white/10 rounded font-mono text-xs text-white focus:bg-cyan-500/20 focus:border-cyan-400 focus:outline-none"
                  />
                ))
              )}
            </div>
            <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-cyan-400 rounded-r-[3px]" />
          </div>
        </div>

        {/* Operator Symbol */}
        <div className="font-mono text-xl font-bold text-amber-400 px-1">
          {op === 'add' ? '+' : op === 'sub' ? '−' : '×'}
        </div>

        {/* Matrix B or Scalar Badge */}
        {op !== 'scale' ? (
          <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-[11px] font-mono text-pink-400 font-bold">
              Matrix B ({dimB.rows}×{dimB.cols})
            </span>
            <div className="inline-flex items-center gap-1.5">
              <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-pink-400 rounded-l-[3px]" />
              <div
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${dimB.cols}, minmax(40px, 1fr))` }}
              >
                {matrixB.map((row, r) =>
                  row.map((val, c) => (
                    <input
                      key={`B-${r}-${c}`}
                      type="number"
                      value={val}
                      onChange={(e) => updateCellB(r, c, parseFloat(e.target.value) || 0)}
                      className="w-10 h-9 text-center bg-white/5 border border-white/10 rounded font-mono text-xs text-white focus:bg-pink-500/20 focus:border-pink-400 focus:outline-none"
                    />
                  ))
                )}
              </div>
              <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-pink-400 rounded-r-[3px]" />
            </div>
          </div>
        ) : (
          <div className="px-4 py-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-center">
            <span className="text-[10px] font-mono text-white/50 block">Scalar Multiplier</span>
            <span className="font-mono text-2xl font-bold text-amber-400">λ = {scalarLambda}</span>
          </div>
        )}

        {/* Equals Sign */}
        <div className="font-mono text-xl font-bold text-white/40 px-1">=</div>

        {/* Result Matrix or Error */}
        {operationResult.ok ? (
          <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-[#090D22] border border-amber-500/30 shadow-lg shadow-amber-500/10">
            <span className="text-[11px] font-mono text-amber-400 font-bold">
              Resultant Matrix ({operationResult.result.length}×{operationResult.result[0].length})
            </span>
            <div className="inline-flex items-center gap-1.5">
              <div className="w-2 self-stretch border-l-2 border-t-2 border-b-2 border-amber-400 rounded-l-[3px]" />
              <div
                className="grid gap-1.5"
                style={{
                  gridTemplateColumns: `repeat(${operationResult.result[0].length}, minmax(42px, 1fr))`,
                }}
              >
                {operationResult.result.map((row, r) =>
                  row.map((val, c) => (
                    <div
                      key={`res-${r}-${c}`}
                      className="w-11 h-9 rounded bg-amber-500/20 border border-amber-500/40 flex items-center justify-center font-mono text-xs font-bold text-amber-300"
                    >
                      {val}
                    </div>
                  ))
                )}
              </div>
              <div className="w-2 self-stretch border-r-2 border-t-2 border-b-2 border-amber-400 rounded-r-[3px]" />
            </div>
          </div>
        ) : (
          <div className="p-3 bg-rose-500/15 border border-rose-500/40 rounded-xl max-w-xs text-center space-y-1">
            <span className="text-xs font-bold font-mono text-rose-400 block">Operation Incompatible</span>
            <p className="text-[11px] text-rose-200/90 leading-relaxed font-sans">
              {'error' in operationResult ? operationResult.error : 'Dimensions are incompatible'}
            </p>
          </div>
        )}
      </div>

      {/* Analytical Footnote */}
      <div className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-800/40 text-[11px] text-cyan-200/90 leading-relaxed">
        <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Axiom:</span>
        Matrix addition and subtraction are strictly entry-wise: <InlineMath math="[a_{ij} \pm b_{ij}]" />. Both matrices MUST possess identical dimensions <InlineMath math="m \times n" />. Scalar multiplication distributes over every individual entry: <InlineMath math="\lambda A = [\lambda a_{ij}]" />.
      </div>
    </div>
  );
};
