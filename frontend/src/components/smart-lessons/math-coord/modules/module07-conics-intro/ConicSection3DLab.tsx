import React, { useEffect, useRef, useState } from 'react';
import { Box, RotateCcw } from 'lucide-react';
import { classifyConic3D, fmtNum } from '../../coordEngine';
import { InlineMath } from '../../MathView';

type PresetId =
  | 'circle'
  | 'ellipse'
  | 'parabola'
  | 'hyperbola'
  | 'point'
  | 'line'
  | 'pair';

export const ConicSection3DLab: React.FC = () => {
  const alphaDeg = 32; // Cone semi-vertical angle (fixed clearly visible 32°)
  const [betaDeg, setBetaDeg] = useState(55);
  const [zOffset, setZOffset] = useState(1.2);
  const [yawDeg, setYawDeg] = useState(32);
  const [pitchDeg, setPitchDeg] = useState(20);
  const [activePreset, setActivePreset] = useState<PresetId | 'custom'>('ellipse');

  const canvas3dRef = useRef<HTMLCanvasElement>(null);
  const canvas2dRef = useRef<HTMLCanvasElement>(null);

  const info = classifyConic3D(alphaDeg, betaDeg, zOffset);

  const applyPreset = (id: PresetId) => {
    setActivePreset(id);
    if (id === 'circle') {
      setBetaDeg(90);
      setZOffset(1.4);
    } else if (id === 'ellipse') {
      setBetaDeg(58);
      setZOffset(1.2);
    } else if (id === 'parabola') {
      setBetaDeg(alphaDeg);
      setZOffset(1.1);
    } else if (id === 'hyperbola') {
      setBetaDeg(12);
      setZOffset(1.0);
    } else if (id === 'point') {
      setBetaDeg(62);
      setZOffset(0);
    } else if (id === 'line') {
      setBetaDeg(alphaDeg);
      setZOffset(0);
    } else if (id === 'pair') {
      setBetaDeg(12);
      setZOffset(0);
    }
  };

  useEffect(() => {
    const c3 = canvas3dRef.current;
    const c2 = canvas2dRef.current;
    if (!c3 || !c2) return;

    const ctx = c3.getContext('2d');
    const ctx2 = c2.getContext('2d');
    if (!ctx || !ctx2) return;

    const W = c3.width;
    const H = c3.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#060A15';
    ctx.fillRect(0, 0, W, H);

    const alpha = (alphaDeg * Math.PI) / 180;
    const beta = (betaDeg * Math.PI) / 180;
    const yaw = (yawDeg * Math.PI) / 180;
    const pitch = (pitchDeg * Math.PI) / 180;
    const tanA = Math.tan(alpha);

    const project = (x: number, y: number, z: number) => {
      // Rotate around vertical z-axis by yaw, then tilt by pitch
      const x1 = x * Math.cos(yaw) - y * Math.sin(yaw);
      const y1 = x * Math.sin(yaw) + y * Math.cos(yaw);
      const z1 = z;

      const y2 = y1 * Math.cos(pitch) - z1 * Math.sin(pitch);
      const z2 = y1 * Math.sin(pitch) + z1 * Math.cos(pitch);
      const camDist = 11.5;
      const scale = 320 / (camDist - y2);
      return {
        sx: W / 2 + x1 * scale,
        sy: H / 2 - z2 * scale,
        depth: y2,
      };
    };

    const maxH = 2.6;

    // 1. Draw subtle cone grid lines (vertical generators & horizontal rings)
    ctx.lineWidth = 1;
    for (let k = 0; k < 16; k++) {
      const th = (k / 16) * 2 * Math.PI;
      const rTop = maxH * tanA;
      const pTop = project(rTop * Math.cos(th), rTop * Math.sin(th), maxH);
      const pBot = project(-rTop * Math.cos(th), -rTop * Math.sin(th), -maxH);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.beginPath();
      ctx.moveTo(pBot.sx, pBot.sy);
      ctx.lineTo(pTop.sx, pTop.sy);
      ctx.stroke();
    }

    for (const zRing of [-2.4, -1.5, -0.75, 0.75, 1.5, 2.4]) {
      const r = Math.abs(zRing) * tanA;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const th = (i / 48) * 2 * Math.PI;
        const p = project(r * Math.cos(th), r * Math.sin(th), zRing);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
    }

    // Cone central z-axis
    const azTop = project(0, 0, maxH + 0.4);
    const azBot = project(0, 0, -(maxH + 0.4));
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(azBot.sx, azBot.sy);
    ctx.lineTo(azTop.sx, azTop.sy);
    ctx.stroke();
    ctx.setLineDash([]);

    // 2. Cutting plane: n . r = d0 where n = (cos(beta), 0, sin(beta))
    // Wait: to keep plane height intuitive, set plane passes through (0, 0, zOffset) when beta != 0,
    // or x = zOffset when beta = 0: d0 = zOffset * max(sin(beta), 1) -> let's use d0 = zOffset!
    // Check: when zOffset = 0 -> passes through apex (0,0,0)!
    // When beta = 90 deg -> z = d0 = zOffset! Clean & exact!
    const d0 = zOffset;
    const uVec = { x: Math.sin(beta), y: 0, z: -Math.cos(beta) };
    const vVec = { x: 0, y: 1, z: 0 };
    const nVec = { x: Math.cos(beta), y: 0, z: Math.sin(beta) };
    const originP = { x: d0 * nVec.x, y: 0, z: d0 * nVec.z };

    const planePt = (u: number, v: number) => ({
      x: originP.x + u * uVec.x + v * vVec.x,
      y: originP.y + u * uVec.y + v * vVec.y,
      z: originP.z + u * uVec.z + v * vVec.z,
    });

    const ext = 2.9;
    const corners = [
      planePt(-ext, -ext),
      planePt(ext, -ext),
      planePt(ext, ext),
      planePt(-ext, ext),
    ].map((c) => project(c.x, c.y, c.z));

    ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    corners.forEach((c, idx) => (idx === 0 ? ctx.moveTo(c.sx, c.sy) : ctx.lineTo(c.sx, c.sy)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3. Exact 3D intersection + 2D plane intersection coordinates
    const W2 = c2.width;
    const H2 = c2.height;
    ctx2.clearRect(0, 0, W2, H2);
    ctx2.fillStyle = '#070C1A';
    ctx2.fillRect(0, 0, W2, H2);

    // 2D axes
    const scale2 = 34;
    ctx2.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx2.lineWidth = 1;
    ctx2.beginPath();
    ctx2.moveTo(0, H2 / 2);
    ctx2.lineTo(W2, H2 / 2);
    ctx2.moveTo(W2 / 2, 0);
    ctx2.lineTo(W2 / 2, H2);
    ctx2.stroke();

    const to2d = (u: number, v: number) => ({
      x: W2 / 2 + u * scale2,
      y: H2 / 2 - v * scale2,
    });

    const drawPolyline3DAnd2D = (pts3d: { x: number; y: number; z: number }[], color: string) => {
      if (pts3d.length < 2) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      pts3d.forEach((p, idx) => {
        const sp = project(p.x, p.y, p.z);
        if (idx === 0) ctx.moveTo(sp.sx, sp.sy);
        else ctx.lineTo(sp.sx, sp.sy);
      });
      ctx.stroke();

      ctx2.strokeStyle = color;
      ctx2.lineWidth = 2.5;
      ctx2.beginPath();
      pts3d.forEach((p, idx) => {
        const u = (p.x - originP.x) * uVec.x + (p.z - originP.z) * uVec.z;
        const v = p.y;
        const sp2 = to2d(u, v);
        if (idx === 0) ctx2.moveTo(sp2.x, sp2.y);
        else ctx2.lineTo(sp2.x, sp2.y);
      });
      ctx2.stroke();
    };

    if (info.passesThroughApex) {
      if (info.type === 'degenerate_point') {
        const p3 = project(0, 0, 0);
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(p3.sx, p3.sy, 6, 0, 2 * Math.PI);
        ctx.fill();

        const p2 = to2d(0, 0);
        ctx2.fillStyle = '#f43f5e';
        ctx2.beginPath();
        ctx2.arc(p2.x, p2.y, 5, 0, 2 * Math.PI);
        ctx2.fill();
      } else if (info.type === 'degenerate_line') {
        // Generator at theta = pi (cos = -1, sin = 0)
        const linePts = [-maxH, maxH].map((z) => ({ x: -z * tanA, y: 0, z }));
        drawPolyline3DAnd2D(linePts, '#f43f5e');
      } else {
        // Two intersecting lines: tanA * cos(th) * cos(beta) + sin(beta) = 0 -> cos(th) = -tan(beta)/tan(alpha)
        const ratio = Math.max(-1, Math.min(1, -Math.tan(beta) / tanA));
        const th0 = Math.acos(ratio);
        for (const th of [th0, -th0]) {
          const linePts = [-maxH, maxH].map((z) => ({
            x: z * tanA * Math.cos(th),
            y: z * tanA * Math.sin(th),
            z,
          }));
          drawPolyline3DAnd2D(linePts, '#f43f5e');
        }
      }
    } else {
      // Sample theta around circle, split into upper (z > 0) and lower (z < 0) segments without crossing pole
      const samples = 240;
      let currentSeg: { x: number; y: number; z: number }[] = [];
      let prevSign = 0;

      for (let i = 0; i <= samples; i++) {
        const th = (i / samples) * 2 * Math.PI;
        const denom = tanA * Math.cos(th) * Math.cos(beta) + Math.sin(beta);
        if (Math.abs(denom) < 0.04) {
          drawPolyline3DAnd2D(currentSeg, '#22d3ee');
          currentSeg = [];
          prevSign = 0;
          continue;
        }
        const z = d0 / denom;
        if (Math.abs(z) > maxH + 0.05) {
          drawPolyline3DAnd2D(currentSeg, '#22d3ee');
          currentSeg = [];
          prevSign = 0;
          continue;
        }
        const sign = z >= 0 ? 1 : -1;
        if (prevSign !== 0 && sign !== prevSign) {
          drawPolyline3DAnd2D(currentSeg, '#22d3ee');
          currentSeg = [];
        }
        prevSign = sign;
        currentSeg.push({
          x: z * tanA * Math.cos(th),
          y: z * tanA * Math.sin(th),
          z,
        });
      }
      drawPolyline3DAnd2D(currentSeg, '#22d3ee');
    }
  }, [alphaDeg, betaDeg, zOffset, yawDeg, pitchDeg, info.passesThroughApex, info.type]);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Box className="w-4 h-4" />
            Interactive Lab 07 · 3D Double-Cone &amp; Cutting Plane Visualizer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Slice a double right-circular cone (α = {alphaDeg}°) by varying plane angle β and apex offset d₀.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            applyPreset('ellipse');
            setYawDeg(32);
            setPitchDeg(20);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Camera &amp; Cut
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {([
          { id: 'circle', label: 'Circle (β=90°)' },
          { id: 'ellipse', label: 'Ellipse (α<β<90°)' },
          { id: 'parabola', label: 'Parabola (β=α)' },
          { id: 'hyperbola', label: 'Hyperbola (β<α)' },
          { id: 'point', label: 'Degenerate Point' },
          { id: 'line', label: 'Degenerate Line' },
          { id: 'pair', label: 'Intersecting Lines' },
        ] as { id: PresetId; label: string }[]).map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              activePreset === p.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-2">
          <canvas
            ref={canvas3dRef}
            width={480}
            height={360}
            className="w-full rounded-xl border border-white/10 bg-[#060A15]"
          />
          <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
            <span>3D Double Cone + Cutting Plane (Orange)</span>
            <span>Cone half-angle α = {alphaDeg}°</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-[#070C1A] p-3 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
              2D In-Plane Intersection Cross-Section
            </div>
            <canvas
              ref={canvas2dRef}
              width={280}
              height={175}
              className="w-full rounded-lg border border-white/10"
            />
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              <div className="flex justify-between mb-1">
                <span>Plane-to-Axis Angle β</span>
                <span className="font-mono text-amber-300">{fmtNum(betaDeg, 1)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={0.5}
                value={betaDeg}
                onChange={(e) => {
                  setActivePreset('custom');
                  setBetaDeg(Number(e.target.value));
                }}
                className="w-full accent-amber-400"
              />
            </label>

            <label className="block text-slate-300">
              <div className="flex justify-between mb-1">
                <span>Apex Offset d₀ (0 = through apex)</span>
                <span className="font-mono text-cyan-300">{fmtNum(zOffset, 2)}</span>
              </div>
              <input
                type="range"
                min={-1.8}
                max={1.8}
                step={0.1}
                value={zOffset}
                onChange={(e) => {
                  setActivePreset('custom');
                  setZOffset(Number(e.target.value));
                }}
                className="w-full accent-cyan-400"
              />
            </label>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <label className="text-slate-400">
                Yaw {yawDeg}°
                <input type="range" min={-180} max={180} value={yawDeg} onChange={(e) => setYawDeg(Number(e.target.value))} className="w-full accent-slate-400" />
              </label>
              <label className="text-slate-400">
                Pitch {pitchDeg}°
                <input type="range" min={-45} max={45} value={pitchDeg} onChange={(e) => setPitchDeg(Number(e.target.value))} className="w-full accent-slate-400" />
              </label>
            </div>
          </div>

          <div
            className={`rounded-xl border p-3.5 space-y-1 ${
              info.isDegenerate
                ? 'bg-rose-500/10 border-rose-400/30 text-rose-100'
                : 'bg-cyan-500/10 border-cyan-400/25 text-cyan-100'
            }`}
          >
            <div className="font-bold text-sm">{info.label}</div>
            <div className="text-slate-300 leading-relaxed">{info.description}</div>
            <div className="text-[11px] text-slate-400 pt-1">
              Condition: <InlineMath math={`\\alpha = ${alphaDeg}^\\circ,\\; \\beta = ${fmtNum(betaDeg, 1)}^\\circ,\\; d_0 = ${fmtNum(zOffset, 2)}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
