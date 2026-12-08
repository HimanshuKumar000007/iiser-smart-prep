import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { Geo3DViewport } from '../../Geo3DViewport';
import {
  Plane3D,
  fmtNum,
  isValidPlane,
  planeFromIntercepts,
  planeIntercepts,
  planeNormalForm,
} from '../../geo3dEngine';
import { InlineMath } from '../../MathView';

type FormsMode = 'intercept' | 'general' | 'family';

export const PlaneForms3DLab: React.FC = () => {
  const [mode, setMode] = useState<FormsMode>('intercept');
  const [aInt, setAInt] = useState(3);
  const [bInt, setBInt] = useState(3);
  const [cInt, setCInt] = useState(3);

  const [A, setA] = useState(2);
  const [B, setB] = useState(1);
  const [C, setC] = useState(2);
  const [D, setD] = useState(-6);

  const [lambda, setLambda] = useState(1.0);
  const P1: Plane3D = { A: 1, B: 1, C: 1, D: -2 };
  const P2: Plane3D = { A: 1, B: -2, C: 1, D: 1 };

  let activePlane: Plane3D | null = null;
  const planesToShow: { plane: Plane3D; fillColor: string; strokeColor: string; label?: string }[] = [];
  const extraPts: { point: { x: number; y: number; z: number }; color: string; label?: string; radius?: number }[] = [];
  const extraSegs: { from: { x: number; y: number; z: number }; to: { x: number; y: number; z: number }; color: string; width?: number }[] = [];

  if (mode === 'intercept') {
    activePlane = planeFromIntercepts(aInt, bInt, cInt);
    if (activePlane) {
      planesToShow.push({ plane: activePlane, fillColor: 'rgba(34,211,238,0.18)', strokeColor: 'rgba(34,211,238,0.8)', label: 'Intercept Plane' });
      const pX = { x: aInt, y: 0, z: 0 };
      const pY = { x: 0, y: bInt, z: 0 };
      const pZ = { x: 0, y: 0, z: cInt };
      extraPts.push(
        { point: pX, color: '#f87171', label: `(${aInt},0,0)`, radius: 5 },
        { point: pY, color: '#4ade80', label: `(0,${bInt},0)`, radius: 5 },
        { point: pZ, color: '#60a5fa', label: `(0,0,${cInt})`, radius: 5 }
      );
      extraSegs.push(
        { from: pX, to: pY, color: '#f59e0b', width: 2 },
        { from: pY, to: pZ, color: '#f59e0b', width: 2 },
        { from: pZ, to: pX, color: '#f59e0b', width: 2 }
      );
    }
  } else if (mode === 'general') {
    const gen: Plane3D = { A, B, C, D };
    if (isValidPlane(gen)) {
      activePlane = gen;
      planesToShow.push({ plane: gen, fillColor: 'rgba(34,211,238,0.2)', strokeColor: 'rgba(34,211,238,0.85)', label: 'Ax+By+Cz+D=0' });
    }
  } else {
    planesToShow.push(
      { plane: P1, fillColor: 'rgba(56,189,248,0.10)', strokeColor: 'rgba(56,189,248,0.45)', label: 'P₁' },
      { plane: P2, fillColor: 'rgba(245,158,11,0.10)', strokeColor: 'rgba(245,158,11,0.45)', label: 'P₂' }
    );
    const combined: Plane3D = {
      A: P1.A + lambda * P2.A,
      B: P1.B + lambda * P2.B,
      C: P1.C + lambda * P2.C,
      D: P1.D + lambda * P2.D,
    };
    if (isValidPlane(combined)) {
      activePlane = combined;
      planesToShow.push({ plane: combined, fillColor: 'rgba(232,121,249,0.22)', strokeColor: 'rgba(232,121,249,0.9)', label: `P₁ + λP₂ = 0` });
    }
  }

  const ints = activePlane ? planeIntercepts(activePlane) : { xInt: null, yInt: null, zInt: null };
  const nForm = activePlane ? planeNormalForm(activePlane) : null;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive 3D Lab 10 · Intercept Form, General Reduction &amp; Plane Pencil
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore axis intercepts, convert Ax+By+Cz+D=0 to Normal Form, or rotate P₁ + λP₂ = 0 around the intersection line.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('intercept'); setAInt(3); setBInt(3); setCInt(3);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'intercept', label: 'Intercept Form (x/a + y/b + z/c = 1)' },
          { id: 'general', label: 'General Ax+By+Cz+D=0' },
          { id: 'family', label: 'Family P₁ + λP₂ = 0' },
        ] as { id: FormsMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={planesToShow}
            segments={extraSegs}
            points={extraPts}
            ariaLabel="3D plane forms: intercept triangle, general reduction, or pencil of planes"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            {mode === 'intercept' && (
              <>
                <label className="block text-rose-300">x-intercept a = {aInt}<input type="range" min={-4} max={4} step={0.5} value={aInt} onChange={(e) => setAInt(Number(e.target.value))} className="w-full accent-rose-400" /></label>
                <label className="block text-emerald-300">y-intercept b = {bInt}<input type="range" min={-4} max={4} step={0.5} value={bInt} onChange={(e) => setBInt(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
                <label className="block text-sky-300">z-intercept c = {cInt}<input type="range" min={-4} max={4} step={0.5} value={cInt} onChange={(e) => setCInt(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              </>
            )}

            {mode === 'general' && (
              <div className="grid grid-cols-2 gap-2">
                <label className="text-slate-300">A={A}<input type="range" min={-4} max={4} step={1} value={A} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                <label className="text-slate-300">B={B}<input type="range" min={-4} max={4} step={1} value={B} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                <label className="text-slate-300">C={C}<input type="range" min={-4} max={4} step={1} value={C} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
                <label className="text-slate-300">D={D}<input type="range" min={-9} max={9} step={1} value={D} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-amber-400" /></label>
              </div>
            )}

            {mode === 'family' && (
              <label className="block text-fuchsia-300">
                Parameter λ = {fmtNum(lambda, 2)} (rotates plane about L = P₁ ∩ P₂)
                <input type="range" min={-4} max={4} step={0.2} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-full accent-fuchsia-400" />
              </label>
            )}
          </div>

          {activePlane ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-1.5">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">Derived Properties</div>
              <div>
                Intercepts: x={ints.xInt === null ? '∥' : fmtNum(ints.xInt, 2)} | y={ints.yInt === null ? '∥' : fmtNum(ints.yInt, 2)} | z={ints.zInt === null ? '∥' : fmtNum(ints.zInt, 2)}
              </div>
              {nForm && (
                <>
                  <div>Distance from origin: <InlineMath math={`p = ${fmtNum(nForm.p, 3)}`} /></div>
                  <div className="text-slate-300">
                    Unit normal: ({fmtNum(nForm.unitNormal.x, 2)}, {fmtNum(nForm.unitNormal.y, 2)}, {fmtNum(nForm.unitNormal.z, 2)})
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-rose-200">
              Invalid zero intercept / zero normal combination.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
