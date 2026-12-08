import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import {
  rateCircleArea,
  rateSphereVolume,
  rateSphereSurfaceArea,
  rateCylinderVolume,
  rateMovingLadder,
} from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type GeomMode = 'circle' | 'sphere' | 'cylinder' | 'ladder';

export const RelatedRatesStudioLab: React.FC = () => {
  const [mode, setMode] = useState<GeomMode>('ladder');
  const [radius, setRadius] = useState<number>(5);
  const [drDt, setDrDt] = useState<number>(2);
  const [height, setHeight] = useState<number>(6);
  const [dhDt, setDhDt] = useState<number>(-0.5);
  const [ladderL, setLadderL] = useState<number>(5);
  const [ladderX, setLadderX] = useState<number>(3);
  const [dxDt, setDxDt] = useState<number>(2);
  const [playing, setPlaying] = useState<boolean>(false);
  const [showDerivRel, setShowDerivRel] = useState<boolean>(true);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playing) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      if (boxRef.current) {
        const rect = boxRef.current.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      }
      if (mode === 'ladder') {
        setLadderX((prev) => {
          const next = prev + 0.05 * Math.sign(dxDt || 1);
          if (next >= ladderL - 0.25 || next <= 0.35) {
            setPlaying(false);
            return Math.min(ladderL - 0.25, Math.max(0.35, next));
          }
          return Number(next.toFixed(2));
        });
      } else {
        setRadius((prev) => {
          const next = prev + 0.08 * Math.sign(drDt || 1);
          if (next >= 8 || next <= 1) {
            setPlaying(false);
            return Math.min(8, Math.max(1, next));
          }
          return Number(next.toFixed(2));
        });
      }
    }, 90);
    return () => window.clearInterval(id);
  }, [playing, mode, ladderL, dxDt, drDt]);

  const computed = useMemo(() => {
    if (mode === 'circle') {
      const res = rateCircleArea(radius, drDt);
      return {
        res,
        extraLabel: `Circumference C = 2πr = ${fmtNum(2 * Math.PI * radius, 2)} cm`,
        eqText: 'A = πr² ⇒ dA/dt = 2πr (dr/dt)',
      };
    }
    if (mode === 'sphere') {
      const resV = rateSphereVolume(radius, drDt);
      const resS = rateSphereSurfaceArea(radius, drDt);
      return {
        res: resV,
        extraLabel: `Surface area S = ${fmtNum(resS.primaryQuantity, 2)} cm², dS/dt = ${fmtNum(resS.rateValue, 2)} cm²/s`,
        eqText: 'V = (4/3)πr³ ⇒ dV/dt = 4πr² (dr/dt); S = 4πr² ⇒ dS/dt = 8πr (dr/dt)',
      };
    }
    if (mode === 'cylinder') {
      const res = rateCylinderVolume(radius, height, drDt, dhDt);
      return {
        res,
        extraLabel: `Volume V = ${fmtNum(res.primaryQuantity, 2)} cm³`,
        eqText: 'V = πr²h ⇒ dV/dt = 2πrh(dr/dt) + πr²(dh/dt)',
      };
    }
    const safeX = Math.min(ladderL - 0.1, Math.max(0.1, ladderX));
    const res = rateMovingLadder(ladderL, safeX, dxDt);
    return {
      res,
      extraLabel: `Top height y = √(L² − x²) = ${fmtNum(res.y, 3)} m`,
      eqText: 'x² + y² = L² ⇒ 2x(dx/dt) + 2y(dy/dt) = 0 ⇒ dy/dt = -(x/y)(dx/dt)',
    };
  }, [mode, radius, drDt, height, dhDt, ladderL, ladderX, dxDt]);

  const handleReset = () => {
    setPlaying(false);
    setRadius(mode === 'sphere' ? 3 : 5);
    setDrDt(2);
    setHeight(6);
    setDhDt(-0.5);
    setLadderL(5);
    setLadderX(3);
    setDxDt(2);
  };

  return (
    <div ref={boxRef} className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 13
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Related Rates and Changing Geometry Studio
          </h4>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs font-semibold text-emerald-200 cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Animate'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['circle', 'Mode A · Expanding Circle'],
            ['sphere', 'Mode B · Expanding Sphere'],
            ['cylinder', 'Mode C · Changing Cylinder'],
            ['ladder', 'Mode D · Moving Ladder'],
          ] as [GeomMode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode(m);
              if (m === 'circle') setRadius(5);
              if (m === 'sphere') setRadius(3);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              mode === m ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 rounded-2xl bg-[#050814] border border-white/10 p-4 flex items-center justify-center">
          {mode === 'circle' || mode === 'sphere' ? (
            <svg viewBox="0 0 260 220" className="w-full max-w-xs h-auto">
              <defs>
                <radialGradient id="sphereGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.12" />
                </radialGradient>
              </defs>
              <circle
                cx={130}
                cy={110}
                r={Math.min(88, Math.max(18, radius * 10.5))}
                fill={mode === 'sphere' ? 'url(#sphereGrad)' : 'rgba(56,189,248,0.16)'}
                stroke="#38BDF8"
                strokeWidth={2.4}
              />
              <line x1={130} y1={110} x2={130 + Math.min(88, Math.max(18, radius * 10.5))} y2={110} stroke="#FBBF24" strokeWidth={2.2} />
              <circle cx={130} cy={110} r={3.5} fill="#FBBF24" />
              <text x={134} y={102} fill="#FBBF24" fontSize={11} fontFamily="monospace" fontWeight="bold">
                r = {fmtNum(radius, 2)} cm
              </text>
            </svg>
          ) : mode === 'cylinder' ? (
            <svg viewBox="0 0 260 220" className="w-full max-w-xs h-auto">
              {(() => {
                const rx = Math.min(80, Math.max(16, radius * 11));
                const hPx = Math.min(130, Math.max(24, height * 14));
                const topY = 185 - hPx;
                return (
                  <g>
                    <ellipse cx={130} cy={185} rx={rx} ry={14} fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth={2} />
                    <rect x={130 - rx} y={topY} width={rx * 2} height={hPx} fill="rgba(56,189,248,0.14)" />
                    <line x1={130 - rx} y1={topY} x2={130 - rx} y2={185} stroke="#38BDF8" strokeWidth={2} />
                    <line x1={130 + rx} y1={topY} x2={130 + rx} y2={185} stroke="#38BDF8" strokeWidth={2} />
                    <ellipse cx={130} cy={topY} rx={rx} ry={14} fill="rgba(56,189,248,0.25)" stroke="#38BDF8" strokeWidth={2} />
                    <line x1={130} y1={topY} x2={130 + rx} y2={topY} stroke="#FBBF24" strokeWidth={2} />
                    <text x={130} y={topY - 18} textAnchor="middle" fill="#FBBF24" fontSize={10.5} fontFamily="monospace">
                      r={fmtNum(radius, 1)} cm, h={fmtNum(height, 1)} cm
                    </text>
                  </g>
                );
              })()}
            </svg>
          ) : (
            <svg viewBox="0 0 260 220" className="w-full max-w-xs h-auto">
              {(() => {
                const scale = 155 / Math.max(3, ladderL);
                const xPx = 45 + Math.min(ladderL - 0.1, Math.max(0.1, ladderX)) * scale;
                const yVal = Math.sqrt(Math.max(0.01, ladderL * ladderL - Math.min(ladderL - 0.1, ladderX) ** 2));
                const yPx = 190 - yVal * scale;
                return (
                  <g>
                    <line x1={45} y1={20} x2={45} y2={190} stroke="#94A3B8" strokeWidth={3} />
                    <line x1={45} y1={190} x2={230} y2={190} stroke="#94A3B8" strokeWidth={3} />
                    <line x1={45} y1={yPx} x2={xPx} y2={190} stroke="#FBBF24" strokeWidth={4} />
                    <circle cx={45} cy={yPx} r={4.5} fill="#34D399" />
                    <circle cx={xPx} cy={190} r={4.5} fill="#38BDF8" />
                    <text x={53} y={yPx + 4} fill="#34D399" fontSize={10.5} fontFamily="monospace">y={fmtNum(yVal, 2)} m</text>
                    <text x={xPx - 12} y={208} fill="#38BDF8" fontSize={10.5} fontFamily="monospace">x={fmtNum(ladderX, 2)} m</text>
                    <text x={(45 + xPx) / 2 + 8} y={(190 + yPx) / 2 - 6} fill="#FBBF24" fontSize={10.5} fontFamily="monospace">L={fmtNum(ladderL, 1)} m</text>
                  </g>
                );
              })()}
            </svg>
          )}
        </div>

        <div className="lg:col-span-6 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            {mode !== 'ladder' ? (
              <>
                <div>
                  <div className="flex justify-between"><span>Radius r (cm, &gt; 0)</span><span className="font-mono text-amber-300">{fmtNum(radius, 2)}</span></div>
                  <input type="range" min={1} max={8} step={0.2} value={radius} onChange={(e) => setRadius(parseFloat(e.target.value))} className="w-full accent-amber-400" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Radial rate dr/dt (cm/s)</span><span className="font-mono text-cyan-300">{fmtNum(drDt, 2)}</span></div>
                  <input type="range" min={-3} max={4} step={0.25} value={drDt} onChange={(e) => setDrDt(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-slate-400 block mb-1">Ladder Length L (m)</label>
                    <input type="number" min={2} max={12} step={0.5} value={ladderL} onChange={(e) => { const v = Math.max(2, Number(e.target.value) || 5); setLadderL(v); if (ladderX >= v) setLadderX(v * 0.6); }} className="w-full px-2.5 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">Base speed dx/dt (m/s)</label>
                    <input type="number" step={0.5} value={dxDt} onChange={(e) => setDxDt(Number(e.target.value) || 0)} className="w-full px-2.5 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between"><span>Base position x (0 &lt; x &lt; L)</span><span className="font-mono text-cyan-300">{fmtNum(ladderX, 2)} m</span></div>
                  <input type="range" min={0.25} max={Math.max(0.5, ladderL - 0.25)} step={0.05} value={Math.min(ladderL - 0.25, ladderX)} onChange={(e) => setLadderX(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
                </div>
              </>
            )}

            {mode === 'cylinder' && (
              <>
                <div>
                  <div className="flex justify-between"><span>Height h (cm, &gt; 0)</span><span className="font-mono text-emerald-300">{fmtNum(height, 2)}</span></div>
                  <input type="range" min={1} max={10} step={0.5} value={height} onChange={(e) => setHeight(parseFloat(e.target.value))} className="w-full accent-emerald-400" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Height rate dh/dt (cm/s)</span><span className="font-mono text-emerald-300">{fmtNum(dhDt, 2)}</span></div>
                  <input type="range" min={-3} max={3} step={0.25} value={dhDt} onChange={(e) => setDhDt(parseFloat(e.target.value))} className="w-full accent-emerald-400" />
                </div>
              </>
            )}

            <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" checked={showDerivRel} onChange={(e) => setShowDerivRel(e.target.checked)} className="accent-cyan-400" />
              Show differential equation
            </label>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5 text-emerald-100">
            <div className="font-bold uppercase tracking-wider text-emerald-300">Instantaneous Rate Output</div>
            <div className="text-slate-200">{computed.extraLabel}</div>
            {showDerivRel && <div className="font-mono text-[11px] text-cyan-200">{computed.eqText}</div>}
            <div className="font-mono font-bold text-white text-sm pt-1">
              {computed.res.valid ? computed.res.formulaDesc : computed.res.error}
            </div>
            {computed.res.valid && (
              <div className="text-[11px] text-slate-300">
                Direction: {computed.res.rateValue > 0 ? 'Increasing (+)' : computed.res.rateValue < 0 ? 'Decreasing (−)' : 'Stationary instantaneously (0)'}.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
