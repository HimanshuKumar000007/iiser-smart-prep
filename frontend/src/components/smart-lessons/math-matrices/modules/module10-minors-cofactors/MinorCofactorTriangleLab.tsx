import { useState } from 'react';
import { Scissors, Triangle, RotateCcw } from 'lucide-react';
import {
  Matrix,
  minorOf,
  cofactorOf,
  determinant,
  triangleAreaFromPoints,
  formatEntry,
} from '../../matrixEngine';
import { MatrixGrid } from '../../MatrixGrid';
import { InlineMath } from '../../MathView';

export function MinorCofactorTriangleLab() {
  const [mode, setMode] = useState<'matrix' | 'triangle'>('matrix');

  // Matrix Mode State
  const [matrix, setMatrix] = useState<Matrix>([
    [1, 2, 3],
    [0, 1, 4],
    [5, 6, 0],
  ]);
  const [selectedCell, setSelectedCell] = useState<[number, number]>([0, 1]);

  // Triangle Mode State
  const [p1, setP1] = useState<[number, number]>([0, 0]);
  const [p2, setP2] = useState<[number, number]>([4, 0]);
  const [p3, setP3] = useState<[number, number]>([0, 3]);

  const [sr, sc] = selectedCell;
  const minorRes = minorOf(matrix, sr, sc);
  const cofRes = cofactorOf(matrix, sr, sc);
  const detRes = determinant(matrix);

  const tri = triangleAreaFromPoints(p1, p2, p3);

  const resetAll = () => {
    setMatrix([
      [1, 2, 3],
      [0, 1, 4],
      [5, 6, 0],
    ]);
    setSelectedCell([0, 1]);
    setP1([0, 0]);
    setP2([4, 0]);
    setP3([0, 3]);
  };

  // Map coordinates (-5..5) to SVG 220x220
  const toSvg = (x: number, y: number): [number, number] => [110 + x * 18, 110 - y * 18];
  const s1 = toSvg(p1[0], p1[1]);
  const s2 = toSvg(p2[0], p2[1]);
  const s3 = toSvg(p3[0], p3[1]);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080D1D] border border-cyan-500/25 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            {mode === 'matrix' ? <Scissors className="w-5 h-5" /> : <Triangle className="w-5 h-5" />}
          </span>
          <div>
            <h4 className="font-heading font-bold text-white text-sm sm:text-base">
              Interactive Lab 10: Minor, Cofactor &amp; Triangle Area Explorer
            </h4>
            <p className="text-xs text-white/55">
              Delete rows/columns visually for Minors &amp; Cofactors, or test coordinate triangle area &amp; collinearity.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-white/5 p-0.5 border border-white/10 text-xs font-mono">
            <button
              type="button"
              onClick={() => setMode('matrix')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                mode === 'matrix' ? 'bg-cyan-500/25 text-cyan-200 font-bold' : 'text-white/60'
              }`}
            >
              Minors &amp; Cofactors
            </button>
            <button
              type="button"
              onClick={() => setMode('triangle')}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                mode === 'triangle' ? 'bg-amber-500/25 text-amber-200 font-bold' : 'text-white/60'
              }`}
            >
              Triangle Area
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

      {mode === 'matrix' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center gap-3">
            <span className="text-[11px] font-mono text-white/60">
              Click any entry to delete Row {sr + 1} &amp; Column {sc + 1}:
            </span>
            <MatrixGrid
              matrix={matrix}
              label={`A (det = ${detRes.ok ? formatEntry(detRes.value) : 0})`}
              editable
              onChangeCell={(r, c, v) =>
                setMatrix((p) => p.map((row, ri) => (ri === r ? row.map((x, ci) => (ci === c ? v : x)) : row)))
              }
              onSelectCell={(r, c) => setSelectedCell([r, c])}
              deletedRow={sr}
              deletedCol={sc}
              selectedCell={[sr, sc]}
              accentColor="cyan"
            />
          </div>

          <div className="lg:col-span-6 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center gap-4">
            {minorRes.ok && cofRes.ok && (
              <>
                <MatrixGrid
                  matrix={minorRes.submatrix}
                  variant="determinant"
                  label={`Submatrix after deleting Row ${sr + 1}, Col ${sc + 1}`}
                  accentColor="violet"
                />
                <div className="w-full space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10 flex justify-between">
                    <span className="text-white/60">Minor <InlineMath math={`M_{${sr + 1}${sc + 1}}`} />:</span>
                    <strong className="text-violet-300">{formatEntry(minorRes.value)}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10 flex justify-between">
                    <span className="text-white/60">
                      Sign <InlineMath math={`(-1)^{${sr + 1}+${sc + 1}}`} />:
                    </span>
                    <strong className={cofRes.sign === 1 ? 'text-emerald-300' : 'text-rose-300'}>
                      {cofRes.sign === 1 ? '+1' : '−1'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex justify-between">
                    <span className="text-emerald-200">Cofactor <InlineMath math={`C_{${sr + 1}${sc + 1}}`} />:</span>
                    <strong className="text-emerald-300">{formatEntry(cofRes.value)}</strong>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-3 text-xs font-mono">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setP1([0, 0]); setP2([4, 0]); setP3([0, 3]);
                }}
                className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-200 border border-cyan-500/30 cursor-pointer"
              >
                Right Triangle (Area = 6)
              </button>
              <button
                type="button"
                onClick={() => {
                  setP1([1, 1]); setP2([2, 2]); setP3([3, 3]);
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-200 border border-amber-500/30 cursor-pointer"
              >
                Collinear Preset (Area = 0)
              </button>
            </div>

            {[
              { label: 'Point A (x₁, y₁)', pt: p1, set: setP1, color: 'text-cyan-300' },
              { label: 'Point B (x₂, y₂)', pt: p2, set: setP2, color: 'text-amber-300' },
              { label: 'Point C (x₃, y₃)', pt: p3, set: setP3, color: 'text-emerald-300' },
            ].map(({ label, pt, set, color }) => (
              <div key={label} className="p-2.5 rounded-xl bg-[#050711] border border-white/10 flex items-center justify-between gap-3">
                <span className={`${color} font-bold`}>{label}</span>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={-5}
                    max={5}
                    value={pt[0]}
                    onChange={(e) => set([Number(e.target.value) || 0, pt[1]])}
                    className="w-14 px-1.5 py-1 rounded bg-[#090D22] border border-white/15 text-center text-white"
                  />
                  <span>,</span>
                  <input
                    type="number"
                    min={-5}
                    max={5}
                    value={pt[1]}
                    onChange={(e) => set([pt[0], Number(e.target.value) || 0])}
                    className="w-14 px-1.5 py-1 rounded bg-[#090D22] border border-white/15 text-center text-white"
                  />
                </div>
              </div>
            ))}

            <div className="p-3.5 rounded-xl bg-[#050711] border border-white/10 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-white/55">Coordinate Determinant:</span>
                <strong className="text-cyan-300">{formatEntry(tri.det)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-white/55">Signed Area (½ det):</span>
                <strong className="text-amber-300">{formatEntry(tri.signedArea)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-white/55">Geometric Area (|½ det|):</span>
                <strong className="text-emerald-300">{formatEntry(tri.area)} sq. units</strong>
              </div>
              <div className={`pt-1 text-center font-bold ${tri.isCollinear ? 'text-amber-300' : 'text-emerald-300'}`}>
                {tri.isCollinear ? 'Points are Collinear (Area = 0)' : 'Non-Degenerate Triangle'}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 rounded-xl bg-[#050711] border border-white/10 flex flex-col items-center">
            <svg viewBox="0 0 220 220" className="w-full max-w-[230px] h-auto">
              <line x1="10" y1="110" x2="210" y2="110" stroke="rgba(255,255,255,0.2)" />
              <line x1="110" y1="10" x2="110" y2="210" stroke="rgba(255,255,255,0.2)" />
              <polygon
                points={`${s1[0]},${s1[1]} ${s2[0]},${s2[1]} ${s3[0]},${s3[1]}`}
                fill={tri.isCollinear ? 'none' : 'rgba(34,211,238,0.18)'}
                stroke="#22d3ee"
                strokeWidth="2"
              />
              <circle cx={s1[0]} cy={s1[1]} r="4" fill="#22d3ee" />
              <text x={s1[0] + 6} y={s1[1] - 4} fill="#22d3ee" fontSize="10" fontFamily="monospace">A</text>
              <circle cx={s2[0]} cy={s2[1]} r="4" fill="#fbbf24" />
              <text x={s2[0] + 6} y={s2[1] - 4} fill="#fbbf24" fontSize="10" fontFamily="monospace">B</text>
              <circle cx={s3[0]} cy={s3[1]} r="4" fill="#34d399" />
              <text x={s3[0] + 6} y={s3[1] - 4} fill="#34d399" fontSize="10" fontFamily="monospace">C</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
