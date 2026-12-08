import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  OrbitalId,
  evaluateOrbitalPsi,
  generateOrbitalSurfaceMesh,
  generateProbabilityCloud,
  getOrbitalMeta,
} from './orbitalMathEngine';

export interface Orbital3DViewportProps {
  orbitalId: OrbitalId;
  Z?: number;
  showAxes?: boolean;
  showPhase?: boolean;
  showAngularNodes?: boolean;
  showRadialNodes?: boolean;
  showIsosurface?: boolean;
  showProbabilityCloud?: boolean;
  thresholdFactor?: number;
  view2DFallback?: boolean;
  slicePlane?: 'xz' | 'xy' | 'yz';
  heightClass?: string;
}

/**
 * Reusable interactive 3D atomic orbital canvas renderer with analytical hydrogenic
 * wave-function phase lobes, seeded 3D probability cloud, radial nodal shells,
 * angular nodal planes/cones, and a 2D cross-section fallback view.
 */
export const Orbital3DViewport: React.FC<Orbital3DViewportProps> = ({
  orbitalId,
  Z = 1,
  showAxes = true,
  showPhase = true,
  showAngularNodes = false,
  showRadialNodes = false,
  showIsosurface = true,
  showProbabilityCloud = true,
  thresholdFactor = 0.35,
  view2DFallback = false,
  slicePlane = 'xz',
  heightClass = 'h-[320px] sm:h-[360px]',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [yawDeg, setYawDeg] = useState(38);
  const [pitchDeg, setPitchDeg] = useState(24);
  const [zoom, setZoom] = useState(1.0);
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const meta = useMemo(() => getOrbitalMeta(orbitalId), [orbitalId]);
  const meshData = useMemo(
    () => (showIsosurface ? generateOrbitalSurfaceMesh(orbitalId, Z, thresholdFactor) : null),
    [orbitalId, Z, thresholdFactor, showIsosurface]
  );
  const cloudData = useMemo(
    () => (showProbabilityCloud ? generateProbabilityCloud(orbitalId, Z, 650) : null),
    [orbitalId, Z, showProbabilityCloud]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#050914';
    ctx.fillRect(0, 0, W, H);

    // Fallback or toggled 2D cross-section slice mode (exact analytic |psi|^2 * sign heatmap)
    if (view2DFallback) {
      const boxHalf = (meta.rMaxPlotA0 * 0.78) / Math.max(1, Z);
      const gridN = 68;
      const cellW = Math.min(W, H) * 0.84 / gridN;
      const offX = (W - cellW * gridN) / 2;
      const offY = (H - cellW * gridN) / 2;

      const vals: { psi: number }[] = [];
      let maxAbs = 1e-12;
      for (let iy = 0; iy < gridN; iy++) {
        const vCoord = ((gridN / 2 - iy) / (gridN / 2)) * boxHalf;
        for (let ix = 0; ix < gridN; ix++) {
          const uCoord = ((ix - gridN / 2) / (gridN / 2)) * boxHalf;
          let x = 0, y = 0, z = 0;
          if (slicePlane === 'xz') { x = uCoord; z = vCoord; }
          else if (slicePlane === 'xy') { x = uCoord; y = vCoord; }
          else { y = uCoord; z = vCoord; }
          const psi = evaluateOrbitalPsi(orbitalId, x, y, z, Z);
          vals.push({ psi });
          if (Math.abs(psi) > maxAbs) maxAbs = Math.abs(psi);
        }
      }

      for (let iy = 0; iy < gridN; iy++) {
        for (let ix = 0; ix < gridN; ix++) {
          const psi = vals[iy * gridN + ix].psi;
          const norm = Math.pow(Math.abs(psi) / maxAbs, 0.55);
          if (norm < 0.03) continue;
          const posColor = !showPhase || psi >= 0;
          ctx.fillStyle = posColor
            ? `rgba(56, 189, 248, ${(norm * 0.92).toFixed(3)})`
            : `rgba(251, 146, 60, ${(norm * 0.92).toFixed(3)})`;
          ctx.fillRect(offX + ix * cellW, offY + iy * cellW, cellW + 0.6, cellW + 0.6);
        }
      }

      // Crosshair axes & radial node rings
      const cx = W / 2;
      const cy = H / 2;
      const pxPerA0 = (cellW * gridN) / (2 * boxHalf);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(offX, cy);
      ctx.lineTo(offX + cellW * gridN, cy);
      ctx.moveTo(cx, offY);
      ctx.lineTo(cx, offY + cellW * gridN);
      ctx.stroke();

      if (showRadialNodes) {
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
        ctx.setLineDash([4, 4]);
        for (const rNode of meta.radialNodeRadiiA0) {
          const rPx = (rNode / Math.max(1, Z)) * pxPerA0;
          ctx.beginPath();
          ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 11px monospace';
      ctx.fillText(
        `2D ${slicePlane.toUpperCase()} Cross-Section (r ≤ ${boxHalf.toFixed(1)} a₀)`,
        12,
        20
      );
      return;
    }

    // 3D Orbit Camera Projection
    const yaw = (yawDeg * Math.PI) / 180;
    const pitch = (pitchDeg * Math.PI) / 180;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);

    const worldScaleA0 = (meta.rMaxPlotA0 * 0.68) / Math.max(1, Z);
    const pxScale = (Math.min(W, H) * 0.42 * zoom) / Math.max(1e-4, worldScaleA0);

    const project = (x: number, y: number, z: number) => {
      // Right-handed Z-up -> rotate around Z by yaw, then around X by pitch
      const rx = x * cy - y * sy;
      const ry = x * sy + y * cy;
      const rz = z;
      const ry2 = ry * cp - rz * sp;
      const rz2 = ry * sp + rz * cp;
      const persp = 1 / (1 + ry2 / (worldScaleA0 * 7.5));
      return {
        sx: W / 2 + rx * pxScale * persp,
        sy: H / 2 - rz2 * pxScale * persp,
        depth: ry2,
        nRotY: 0,
      };
    };

    const lightDir: [number, number, number] = [0.45, -0.65, 0.61];
    const lLen = Math.hypot(...lightDir);
    const lx = lightDir[0] / lLen, ly = lightDir[1] / lLen, lz = lightDir[2] / lLen;

    // 1. Coordinate Axes behind/around
    const axisExtent = worldScaleA0 * 1.05;
    if (showAxes) {
      const origin = project(0, 0, 0);
      const axSpecs: { end: [number, number, number]; color: string; label: string }[] = [
        { end: [axisExtent, 0, 0], color: '#f87171', label: '+x' },
        { end: [0, axisExtent, 0], color: '#4ade80', label: '+y' },
        { end: [0, 0, axisExtent], color: '#38bdf8', label: '+z' },
      ];
      for (const ax of axSpecs) {
        const neg = project(-ax.end[0], -ax.end[1], -ax.end[2]);
        const pos = project(ax.end[0], ax.end[1], ax.end[2]);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(neg.sx, neg.sy);
        ctx.lineTo(origin.sx, origin.sy);
        ctx.stroke();

        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(origin.sx, origin.sy);
        ctx.lineTo(pos.sx, pos.sy);
        ctx.stroke();
        ctx.fillStyle = ax.color;
        ctx.font = 'bold 11px monospace';
        ctx.fillText(ax.label, pos.sx + 4, pos.sy - 4);
      }
    }

    // 2. Angular Nodal Surfaces (Planes / Cones)
    if (showAngularNodes && meta.angularNodes > 0) {
      const d = worldScaleA0 * 0.9;
      const drawPlane = (pts: [number, number, number][], label?: string) => {
        const proj = pts.map((p) => project(p[0], p[1], p[2]));
        ctx.fillStyle = 'rgba(244, 63, 94, 0.11)';
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        proj.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
        if (label) {
          ctx.fillStyle = '#fda4af';
          ctx.font = '10px monospace';
          ctx.fillText(label, proj[1].sx - 20, proj[1].sy - 4);
        }
      };

      const t = meta.angularNodeType;
      if (t === 'plane_x' || t === 'xy_planes' || t === 'xz_planes') {
        drawPlane([[0, -d, -d], [0, d, -d], [0, d, d], [0, -d, d]], 'x=0');
      }
      if (t === 'plane_y' || t === 'xy_planes' || t === 'yz_planes') {
        drawPlane([[-d, 0, -d], [d, 0, -d], [d, 0, d], [-d, 0, d]], 'y=0');
      }
      if (t === 'plane_z' || t === 'xz_planes' || t === 'yz_planes') {
        drawPlane([[-d, -d, 0], [d, -d, 0], [d, d, 0], [-d, d, 0]], 'z=0');
      }
      if (t === 'x2y2_planes') {
        const s = d * Math.SQRT1_2;
        drawPlane([[-s, -s, -d], [s, s, -d], [s, s, d], [-s, -s, d]], 'x=y');
        drawPlane([[-s, s, -d], [s, -s, -d], [s, -s, d], [-s, s, d]], 'x=-y');
      }
      if (t === 'dz2_cones') {
        // Exact double cone 3 cos^2(theta) = 1 -> cos(theta) = ± 1/sqrt(3)
        const cosT = 1 / Math.sqrt(3);
        const sinT = Math.sqrt(2 / 3);
        const coneR = d * 0.95;
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.72)';
        ctx.lineWidth = 1.25;
        for (const sgnZ of [1, -1]) {
          ctx.beginPath();
          const steps = 32;
          for (let i = 0; i <= steps; i++) {
            const phi = (i / steps) * Math.PI * 2;
            const p = project(coneR * sinT * Math.cos(phi), coneR * sinT * Math.sin(phi), sgnZ * coneR * cosT);
            if (i === 0) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
            if (i % 8 === 0) {
              const o = project(0, 0, 0);
              ctx.moveTo(o.sx, o.sy);
              ctx.lineTo(p.sx, p.sy);
              ctx.moveTo(p.sx, p.sy);
            }
          }
          ctx.stroke();
        }
      }
    }

    // 3. Drawable Painter's-sorted items (triangles + cloud dots)
    type DrawItem =
      | {
          kind: 'tri';
          depth: number;
          pts: { sx: number; sy: number }[];
          fill: string;
          stroke: string;
        }
      | { kind: 'dot'; depth: number; sx: number; sy: number; color: string; r: number };

    const drawList: DrawItem[] = [];

    if (meshData && showIsosurface) {
      for (const tri of meshData.triangles) {
        const q0 = project(tri.p0[0], tri.p0[1], tri.p0[2]);
        const q1 = project(tri.p1[0], tri.p1[1], tri.p1[2]);
        const q2 = project(tri.p2[0], tri.p2[1], tri.p2[2]);
        const depth = (q0.depth + q1.depth + q2.depth) / 3;

        // Rotate normal along camera for lighting
        const nrx = tri.normal[0] * cy - tri.normal[1] * sy;
        const nry = tri.normal[0] * sy + tri.normal[1] * cy;
        const nrz = tri.normal[2];
        const nry2 = nry * cp - nrz * sp;
        const nrz2 = nry * sp + nrz * cp;
        const dotL = Math.max(0.18, Math.abs(nrx * lx + nry2 * ly + nrz2 * lz));
        const alpha = tri.layer === 'inner' ? 0.85 : meta.subshell === 's' ? 0.52 : 0.78;

        const isPos = !showPhase || tri.sign >= 0;
        const baseR = isPos ? 36 : 245;
        const baseG = isPos ? 185 : 130;
        const baseB = isPos ? 245 : 65;
        const rC = Math.round(baseR * (0.45 + 0.55 * dotL));
        const gC = Math.round(baseG * (0.45 + 0.55 * dotL));
        const bC = Math.round(baseB * (0.45 + 0.55 * dotL));

        drawList.push({
          kind: 'tri',
          depth,
          pts: [q0, q1, q2],
          fill: `rgba(${rC}, ${gC}, ${bC}, ${alpha})`,
          stroke: `rgba(${rC}, ${gC}, ${bC}, ${(alpha * 0.45).toFixed(2)})`,
        });
      }
    }

    if (cloudData && showProbabilityCloud) {
      for (const pt of cloudData.points) {
        const q = project(pt.x, pt.y, pt.z);
        const isPos = !showPhase || pt.sign >= 0;
        drawList.push({
          kind: 'dot',
          depth: q.depth - 0.02,
          sx: q.sx,
          sy: q.sy,
          color: isPos ? 'rgba(103, 232, 249, 0.78)' : 'rgba(253, 186, 116, 0.78)',
          r: 1.45 + pt.weight * 0.85,
        });
      }
    }

    drawList.sort((a, b) => b.depth - a.depth);
    for (const item of drawList) {
      if (item.kind === 'tri') {
        ctx.fillStyle = item.fill;
        ctx.strokeStyle = item.stroke;
        ctx.lineWidth = 0.45;
        ctx.beginPath();
        ctx.moveTo(item.pts[0].sx, item.pts[0].sy);
        ctx.lineTo(item.pts[1].sx, item.pts[1].sy);
        ctx.lineTo(item.pts[2].sx, item.pts[2].sy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, item.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. Radial Node Wireframe Equators (subtle spherical shell outline rings)
    if (showRadialNodes && meta.radialNodeRadiiA0.length > 0) {
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.88)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      for (const rNodeBase of meta.radialNodeRadiiA0) {
        const rN = rNodeBase / Math.max(1, Z);
        // Draw 3 orthogonal great circles to indicate the spherical nodal surface
        for (let mode = 0; mode < 3; mode++) {
          ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const ang = (i / 40) * Math.PI * 2;
            const cA = Math.cos(ang) * rN;
            const sA = Math.sin(ang) * rN;
            const p =
              mode === 0 ? project(cA, sA, 0) : mode === 1 ? project(cA, 0, sA) : project(0, cA, sA);
            if (i === 0) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
          }
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
    }

    // 5. Nucleus marker at origin
    const nuc = project(0, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(nuc.sx, nuc.sy, 3, 0, Math.PI * 2);
    ctx.fill();
  }, [
    orbitalId,
    Z,
    yawDeg,
    pitchDeg,
    zoom,
    showAxes,
    showPhase,
    showAngularNodes,
    showRadialNodes,
    showIsosurface,
    showProbabilityCloud,
    view2DFallback,
    slicePlane,
    meshData,
    cloudData,
    meta,
  ]);

  return (
    <div className="space-y-2">
      <div className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-white/10 bg-[#050914]`}>
        <canvas
          ref={canvasRef}
          width={640}
          height={440}
          aria-label={`3D representation of ${meta.label} atomic orbital`}
          className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={(e) => {
            if (view2DFallback) return;
            dragRef.current = { x: e.clientX, y: e.clientY, yaw: yawDeg, pitch: pitchDeg };
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!dragRef.current || view2DFallback) return;
            const dx = e.clientX - dragRef.current.x;
            const dy = e.clientY - dragRef.current.y;
            setYawDeg(dragRef.current.yaw - dx * 0.45);
            setPitchDeg(Math.max(-85, Math.min(85, dragRef.current.pitch + dy * 0.45)));
          }}
          onPointerUp={() => {
            dragRef.current = null;
          }}
          onPointerCancel={() => {
            dragRef.current = null;
          }}
        />

        {!view2DFallback && (
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-black/55 backdrop-blur-sm border border-white/10 rounded-lg p-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in orbital"
              className="p-1 text-white/75 hover:text-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out orbital"
              className="p-1 text-white/75 hover:text-white cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setYawDeg(38);
                setPitchDeg(24);
                setZoom(1.0);
              }}
              aria-label="Reset camera"
              className="p-1 text-white/75 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="absolute bottom-2 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono bg-black/65 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-white/10 pointer-events-none">
          <span className="text-slate-200">
            <span className="inline-block w-2 h-2 rounded-full bg-sky-400 mr-1" />
            +ψ Phase
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400 ml-2.5 mr-1" />
            −ψ Phase (Wave-function sign, NOT electric charge)
          </span>
          {!view2DFallback && <span className="text-slate-400 hidden sm:inline">Drag to orbit</span>}
        </div>
      </div>

      {!view2DFallback && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
          <span className="text-slate-400 mr-1">Camera:</span>
          {[
            { label: 'Isometric', yaw: 38, pitch: 24 },
            { label: 'Front (xz)', yaw: 0, pitch: 0 },
            { label: 'Side (yz)', yaw: 90, pitch: 0 },
            { label: 'Top (xy)', yaw: 0, pitch: 89 },
          ].map((cam) => (
            <button
              key={cam.label}
              type="button"
              onClick={() => {
                setYawDeg(cam.yaw);
                setPitchDeg(cam.pitch);
              }}
              className="px-2 py-1 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 cursor-pointer"
            >
              {cam.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
