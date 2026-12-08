import { useState, useEffect } from 'react';
import { Calculator, Play, Pause, RotateCcw, ArrowRightLeft, AlertCircle, Sparkles } from 'lucide-react';
import {
  Matrix,
  multiplyMatrices,
  createZeroMatrix,
  formatEntry,
  determinant,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function MatrixMultiplicationStudio() {
  const [studioMode, setStudioMode] = useState<'multiply' | 'transform2d'>('multiply');

  // Multiplication state
  const [rowsA, setRowsA] = useState(2);
  const [colsA, setColsA] = useState(2);
  const [rowsB, setRowsB] = useState(2);
  const [colsB, setColsB] = useState(2);

  const [matrixA, setMatrixA] = useState<Matrix>([
    [1, 2],
    [3, 4],
  ]);
  const [matrixB, setMatrixB] = useState<Matrix>([
    [2, 1],
    [0, 3],
  ]);

  const [activeCell, setActiveCell] = useState<[number, number]>([0, 0]);
  const [isPlaying, setIsPlaying] = useState(false);

  // 2D Transformation state (enrichment)
  const [transMat, setTransMat] = useState<Matrix>([
    [1.5, 0.5],
    [0, 1],
  ]);

  const prodRes = multiplyMatrices(matrixA, matrixB);

  // Playback sweep over result entries
  useEffect(() => {
    if (!isPlaying || !prodRes.ok) return;
    const timer = setInterval(() => {
      setActiveCell(([r, c]) => {
        const nextC = c + 1;
        if (nextC < colsB) return [r, nextC];
        const nextR = r + 1;
        if (nextR < rowsA) return [nextR, 0];
        return [0, 0];
      });
    }, 1100);
    return () => clearInterval(timer);
  }, [isPlaying, prodRes.ok, rowsA, colsB]);

  const resizeM = (M: Matrix, r: number, c: number): Matrix => {
    const out = createZeroMatrix(r, c);
    for (let i = 0; i < Math.min(M.length, r); i++) {
      for (let j = 0; j < Math.min(M[0].length, c); j++) out[i][j] = M[i][j];
    }
    return out;
  };

  const handleSwap = () => {
    setIsPlaying(false);
    const oldA = matrixA;
    const oldB = matrixB;
    setMatrixA(oldB);
    setMatrixB(oldA);
    setRowsA(rowsB);
    setColsA(colsB);
    setRowsB(rowsA);
    setColsB(colsA);
    setActiveCell([0, 0]);
  };

  const resetAll = () => {
    setIsPlaying(false);
    setRowsA(2); setColsA(2); setRowsB(2); setColsB(2);
    setMatrixA([[1, 2], [3, 4]]);
    setMatrixB([[2, 1], [0, 3]]);
    setActiveCell([0, 0]);
    setTransMat([[1.5, 0.5], [0, 1]]);
  };

  const [selR, selC] = activeCell;
  const safeR = Math.min(selR, rowsA - 1);
  const safeC = Math.min(selC, colsB - 1);

  // Build terms for row i of A * col j of B
  const rowTerms = prodRes.ok
    ? Array.from({ length: colsA }, (_, k) => ({
        a: matrixA[safeR][k],
        b: matrixB[k][safeC],
        prod: matrixA[safeR][k] * matrixB[k][safeC],
      }))
    : [];

  // 2D transformation unit square vertices: (0,0), (1,0), (1,1), (0,1)
  const squarePts: [number, number][] = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ];
  const transformedPts = squarePts.map(([x, y]) => [
    transMat[0][0] * x + transMat[0][1] * y,
    transMat[1][0] * x + transMat[1][1] * y,
  ]);
  const transDet = determinant(transMat);
  const toSvg = (x: number, y: number) => `${130 + x * 40},${130 - y * 40}`;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Calculator className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 04: Matrix Multiplication Studio
            </h4>
            <p className="text-xs text-white/55">
              Row-by-column inner product highlighting, order compatibility check, swap A ↔ B, and 2D linear transformation view.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            <button
              type="button"
              onClick={() => setStudioMode('multiply')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                studioMode === 'multiply' ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
              }`}
            >
              Row × Col Studio
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('transform2d')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer flex items-center gap-1 ${
                studioMode === 'transform2d' ? 'bg-amber-500/25 text-amber-200 font-bold' : 'text-white/60'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              2D Transform
            </button>
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 cursor-pointer"
            title="Reset Studio"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {studioMode === 'multiply' ? (
        <>
          {/* Dimension Controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-xs font-mono">
            <div className="md:col-span-5 p-3 rounded-xl bg-[#050711] border border-white/10 flex items-center justify-between gap-2">
              <span className="text-cyan-300 font-bold">Order A:</span>
              <div className="flex items-center gap-1.5">
                <select
                  value={rowsA}
                  onChange={(e) => {
                    const r = Number(e.target.value);
                    setRowsA(r);
                    setMatrixA((p) => resizeM(p, r, colsA));
                    setActiveCell([0, 0]);
                  }}
                  className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
                >
                  {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                <span>×</span>
                <select
                  value={colsA}
                  onChange={(e) => {
                    const c = Number(e.target.value);
                    setColsA(c);
                    setMatrixA((p) => resizeM(p, rowsA, c));
                  }}
                  className="bg-[#090D22] border border-amber-500/30 rounded px-2 py-1 text-amber-300 font-bold"
                >
                  {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>

            <div className="md:col-span-2 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleSwap}
                className="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 cursor-pointer"
                title="Swap A and B to test noncommutativity"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>Swap A ↔ B</span>
              </button>
            </div>

            <div className="md:col-span-5 p-3 rounded-xl bg-[#050711] border border-white/10 flex items-center justify-between gap-2">
              <span className="text-violet-300 font-bold">Order B:</span>
              <div className="flex items-center gap-1.5">
                <select
                  value={rowsB}
                  onChange={(e) => {
                    const r = Number(e.target.value);
                    setRowsB(r);
                    setMatrixB((p) => resizeM(p, r, colsB));
                  }}
                  className="bg-[#090D22] border border-amber-500/30 rounded px-2 py-1 text-amber-300 font-bold"
                >
                  {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
                <span>×</span>
                <select
                  value={colsB}
                  onChange={(e) => {
                    const c = Number(e.target.value);
                    setColsB(c);
                    setMatrixB((p) => resizeM(p, rowsB, c));
                    setActiveCell([0, 0]);
                  }}
                  className="bg-[#090D22] border border-white/15 rounded px-2 py-1 text-white"
                >
                  {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Matrices Display */}
          <div className="p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col lg:flex-row items-center justify-center gap-4 overflow-x-auto">
            <MatrixGrid
              matrix={matrixA}
              label={`A (${rowsA} × ${colsA})`}
              editable
              onChangeCell={(r, c, v) =>
                setMatrixA((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
              }
              highlightRow={prodRes.ok ? safeR : null}
              accentColor="cyan"
            />

            <span className="font-mono text-xl font-bold text-white/60">×</span>

            <MatrixGrid
              matrix={matrixB}
              label={`B (${rowsB} × ${colsB})`}
              editable
              onChangeCell={(r, c, v) =>
                setMatrixB((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
              }
              highlightCol={prodRes.ok ? safeC : null}
              accentColor="violet"
            />

            <span className="font-mono text-xl font-bold text-white/60">=</span>

            {prodRes.ok ? (
              <MatrixGrid
                matrix={prodRes.result}
                label={`AB (${rowsA} × ${colsB}) — Click entry`}
                onSelectCell={(r, c) => {
                  setIsPlaying(false);
                  setActiveCell([r, c]);
                }}
                selectedCell={[safeR, safeC]}
                accentColor="emerald"
              />
            ) : (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs max-w-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{'error' in prodRes ? prodRes.error : 'Incompatible dimensions.'}</span>
              </div>
            )}
          </div>

          {/* Step-by-Step Row-by-Column Calculation Bar */}
          {prodRes.ok && (
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="space-y-1 text-xs sm:text-sm font-mono">
                <span className="text-[11px] uppercase text-cyan-300 font-bold block">
                  Row {safeR + 1} of A · Column {safeC + 1} of B → Entry c_{safeR + 1}{safeC + 1}
                </span>
                <div className="text-white/90 break-all">
                  {rowTerms.map((t, idx) => (
                    <span key={idx}>
                      {idx > 0 && ' + '}
                      ({formatEntry(t.a)})({formatEntry(t.b)})
                    </span>
                  ))}
                  {' = '}
                  {rowTerms.map((t, idx) => (
                    <span key={idx}>
                      {idx > 0 && (t.prod >= 0 ? ' + ' : ' − ')}
                      {idx === 0 ? formatEntry(t.prod) : formatEntry(Math.abs(t.prod))}
                    </span>
                  ))}
                  {' = '}
                  <strong className="text-emerald-300">{formatEntry(prodRes.result[safeR][safeC])}</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/35 text-xs font-mono font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Sweep' : 'Animate Entries'}</span>
              </button>
            </div>
          )}
        </>
      ) : (
        /* 2D Transformation Mode (Enrichment) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'Scale (2×, 1.5×)', m: [[2, 0], [0, 1.5]] },
                { label: 'Shear', m: [[1, 0.8], [0, 1]] },
                { label: 'Reflect X-axis', m: [[1, 0], [0, -1]] },
                { label: 'Rotate 90°', m: [[0, -1], [1, 0]] },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setTransMat(p.m)}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-amber-500/20 text-white/75 hover:text-amber-200 border border-white/10 text-xs font-mono cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center gap-2">
              <MatrixGrid
                matrix={transMat}
                label="2×2 Transformation Matrix T"
                editable
                onChangeCell={(r, c, v) =>
                  setTransMat((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
                }
                accentColor="amber"
              />
              <span className="text-xs font-mono text-white/70">
                Area scale factor <InlineMath math="|\det(T)|" /> ={' '}
                <strong className="text-amber-300">{transDet.ok ? Math.abs(transDet.value).toFixed(2) : '0'}</strong>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center">
            <svg viewBox="0 0 260 260" className="w-full max-w-[260px] h-auto">
              <line x1="10" y1="130" x2="250" y2="130" stroke="rgba(255,255,255,0.18)" />
              <line x1="130" y1="10" x2="130" y2="250" stroke="rgba(255,255,255,0.18)" />
              {/* Original Unit Square */}
              <polygon
                points={squarePts.map(([x, y]) => toSvg(x, y)).join(' ')}
                fill="rgba(34,211,238,0.12)"
                stroke="#22d3ee"
                strokeWidth="1.5"
                strokeDasharray="4,3"
              />
              {/* Transformed Shape */}
              <polygon
                points={transformedPts.map(([x, y]) => toSvg(x, y)).join(' ')}
                fill="rgba(251,191,36,0.22)"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <circle cx="130" cy="130" r="3" fill="#fff" />
              <text x="235" y="124" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">x</text>
              <text x="136" y="20" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">y</text>
            </svg>
            <span className="text-[11px] font-mono text-white/60 mt-1">
              Cyan dashed: Unit Square → Amber solid: Image under <InlineMath math="T\vec{x}" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
