import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  Line3D,
  Plane3D,
  Vec3,
  clipLine3DToBox,
  clipPlane3DToCube,
} from './geo3dEngine';

export interface Point3DSpec {
  point: Vec3;
  color: string;
  label?: string;
  radius?: number;
}

export interface Segment3DSpec {
  from: Vec3;
  to: Vec3;
  color: string;
  dashed?: boolean;
  width?: number;
  label?: string;
  arrow?: boolean;
}

export interface Line3DSpec {
  line: Line3D;
  color: string;
  width?: number;
  label?: string;
}

export interface Plane3DSpec {
  plane: Plane3D;
  fillColor: string;
  strokeColor: string;
  label?: string;
}

export interface Box3DSpec {
  min: Vec3;
  max: Vec3;
  color: string;
}

interface Geo3DViewportProps {
  points?: Point3DSpec[];
  segments?: Segment3DSpec[];
  lines?: Line3DSpec[];
  planes?: Plane3DSpec[];
  boxes?: Box3DSpec[];
  boxRange?: number;
  showAxes?: boolean;
  showXYGrid?: boolean;
  defaultYaw?: number;
  defaultPitch?: number;
  ariaLabel?: string;
}

/**
 * Shared reusable interactive 3D Canvas geometry viewport.
 * Supports drag-to-orbit, zoom, camera presets (Iso / XY / XZ / YZ),
 * right-handed Z-up axes, depth-sorted planes, clipped 3D lines, arrows, and wireframe boxes.
 */
export const Geo3DViewport: React.FC<Geo3DViewportProps> = ({
  points = [],
  segments = [],
  lines = [],
  planes = [],
  boxes = [],
  boxRange = 5,
  showAxes = true,
  showXYGrid = true,
  defaultYaw = 38,
  defaultPitch = 24,
  ariaLabel = 'Interactive 3D Geometry Viewport',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [yawDeg, setYawDeg] = useState(defaultYaw);
  const [pitchDeg, setPitchDeg] = useState(defaultPitch);
  const [zoom, setZoom] = useState(1.0);
  const dragRef = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#060A16';
    ctx.fillRect(0, 0, W, H);

    // Right-handed Z-up camera mapping:
    // Standard iso: +x comes forward-left, +y goes forward-right, +z goes up.
    const yaw = (yawDeg * Math.PI) / 180;
    const pitch = (pitchDeg * Math.PI) / 180;

    const project = (p: Vec3) => {
      // Rotate around Z axis by yaw, then around screen X by pitch
      const rx = -p.x * Math.sin(yaw) + p.y * Math.cos(yaw);
      const ryBase = p.x * Math.cos(yaw) + p.y * Math.sin(yaw);
      const rz = -ryBase * Math.sin(pitch) + p.z * Math.cos(pitch);
      const depth = ryBase * Math.cos(pitch) + p.z * Math.sin(pitch);

      const camDist = 18;
      const focal = (440 * zoom) / Math.max(4, camDist - depth);
      return {
        sx: W / 2 + rx * focal,
        sy: H / 2 - rz * focal,
        depth,
      };
    };

    const drawLine3D = (
      a: Vec3,
      b: Vec3,
      color: string,
      width = 1.5,
      dashed = false,
      arrow = false
    ) => {
      const pa = project(a);
      const pb = project(b);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(pa.sx, pa.sy);
      ctx.lineTo(pb.sx, pb.sy);
      ctx.stroke();
      ctx.setLineDash([]);

      if (arrow) {
        const ang = Math.atan2(pb.sy - pa.sy, pb.sx - pa.sx);
        const headLen = 9;
        ctx.beginPath();
        ctx.moveTo(pb.sx, pb.sy);
        ctx.lineTo(pb.sx - headLen * Math.cos(ang - 0.38), pb.sy - headLen * Math.sin(ang - 0.38));
        ctx.lineTo(pb.sx - headLen * Math.cos(ang + 0.38), pb.sy - headLen * Math.sin(ang + 0.38));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    // 1. Subtle XY reference floor grid at z = 0
    if (showXYGrid) {
      const gR = Math.min(5, Math.ceil(boxRange));
      for (let i = -gR; i <= gR; i++) {
        const alpha = i === 0 ? 0.22 : 0.08;
        drawLine3D({ x: i, y: -gR, z: 0 }, { x: i, y: gR, z: 0 }, `rgba(148,163,184,${alpha})`, 1);
        drawLine3D({ x: -gR, y: i, z: 0 }, { x: gR, y: i, z: 0 }, `rgba(148,163,184,${alpha})`, 1);
      }
    }

    // 2. Wireframe reference boxes (if any)
    for (const box of boxes) {
      const { min, max, color } = box;
      const verts: Vec3[] = [
        { x: min.x, y: min.y, z: min.z },
        { x: max.x, y: min.y, z: min.z },
        { x: max.x, y: max.y, z: min.z },
        { x: min.x, y: max.y, z: min.z },
        { x: min.x, y: min.y, z: max.z },
        { x: max.x, y: min.y, z: max.z },
        { x: max.x, y: max.y, z: max.z },
        { x: min.x, y: max.y, z: max.z },
      ];
      const edges: [number, number][] = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7],
      ];
      for (const [i, j] of edges) {
        drawLine3D(verts[i], verts[j], color, 1.2, true);
      }
    }

    // 3. Depth-sorted semi-transparent planes
    const planePolys = planes
      .map((pl) => {
        const poly = clipPlane3DToCube(pl.plane, boxRange * 0.88);
        if (poly.length < 3) return null;
        const projVerts = poly.map(project);
        const avgDepth = projVerts.reduce((s, p) => s + p.depth, 0) / projVerts.length;
        return { pl, projVerts, avgDepth };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .sort((a, b) => a.avgDepth - b.avgDepth);

    for (const item of planePolys) {
      ctx.save();
      ctx.fillStyle = item.pl.fillColor;
      ctx.strokeStyle = item.pl.strokeColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      item.projVerts.forEach((v, idx) =>
        idx === 0 ? ctx.moveTo(v.sx, v.sy) : ctx.lineTo(v.sx, v.sy)
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (item.pl.label) {
        const cx = item.projVerts.reduce((s, p) => s + p.sx, 0) / item.projVerts.length;
        const cy = item.projVerts.reduce((s, p) => s + p.sy, 0) / item.projVerts.length;
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillStyle = item.pl.strokeColor;
        ctx.fillText(item.pl.label, cx + 6, cy - 6);
      }
      ctx.restore();
    }

    // 4. Right-handed Coordinate Axes
    if (showAxes) {
      const aR = boxRange;
      drawLine3D({ x: -aR, y: 0, z: 0 }, { x: aR, y: 0, z: 0 }, 'rgba(248, 113, 113, 0.72)', 1.6, false, true);
      drawLine3D({ x: 0, y: -aR, z: 0 }, { x: 0, y: aR, z: 0 }, 'rgba(74, 222, 128, 0.72)', 1.6, false, true);
      drawLine3D({ x: 0, y: 0, z: -aR }, { x: 0, y: 0, z: aR }, 'rgba(96, 165, 250, 0.78)', 1.6, false, true);

      const lx = project({ x: aR + 0.45, y: 0, z: 0 });
      const ly = project({ x: 0, y: aR + 0.45, z: 0 });
      const lz = project({ x: 0, y: 0, z: aR + 0.45 });
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.fillStyle = '#fca5a5';
      ctx.fillText('+X', lx.sx - 6, lx.sy + 4);
      ctx.fillStyle = '#86efac';
      ctx.fillText('+Y', ly.sx - 6, ly.sy + 4);
      ctx.fillStyle = '#93c5fd';
      ctx.fillText('+Z', lz.sx - 6, lz.sy + 4);
    }

    // 5. Clipped infinite 3D lines
    for (const ls of lines) {
      const seg = clipLine3DToBox(ls.line, boxRange * 0.95);
      if (!seg) continue;
      drawLine3D(seg[0], seg[1], ls.color, ls.width ?? 2.4);
      if (ls.label) {
        const pm = project(seg[1]);
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.fillStyle = ls.color;
        ctx.fillText(ls.label, pm.sx + 5, pm.sy - 4);
      }
    }

    // 6. Finite segments / vector arrows
    for (const seg of segments) {
      drawLine3D(seg.from, seg.to, seg.color, seg.width ?? 2, seg.dashed, seg.arrow);
      if (seg.label) {
        const mid = {
          x: (seg.from.x + seg.to.x) / 2,
          y: (seg.from.y + seg.to.y) / 2,
          z: (seg.from.z + seg.to.z) / 2,
        };
        const pm = project(mid);
        ctx.font = '11px ui-monospace, monospace';
        ctx.fillStyle = seg.color;
        ctx.fillText(seg.label, pm.sx + 5, pm.sy - 5);
      }
    }

    // 7. Depth-sorted labeled 3D points
    const sortedPts = [...points]
      .map((p) => ({ spec: p, proj: project(p.point) }))
      .sort((a, b) => a.proj.depth - b.proj.depth);

    for (const { spec, proj } of sortedPts) {
      ctx.save();
      ctx.fillStyle = spec.color;
      ctx.strokeStyle = '#060A16';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(proj.sx, proj.sy, spec.radius ?? 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (spec.label) {
        ctx.font = 'bold 11.5px ui-monospace, monospace';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(spec.label, proj.sx + 8, proj.sy - 6);
      }
      ctx.restore();
    }
  }, [points, segments, lines, planes, boxes, boxRange, showAxes, showXYGrid, yawDeg, pitchDeg, zoom]);

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, yaw: yawDeg, pitch: pitchDeg };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setYawDeg(dragRef.current.yaw - dx * 0.45);
    setPitchDeg(Math.max(-85, Math.min(85, dragRef.current.pitch + dy * 0.4)));
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div className="space-y-2.5">
      <div className="relative rounded-2xl border border-white/10 bg-[#060A16] overflow-hidden">
        <canvas
          ref={canvasRef}
          width={520}
          height={400}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          aria-label={ariaLabel}
          className="w-full h-auto block cursor-grab active:cursor-grabbing touch-none"
        />
        <div className="absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-sm border border-white/10 text-[10.5px] text-slate-300">
            Drag to orbit 3D space
          </span>
          <div className="flex items-center gap-1 pointer-events-auto">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.8, z + 0.15))}
              className="p-1.5 rounded-lg bg-black/70 hover:bg-slate-800 border border-white/15 text-slate-200"
              aria-label="Zoom in 3D view"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, z - 0.15))}
              className="p-1.5 rounded-lg bg-black/70 hover:bg-slate-800 border border-white/15 text-slate-200"
              aria-label="Zoom out 3D view"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setYawDeg(defaultYaw);
                setPitchDeg(defaultPitch);
                setZoom(1.0);
              }}
              className="p-1.5 rounded-lg bg-black/70 hover:bg-slate-800 border border-white/15 text-slate-200"
              aria-label="Reset 3D camera"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[
          { label: 'Isometric', yaw: defaultYaw, pitch: defaultPitch },
          { label: 'Top (XY)', yaw: 0, pitch: 85 },
          { label: 'Front (YZ)', yaw: 0, pitch: 4 },
          { label: 'Side (XZ)', yaw: 90, pitch: 4 },
        ].map((cam) => (
          <button
            key={cam.label}
            type="button"
            onClick={() => {
              setYawDeg(cam.yaw);
              setPitchDeg(cam.pitch);
            }}
            className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/20 border border-white/10 text-[11px] text-slate-300 hover:text-cyan-200 transition-colors"
          >
            {cam.label}
          </button>
        ))}
      </div>
    </div>
  );
};
