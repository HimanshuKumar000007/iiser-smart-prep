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

export const PlaneFormsPencilLab: React.FC = () => {
  const [mode, setMode] = useState<FormsMode>('intercept');
  const [aInt, setAInt] = useState(3);
  const [bInt, setBInt] = useState(3);
  const [cInt, setCInt] = useState(3);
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
    const gen: Plane3D = { A: 2, B: -3, C: 6, D };
    if (isValidPlane(gen)) {
      activePlane = gen;
      planesToShow.push({ plane: gen, fillColor: 'rgba(34,211,238,0.2)', strokeColor: 'rgba(34,211,238,0.85)', label: '2x-3y+6z+D=0' });
    }
  } else {
    planesToShow.push(
      { plane: P1, fillColor: 'rgba(56,189,248,0.10)', strokeColor: 'rgba(56,189,248,0.45)', label: 'P1' },
      { plane: P2, fillColor: 'rgba(245,158,11,0.10)', strokeColor: 'rgba(245,158,11,0.45)', label: 'P2' }
    );
    const combined: Plane3D = {
      A: P1.A + lambda * P2.A,
      B: P1.B + lambda * P2.B,
      C: P1.C + lambda * P2.C,
      D: P1.D + lambda * P2.D,
    };
    if (isValidPlane(combined)) {
      activePlane = combined;
      planesToShow.push({ plane: combined, fillColor: 'rgba(232,121,249,0.22)', strokeColor: 'rgba(232,121,249,0.9)', label: 'P1+lambda*P2=0' });
    }
  }

  const ints = activePlane ? planeIntercepts(activePlane) : { xInt: null, yInt: null, zInt: null };
  const nForm = activePlane ? planeNormalForm(activePlane) : null;
  const tetVol = Math.abs(aInt * bInt * cInt) / 6;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 10 Lab · Intercept Form, Normal Form Conversion &amp; Plane Pencil
          </span>
          <h4 className="text-sm font-bold text-white font-heading flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Coordinate Intercept Triangle, Normal Reduction &amp; P1 + lambda P2 = 0
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('intercept');
            setAInt(3);
            setBInt(3);
            setCInt(3);
            setD(-6);
            setLambda(1);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {([
          { id: 'intercept', label: 'Intercept Form (x/a+y/b+z/c=1)' },
          { id: 'general', label: 'General -> Normal Form' },
          { id: 'family', label: 'Pencil P1 + lambda P2 = 0' },
        ] as { id: FormsMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200 font-bold'
                : 'bg-white/[0.04] border-white/10 text-slate-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <Geo3DViewport
            boxRange={4.5}
            planes={planesToShow}
            segments={extraSegs}
            points={extraPts}
            ariaLabel="Intercept plane, general to normal conversion, and pencil of planes"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 font-mono">
            {mode === 'intercept' && (
              <>
                <label className="block text-rose-300">a (X-int) = {aInt}<input type="range" min={1} max={4} step={0.5} value={aInt} onChange={(e) => setAInt(Number(e.target.value))} className="w-full accent-rose-400" /></label>
                <label className="block text-emerald-300">b (Y-int) = {bInt}<input type="range" min={1} max={4} step={0.5} value={bInt} onChange={(e) => setBInt(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
                <label className="block text-sky-300">c (Z-int) = {cInt}<input type="range" min={1} max={4} step={0.5} value={cInt} onChange={(e) => setCInt(Number(e.target.value))} className="w-full accent-sky-400" /></label>
              </>
            )}
            {mode === 'general' && (
              <label className="block text-cyan-300">
                Plane 2x - 3y + 6z + ({D}) = 0: D = {D}
                <input type="range" min={-14} max={14} step={1} value={D} onChange={(e) => setD(Number(e.target.value))} className="w-full accent-cyan-400" />
              </label>
            )}
            {mode === 'family' && (
              <label className="block text-fuchsia-300">
                Pencil Parameter lambda = {fmtNum(lambda, 2)}
                <input type="range" min={-3} max={3} step={0.25} value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-full accent-fuchsia-400" />
              </label>
            )}
          </div>

          {activePlane && nForm && (
            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-400/25 space-y-1.5 font-mono">
              <div className="text-[10px] uppercase font-bold text-cyan-300">Derived Plane Properties</div>
              <div className="text-slate-200 text-[11px]">
                Origin perp distance <InlineMath math={`p = ${fmtNum(nForm.p, 3)}`} /> (&gt;= 0)
              </div>
              <div className="text-slate-300 text-[11px]">
                Intercepts: ({ints.xInt !== null ? fmtNum(ints.xInt, 2) : 'inf'}, {ints.yInt !== null ? fmtNum(ints.yInt, 2) : 'inf'}, {ints.zInt !== null ? fmtNum(ints.zInt, 2) : 'inf'})
              </div>
              {mode === 'intercept' && (
                <div className="text-emerald-300 text-[11px]">
                  Tetrahedron OABC vol = |abc|/6 = {fmtNum(tetVol, 3)}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
