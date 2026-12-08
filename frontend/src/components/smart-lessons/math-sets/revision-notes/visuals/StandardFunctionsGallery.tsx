import React, { useState } from 'react';
import { AlertTriangle, Sliders } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { STANDARD_FUNCTIONS_CATALOG } from './standardFunctionsData';
import { FunctionGraphSvg } from './FunctionGraphSvg';
import { sampleDiscontinuousBranches } from './mathPlotUtils';

type DeepDiveFocus = 'modulus' | 'signum' | 'floor' | 'fractional';

export const StandardFunctionsGallery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('modulus');
  const [deepDive, setDeepDive] = useState<DeepDiveFocus>('modulus');
  const [modMode, setModMode] = useState<'abs_x' | 'shifted' | 'abs_fx' | 'f_absx'>('abs_x');
  const [shiftA, setShiftA] = useState<number>(2);
  const [floorTestX, setFloorTestX] = useState<number>(-1.2);

  const activeFunc =
    STANDARD_FUNCTIONS_CATALOG.find((f) => f.id === selectedId) || STANDARD_FUNCTIONS_CATALOG[0];

  // Dynamic modulus variant preview for the special modulus explorer
  const getModulusPreview = () => {
    switch (modMode) {
      case 'abs_x':
        return {
          title: 'y = |x|',
          desc: 'Distance of x from origin 0. Vertex at (0, 0).',
          branches: [[[-4, 4], [0, 0], [4, 4]] as Array<[number, number]>],
          ref: [],
        };
      case 'shifted':
        return {
          title: `y = |x - ${shiftA}|`,
          desc: `Distance between x and ${shiftA}. Vertex shifts horizontally to (${shiftA}, 0).`,
          branches: sampleDiscontinuousBranches((x) => Math.abs(x - shiftA), -5, 5, -1, 5, 160, 10),
          ref: [[[-4, 4], [0, 0], [4, 4]] as Array<[number, number]>],
        };
      case 'abs_fx':
        return {
          title: 'y = |x² - 2|  (|f(x)|)',
          desc: 'Portion below x-axis reflects upward across x-axis; upper part stays unchanged.',
          branches: sampleDiscontinuousBranches((x) => Math.abs(x * x - 2), -3, 3, -3, 5, 180, 10),
          ref: sampleDiscontinuousBranches((x) => x * x - 2, -3, 3, -3, 5, 160, 10),
        };
      case 'f_absx':
        return {
          title: 'y = (|x| - 1)² - 1  (f(|x|))',
          desc: 'Erases left half (x < 0) and mirrors the right branch (x ≥ 0) symmetrically across y-axis.',
          branches: sampleDiscontinuousBranches((x) => (Math.abs(x) - 1) ** 2 - 1, -3.5, 3.5, -2, 5, 180, 10),
          ref: sampleDiscontinuousBranches((x) => (x - 1) ** 2 - 1, -2, 3.5, -2, 5, 140, 10),
        };
    }
  };

  const modPreview = getModulusPreview();
  const fFloorVal = Math.floor(floorTestX);
  const fFracVal = Number((floorTestX - fFloorVal).toFixed(2));
  const fCeilVal = Math.ceil(floorTestX);

  return (
    <div className="space-y-5">
      {/* Function Selector Grid */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            Interactive Catalog of All 17 Standard Functions
          </span>
          <span className="text-[10.5px] font-mono text-white/50">
            Badge <span className="text-cyan-300">[Supp]</span> marks helpful extensions beyond base NCERT names
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STANDARD_FUNCTIONS_CATALOG.map((fn) => {
            const isSel = fn.id === selectedId;
            return (
              <button
                key={fn.id}
                onClick={() => setSelectedId(fn.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition cursor-pointer flex items-center gap-1 ${
                  isSel
                    ? 'bg-amber-500 text-black font-bold'
                    : 'bg-white/5 text-white/75 hover:text-white border border-white/10'
                }`}
              >
                <span>{fn.name}</span>
                {fn.isSupplementary && (
                  <span
                    className={`text-[9px] px-1 rounded ${
                      isSel ? 'bg-black/20 text-black' : 'bg-cyan-500/20 text-cyan-300'
                    }`}
                  >
                    Supp
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Function Inspection Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start pt-1">
          <div className="lg:col-span-6 space-y-2.5">
            <FunctionGraphSvg
              ariaLabel={`Coordinate graph of ${activeFunc.name}`}
              branches={activeFunc.branches}
              openPoints={activeFunc.openPoints}
              closedPoints={activeFunc.closedPoints}
              asymptoteLines={activeFunc.asymptoteLines}
              xRange={activeFunc.xRange}
              yRange={activeFunc.yRange}
              heightClass="h-60 sm:h-64"
            />
            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 text-center">
              <BlockMath math={activeFunc.expressionLatex} />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-2.5 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
                <span className="text-[10px] font-mono uppercase text-amber-300 block">Domain</span>
                <InlineMath math={activeFunc.domainLatex} />
              </div>
              <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
                <span className="text-[10px] font-mono uppercase text-cyan-300 block">Range</span>
                <InlineMath math={activeFunc.rangeLatex} />
              </div>
              <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
                <span className="text-[10px] font-mono uppercase text-emerald-300 block">Symmetry</span>
                <span className="text-white/90 font-semibold">{activeFunc.symmetry}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/10">
                <span className="text-[10px] font-mono uppercase text-purple-300 block">Intercepts</span>
                <span className="text-white/80">{activeFunc.intercepts}</span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-1.5">
              <div><strong className="text-white/90">Monotonicity:</strong> <span className="text-white/75">{activeFunc.monotonicity}</span></div>
              <div><strong className="text-white/90">Discontinuities:</strong> <span className="text-white/75">{activeFunc.discontinuities}</span></div>
              <div><strong className="text-white/90">Asymptotes:</strong> <span className="text-white/75">{activeFunc.asymptotes}</span></div>
            </div>

            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-1">
              <span className="text-[10px] font-mono uppercase text-cyan-300 font-bold block">Key Properties</span>
              <ul className="list-disc list-inside text-white/75 space-y-0.5">
                {activeFunc.keyProperties.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/25 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono uppercase text-rose-300 font-bold block">Conceptual Trap</span>
                <p className="text-white/85">{activeFunc.trap}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Special Deep-Dive Section for High-Frequency IAT Piecewise Functions */}
      <div className="p-4 rounded-xl bg-[#050814] border border-cyan-500/25 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
              Deep-Dive Spotlight: Piecewise &amp; Jump Functions
            </span>
            <span className="text-[11px] text-white/60">
              High-priority IISER IAT graph patterns: Modulus variants, Signum, Floor ⌊x⌋, and Fractional Part {'{x}'}.
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['modulus', '|x| & |f(x)|'],
                ['signum', 'sgn(x)'],
                ['floor', '⌊x⌋ & Negative Inputs'],
                ['fractional', '{x} = x − ⌊x⌋'],
              ] as [DeepDiveFocus, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setDeepDive(id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer ${
                  deepDive === id ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {deepDive === 'modulus' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    ['abs_x', '|x|'],
                    ['shifted', '|x − a|'],
                    ['abs_fx', '|f(x)|'],
                    ['f_absx', 'f(|x|)'],
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    onClick={() => setModMode(m)}
                    className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${
                      modMode === m ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              {modMode === 'shifted' && (
                <label className="flex items-center justify-between text-xs bg-[#090D22] px-3 py-1.5 rounded-lg border border-white/10">
                  <span className="font-mono text-white/75">Shift a = {shiftA}</span>
                  <input
                    type="range"
                    min={-3}
                    max={3}
                    step={0.5}
                    value={shiftA}
                    onChange={(e) => setShiftA(Number(e.target.value))}
                    className="w-32 accent-amber-400"
                  />
                </label>
              )}
              <FunctionGraphSvg
                ariaLabel={`Modulus comparison graph for ${modPreview.title}`}
                branches={modPreview.branches}
                referenceCurves={
                  modPreview.ref.length > 0
                    ? [{ branches: modPreview.ref, dashed: true, stroke: 'rgba(148,163,184,0.45)' }]
                    : []
                }
                xRange={[-4.5, 4.5]}
                yRange={[-2.5, 5]}
                heightClass="h-52"
              />
            </div>

            <div className="md:col-span-6 space-y-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
                <strong className="text-amber-300 font-mono block mb-1">{modPreview.title}</strong>
                <p className="text-white/75">{modPreview.desc}</p>
              </div>
              <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 space-y-1">
                <span className="text-[10px] font-mono uppercase text-cyan-300 font-bold block">
                  Essential Modulus Inequalities
                </span>
                <div><InlineMath math="|x - a| < r \iff a - r < x < a + r" /></div>
                <div><InlineMath math="|x - a| \ge r \iff x \le a - r \;\text{ or }\; x \ge a + r" /></div>
                <div><InlineMath math="|x + y| \le |x| + |y| \quad (\text{equality when } xy \ge 0)" /></div>
              </div>
            </div>
          </div>
        )}

        {(deepDive === 'floor' || deepDive === 'fractional') && (
          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-white/85">
                  Test real input x = <strong className="text-amber-300">{floorTestX.toFixed(1)}</strong>
                </span>
              </div>
              <input
                type="range"
                min={-3.5}
                max={3.5}
                step={0.1}
                value={floorTestX}
                onChange={(e) => setFloorTestX(Number(e.target.value))}
                className="w-48 accent-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono">
              <div className="p-3 rounded-lg bg-[#090D22] border border-amber-500/30">
                <span className="text-[10px] text-amber-300 uppercase block">Floor ⌊x⌋</span>
                <strong className="text-lg text-white">{fFloorVal}</strong>
                <p className="text-[10.5px] font-sans text-white/60 mt-1">
                  Greatest integer ≤ {floorTestX.toFixed(1)} (e.g. ⌊−1.2⌋ = −2)
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#090D22] border border-cyan-500/30">
                <span className="text-[10px] text-cyan-300 uppercase block">Ceiling ⌈x⌉</span>
                <strong className="text-lg text-white">{fCeilVal}</strong>
                <p className="text-[10.5px] font-sans text-white/60 mt-1">
                  Smallest integer ≥ {floorTestX.toFixed(1)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-[#090D22] border border-emerald-500/30">
                <span className="text-[10px] text-emerald-300 uppercase block">Fractional {'{x}'} = x − ⌊x⌋</span>
                <strong className="text-lg text-white">{fFracVal.toFixed(1)}</strong>
                <p className="text-[10.5px] font-sans text-white/60 mt-1">
                  Always in [0, 1); e.g. {'{−1.2}'} = −1.2 − (−2) = +0.8
                </p>
              </div>
            </div>
          </div>
        )}

        {deepDive === 'signum' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] font-mono uppercase text-rose-300 block mb-1">For x &lt; 0</span>
              <InlineMath math="\operatorname{sgn}(x) = -1" />
              <p className="text-white/65 mt-1">Open circle at (0, −1); constant ray leftward.</p>
            </div>
            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">At x = 0</span>
              <InlineMath math="\operatorname{sgn}(0) = 0" />
              <p className="text-white/65 mt-1">Isolated solid dot right at the origin (0, 0).</p>
            </div>
            <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
              <span className="text-[10px] font-mono uppercase text-emerald-300 block mb-1">For x &gt; 0</span>
              <InlineMath math="\operatorname{sgn}(x) = +1" />
              <p className="text-white/65 mt-1">Open circle at (0, +1); constant ray rightward.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
