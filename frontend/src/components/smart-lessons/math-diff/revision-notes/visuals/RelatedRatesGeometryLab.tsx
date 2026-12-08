import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { rateMovingLadder, rateSphereVolume, rateSphereSurfaceArea, rateConeVolume } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type ScenarioId = 'ladder' | 'sphere' | 'cone';

export const RelatedRatesGeometryLab: React.FC = () => {
  const [scene, setScene] = useState<ScenarioId>('ladder');
  // Ladder state (L = 5m)
  const [ladderX, setLadderX] = useState<number>(3.0);
  const [dxDt, setDxDt] = useState<number>(0.8);
  // Sphere state
  const [radius, setRadius] = useState<number>(3.0);
  const [drDt, setDrDt] = useState<number>(0.5);
  // Cone state (R/H = 0.5, H = 6)
  const [coneH, setConeH] = useState<number>(3.0);
  const [inflowV, setInflowV] = useState<number>(12.0);

  const L = 5.0;
  const ladderRes = useMemo(() => rateMovingLadder(L, ladderX, dxDt), [ladderX, dxDt]);
  const sphereVolRes = useMemo(() => rateSphereVolume(radius, drDt), [radius, drDt]);
  const sphereAreaRes = useMemo(() => rateSphereSurfaceArea(radius, drDt), [radius, drDt]);

  const coneCalc = useMemo(() => {
    const r = 0.5 * coneH;
    // V = (pi/3) r^2 h = (pi/12) h^3 => dV/dt = (pi/4) h^2 dh/dt = pi r^2 dh/dt
    const dhDt = inflowV / (Math.PI * r * r);
    const drDtCone = 0.5 * dhDt;
    const verify = rateConeVolume(r, coneH, drDtCone, dhDt);
    return { r, dhDt, drDtCone, verify };
  }, [coneH, inflowV]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 09 Lab · Coupled Geometric Rates Engine
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Sliding Ladder, Expanding Sphere &amp; Conical Tank Related Rates
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {(
            [
              ['ladder', 'Sliding Ladder'],
              ['sphere', 'Expanding Sphere'],
              ['cone', 'Filling Cone'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setScene(id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                scene === id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {scene === 'ladder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 bg-[#090D22] p-3 rounded-xl border border-white/10">
            <svg viewBox="0 0 360 240" className="w-full h-auto select-none font-mono">
              {/* Wall & Floor */}
              <line x1="65" y1="22" x2="65" y2="200" stroke="#64748b" strokeWidth={3} />
              <line x1="65" y1="200" x2="335" y2="200" stroke="#64748b" strokeWidth={3} />
              <polyline points="65,188 77,188 77,200" fill="none" stroke="#94a3b8" strokeWidth={1.3} />

              {(() => {
                const scale = 34; // px per meter
                const pxBase = 65 + ladderX * scale;
                const pyTop = 200 - ladderRes.y * scale;
                return (
                  <>
                    {/* Ladder */}
                    <line x1="65" y1={pyTop} x2={pxBase} y2="200" stroke="#f59e0b" strokeWidth={4.5} strokeLinecap="round" />
                    <circle cx="65" cy={pyTop} r={4.5} fill="#fb7185" />
                    <circle cx={pxBase} cy="200" r={4.5} fill="#34d399" />

                    {/* Velocity arrow at top (dy/dt down) */}
                    <line x1="50" y1={pyTop} x2="50" y2={Math.min(192, pyTop + Math.min(36, Math.abs(ladderRes.rateValue) * 18))} stroke="#fb7185" strokeWidth={2.5} />
                    <text x="12" y={pyTop + 4} fill="#fb7185" fontSize="9.5" fontWeight="bold">
                      dy/dt
                    </text>

                    {/* Velocity arrow at base (dx/dt right) */}
                    <line x1={pxBase} y1="215" x2={Math.min(345, pxBase + dxDt * 22)} y2="215" stroke="#34d399" strokeWidth={2.5} />
                    <text x={pxBase + 4} y="230" fill="#34d399" fontSize="9.5" fontWeight="bold">
                      dx/dt = +{fmtNum(dxDt, 1)}
                    </text>

                    {/* Length & sides labels */}
                    <text x={(65 + pxBase) / 2 + 8} y={(pyTop + 200) / 2 - 6} fill="#fbbf24" fontSize="10.5" fontWeight="bold">
                      L = 5 m
                    </text>
                    <text x={(65 + pxBase) / 2} y="193" textAnchor="middle" fill="#38bdf8" fontSize="10">
                      x = {fmtNum(ladderX, 2)} m
                    </text>
                    <text x="72" y={(pyTop + 200) / 2} fill="#cbd5e1" fontSize="10">
                      y = {fmtNum(ladderRes.y, 2)} m
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
              <BlockMath
                math={String.raw`x^2 + y^2 = L^2 \implies \frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}`}
                className="!my-1 !py-2"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-bold">Base Distance x (0 &lt; x &lt; 5):</span>
                  <span className="text-white font-bold">{fmtNum(ladderX, 2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.6"
                  max="4.75"
                  step="0.05"
                  value={ladderX}
                  onChange={(e) => setLadderX(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-emerald-300 font-bold">Base Speed dx/dt:</span>
                  <span className="text-white font-bold">{fmtNum(dxDt, 2)} m/s</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.0"
                  step="0.1"
                  value={dxDt}
                  onChange={(e) => setDxDt(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-rose-500/25 space-y-1 text-[11px]">
              <div className="flex justify-between text-rose-300 font-bold">
                <span>Top Sliding Velocity dy/dt:</span>
                <span>{fmtNum(ladderRes.rateValue, 4)} m/s</span>
              </div>
              <div className="text-slate-300 font-sans">
                {ladderRes.formulaDesc} — notice how |dy/dt| accelerates toward ∞ as x → 5 m!
              </div>
            </div>
          </div>
        </div>
      )}

      {scene === 'sphere' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 bg-[#090D22] p-3 rounded-xl border border-white/10 flex justify-center">
            <svg viewBox="0 0 320 220" className="w-full max-w-[320px] h-auto select-none font-mono">
              {(() => {
                const cx = 160;
                const cy = 110;
                const pxR = radius * 14;
                const shellR = pxR + Math.max(4, drDt * 9);
                return (
                  <>
                    <circle cx={cx} cy={cy} r={shellR} fill="#10b981" fillOpacity={0.18} stroke="#34d399" strokeDasharray="4 2" strokeWidth={1.5} />
                    <circle cx={cx} cy={cy} r={pxR} fill="#0ea5e9" fillOpacity={0.25} stroke="#38bdf8" strokeWidth={2.2} />
                    <line x1={cx} y1={cy} x2={cx + pxR} y2={cy} stroke="#fbbf24" strokeWidth={2} />
                    <line x1={cx + pxR} y1={cy} x2={cx + shellR + 10} y2={cy} stroke="#34d399" strokeWidth={2} />
                    <circle cx={cx} cy={cy} r={3} fill="#ffffff" />
                    <text x={cx + pxR / 2} y={cy - 8} textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">
                      r = {fmtNum(radius, 1)}
                    </text>
                    <text x={160} y="20" textAnchor="middle" fill="#34d399" fontSize="10">
                      Shell Growth Rate: dV/dt = S · (dr/dt)
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
              <BlockMath
                math={String.raw`\frac{dV}{dt} = 4\pi r^2 \frac{dr}{dt} = S\frac{dr}{dt}, \quad \frac{dS}{dt} = 8\pi r \frac{dr}{dt}`}
                className="!my-1 !py-2"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-bold">Radius r:</span>
                  <span className="text-white font-bold">{fmtNum(radius, 1)} cm</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5.5"
                  step="0.2"
                  value={radius}
                  onChange={(e) => setRadius(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-emerald-300 font-bold">Radial Rate dr/dt:</span>
                  <span className="text-white font-bold">{fmtNum(drDt, 2)} cm/s</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="2.5"
                  step="0.1"
                  value={drDt}
                  onChange={(e) => setDrDt(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
              <div className="flex justify-between text-cyan-300">
                <span>Volume Rate dV/dt:</span>
                <span className="font-bold">{fmtNum(sphereVolRes.rateValue, 2)} cm³/s</span>
              </div>
              <div className="flex justify-between text-amber-300">
                <span>Surface Area Rate dS/dt:</span>
                <span className="font-bold">{fmtNum(sphereAreaRes.rateValue, 2)} cm²/s</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {scene === 'cone' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 bg-[#090D22] p-3 rounded-xl border border-white/10 flex justify-center">
            <svg viewBox="0 0 320 220" className="w-full max-w-[320px] h-auto select-none font-mono">
              {(() => {
                const apexX = 160;
                const apexY = 195;
                const topY = 30; // H = 6 -> 165px => 27.5px/cm
                const scaleH = 27.5;
                const halfTopW = 3 * scaleH;
                const waterY = apexY - coneH * scaleH;
                const waterHalfW = coneCalc.r * scaleH;
                return (
                  <>
                    {/* Outer Cone (apex down) */}
                    <polygon
                      points={`${apexX - halfTopW},${topY} ${apexX + halfTopW},${topY} ${apexX},${apexY}`}
                      fill="none"
                      stroke="#64748b"
                      strokeWidth={2}
                    />
                    {/* Water Cone */}
                    <polygon
                      points={`${apexX - waterHalfW},${waterY} ${apexX + waterHalfW},${waterY} ${apexX},${apexY}`}
                      fill="#0ea5e9"
                      fillOpacity={0.35}
                      stroke="#38bdf8"
                      strokeWidth={1.8}
                    />
                    {/* Center height axis */}
                    <line x1={apexX} y1={topY} x2={apexX} y2={apexY} stroke="#475569" strokeDasharray="3 3" strokeWidth={1} />
                    {/* Radius r */}
                    <line x1={apexX} y1={waterY} x2={apexX + waterHalfW} y2={waterY} stroke="#fbbf24" strokeWidth={2} />
                    <text x={apexX + waterHalfW / 2} y={waterY - 6} textAnchor="middle" fill="#fbbf24" fontSize="9.5">
                      r = {fmtNum(coneCalc.r, 2)}
                    </text>
                    <text x={apexX - 8} y={(waterY + apexY) / 2} textAnchor="end" fill="#bae6fd" fontSize="9.5">
                      h = {fmtNum(coneH, 1)}
                    </text>
                    <text x={160} y="16" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                      Similar Triangles: r/h = R/H = 1/2
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
              <BlockMath
                math={String.raw`r = \frac{h}{2} \implies V = \frac{\pi}{12}h^3 \implies \frac{dh}{dt} = \frac{4}{\pi h^2}\frac{dV}{dt}`}
                className="!my-1 !py-2"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-bold">Water Height h (0 &lt; h ≤ 6):</span>
                  <span className="text-white font-bold">{fmtNum(coneH, 1)} cm</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="5.6"
                  step="0.2"
                  value={coneH}
                  onChange={(e) => setConeH(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-emerald-300 font-bold">Inflow Rate dV/dt:</span>
                  <span className="text-white font-bold">{fmtNum(inflowV, 1)} cm³/s</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="40"
                  step="2"
                  value={inflowV}
                  onChange={(e) => setInflowV(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
              <div className="flex justify-between text-amber-300 font-bold">
                <span>Surface Rise Rate dh/dt:</span>
                <span>{fmtNum(coneCalc.dhDt, 4)} cm/s</span>
              </div>
              <div className="text-slate-300 font-sans">
                {coneCalc.verify.formulaDesc} (dh/dt slows down as 1/h² when cone widens).
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
