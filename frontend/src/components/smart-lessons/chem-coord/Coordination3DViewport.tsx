import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Layers, Eye } from 'lucide-react';
import { Vec3 } from '../chem-bonding/bondingEngine';
import { getAtomVisualColor } from '../chem-bonding/bondingEngine';

export interface CoordSiteVisual {
  label: string;
  color: string;
  pos: Vec3;
  highlight?: boolean;
}

export interface ChelateBridgeVisual {
  fromSite: number;
  toSite: number;
  color: string;
  label?: string;
}

interface Coordination3DViewportProps {
  title: string;
  metalSymbol: string;
  sites: CoordSiteVisual[];
  chelates?: ChelateBridgeVisual[];
  showOctahedralFaces?: boolean;
  highlightFaceIndices?: [number, number, number];
  showCoordinateAxes?: boolean;
  heightClass?: string;
  externalYaw?: number;
  externalPitch?: number;
  onCameraChange?: (yaw: number, pitch: number) => void;
}

function rotPt(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y1 = p.y;

  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  return { x: x1, y: y2, z: z2 };
}

export const Coordination3DViewport: React.FC<Coordination3DViewportProps> = ({
  title,
  metalSymbol,
  sites,
  chelates = [],
  showOctahedralFaces = false,
  highlightFaceIndices,
  showCoordinateAxes = false,
  heightClass = 'h-[290px]',
  externalYaw,
  externalPitch,
  onCameraChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [localYaw, setLocalYaw] = useState(0.58);
  const [localPitch, setLocalPitch] = useState(0.32);
  const [zoom, setZoom] = useState(1.0);
  const [is2D, setIs2D] = useState(false);

  const yaw = externalYaw ?? localYaw;
  const pitch = externalPitch ?? localPitch;

  const setCamera = (nextYaw: number, nextPitch: number) => {
    setLocalYaw(nextYaw);
    setLocalPitch(nextPitch);
    onCameraChange?.(nextYaw, nextPitch);
  };

  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(240, Math.round(rect.width || 420));
    const height = Math.max(200, Math.round(rect.height || 290));

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const bg = ctx.createRadialGradient(width / 2, height / 2, 10, width / 2, height / 2, width * 0.7);
    bg.addColorStop(0, '#0f1733');
    bg.addColorStop(1, '#060916');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const scale = Math.min(width, height) * 0.28 * zoom;
    const fov = 7.2;

    const activeYaw = is2D ? 0.15 : yaw;
    const activePitch = is2D ? 0.12 : pitch;

    const project = (p: Vec3) => {
      const rp = rotPt(p, activeYaw, activePitch);
      const persp = is2D ? 1 : fov / Math.max(2, fov - rp.z);
      return {
        x: cx + rp.x * scale * persp,
        y: cy - rp.y * scale * persp,
        z: rp.z,
        persp,
      };
    };

    if (showCoordinateAxes) {
      const axes: { v: Vec3; lbl: string; col: string }[] = [
        { v: { x: 1.55, y: 0, z: 0 }, lbl: '+x', col: 'rgba(248,113,113,0.45)' },
        { v: { x: 0, y: 1.55, z: 0 }, lbl: '+y', col: 'rgba(52,211,153,0.45)' },
        { v: { x: 0, y: 0, z: 1.55 }, lbl: '+z', col: 'rgba(56,189,248,0.45)' },
      ];
      for (const ax of axes) {
        const p0 = project({ x: -ax.v.x, y: -ax.v.y, z: -ax.v.z });
        const p1 = project(ax.v);
        ctx.strokeStyle = ax.col;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = ax.col;
        ctx.font = '600 10px monospace';
        ctx.fillText(ax.lbl, p1.x + 4, p1.y);
      }
    }

    const metalPr = project({ x: 0, y: 0, z: 0 });
    const projectedSites = sites.map((s) => ({
      ...s,
      pr: project(s.pos),
    }));

    // Optional octahedral wireframe & highlighted facial triangle
    if (showOctahedralFaces && projectedSites.length === 6) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        for (let j = i + 1; j < 6; j++) {
          const d = Math.hypot(
            sites[i].pos.x - sites[j].pos.x,
            sites[i].pos.y - sites[j].pos.y,
            sites[i].pos.z - sites[j].pos.z
          );
          if (d < 1.6) {
            ctx.beginPath();
            ctx.moveTo(projectedSites[i].pr.x, projectedSites[i].pr.y);
            ctx.lineTo(projectedSites[j].pr.x, projectedSites[j].pr.y);
            ctx.stroke();
          }
        }
      }
    }

    if (highlightFaceIndices) {
      const [i, j, k] = highlightFaceIndices;
      if (projectedSites[i] && projectedSites[j] && projectedSites[k]) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(projectedSites[i].pr.x, projectedSites[i].pr.y);
        ctx.lineTo(projectedSites[j].pr.x, projectedSites[j].pr.y);
        ctx.lineTo(projectedSites[k].pr.x, projectedSites[k].pr.y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    type Item =
      | { kind: 'bond'; z: number; idx: number }
      | { kind: 'chelate'; z: number; idx: number }
      | { kind: 'metal'; z: number }
      | { kind: 'site'; z: number; idx: number };

    const items: Item[] = [{ kind: 'metal', z: metalPr.z }];
    projectedSites.forEach((s, idx) => {
      items.push({ kind: 'bond', z: (metalPr.z + s.pr.z) * 0.5 - 0.02, idx });
      items.push({ kind: 'site', z: s.pr.z, idx });
    });

    chelates.forEach((ch, idx) => {
      const a = projectedSites[ch.fromSite];
      const b = projectedSites[ch.toSite];
      if (a && b) items.push({ kind: 'chelate', z: (a.pr.z + b.pr.z) * 0.5 - 0.01, idx });
    });

    items.sort((a, b) => a.z - b.z);

    for (const item of items) {
      if (item.kind === 'bond') {
        const s = projectedSites[item.idx];
        ctx.strokeStyle = s.highlight ? '#fbbf24' : 'rgba(203, 213, 225, 0.72)';
        ctx.lineWidth = s.highlight ? 3.5 : 2.6;
        ctx.beginPath();
        ctx.moveTo(metalPr.x, metalPr.y);
        ctx.lineTo(s.pr.x, s.pr.y);
        ctx.stroke();
      } else if (item.kind === 'chelate') {
        const ch = chelates[item.idx];
        const s1 = sites[ch.fromSite].pos;
        const s2 = sites[ch.toSite].pos;
        // Outward curved arch representing -CH2-CH2- or oxalate backbone
        const midLen = Math.hypot(s1.x + s2.x, s1.y + s2.y, s1.z + s2.z) || 1;
        const arch3D = {
          x: ((s1.x + s2.x) / midLen) * 1.48,
          y: ((s1.y + s2.y) / midLen) * 1.48,
          z: ((s1.z + s2.z) / midLen) * 1.48,
        };
        const p1 = projectedSites[ch.fromSite].pr;
        const p2 = projectedSites[ch.toSite].pr;
        const pm = project(arch3D);
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(pm.x, pm.y, p2.x, p2.y);
        ctx.stroke();

        // Draw subtle CH2 nodes on the chelate ring
        const node1 = project({
          x: (s1.x + arch3D.x) * 0.52,
          y: (s1.y + arch3D.y) * 0.52,
          z: (s1.z + arch3D.z) * 0.52,
        });
        const node2 = project({
          x: (s2.x + arch3D.x) * 0.52,
          y: (s2.y + arch3D.y) * 0.52,
          z: (s2.z + arch3D.z) * 0.52,
        });
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 1.6;
        for (const n of [node1, node2]) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (item.kind === 'metal') {
        const r = 20 * metalPr.persp * (zoom * 0.8 + 0.2);
        const col = getAtomVisualColor(metalSymbol);
        const grad = ctx.createRadialGradient(metalPr.x - r * 0.3, metalPr.y - r * 0.3, 2, metalPr.x, metalPr.y, r);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.32, col);
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(metalPr.x, metalPr.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = `800 ${Math.max(10, Math.round(r * 0.6))}px ui-sans-serif, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(metalSymbol, metalPr.x, metalPr.y + 0.5);
      } else if (item.kind === 'site') {
        const s = projectedSites[item.idx];
        const r = (s.highlight ? 16.5 : 14) * s.pr.persp * (zoom * 0.8 + 0.2);
        const grad = ctx.createRadialGradient(s.pr.x - r * 0.3, s.pr.y - r * 0.3, 1.5, s.pr.x, s.pr.y, r);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.3, s.color);
        grad.addColorStop(1, '#0f172a');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.pr.x, s.pr.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (s.highlight) {
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.fillStyle = '#f8fafc';
        ctx.font = `700 ${Math.max(8.5, Math.round(r * 0.65))}px ui-monospace, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.label, s.pr.x, s.pr.y + 0.5);
      }
    }

    ctx.restore();
  }, [metalSymbol, sites, chelates, showOctahedralFaces, highlightFaceIndices, showCoordinateAxes, yaw, pitch, zoom, is2D]);

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active || is2D) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    setCamera(yaw + dx * 0.011, Math.max(-1.45, Math.min(1.45, pitch + dy * 0.011)));
  };
  const handleUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#060916] overflow-hidden">
      <div className="px-3.5 py-2 border-b border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-white">{title}</span>
        <div className="flex flex-wrap items-center gap-1">
          <button type="button" onClick={() => setCamera(0, 0)} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/75 text-[11px] cursor-pointer">Front</button>
          <button type="button" onClick={() => setCamera(0, 1.4)} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/75 text-[11px] cursor-pointer">Top</button>
          <button type="button" onClick={() => setCamera(yaw + 0.5, pitch)} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/75 text-[11px] cursor-pointer" title="Step-rotate without dragging"><Eye className="w-3 h-3 inline mr-0.5" />Step +30°</button>
          <button type="button" onClick={() => { setCamera(0.58, 0.32); setZoom(1); }} className="px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-white/75 text-[11px] cursor-pointer"><RotateCcw className="w-3 h-3 inline" /></button>
        </div>
      </div>

      <div className={`relative w-full ${heightClass}`}>
        <canvas
          ref={canvasRef}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          className="w-full h-full touch-none cursor-grab active:cursor-grabbing block"
        />
        <div className="absolute bottom-2 left-3 text-[10px] text-white/45 pointer-events-none">
          Idealized coordination polyhedron (drag or click Step +30°)
        </div>
      </div>

      <div className="px-3.5 py-2 border-t border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <button
          type="button"
          onClick={() => setIs2D((v) => !v)}
          className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 cursor-pointer ${
            is2D ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200' : 'bg-white/5 border-white/10 text-white/65'
          }`}
        >
          <Layers className="w-3 h-3" />
          {is2D ? '2D Schematic Projection' : '3D Rotatable Model'}
        </button>
        <div className="flex items-center gap-2">
          <span className="text-white/50">Zoom</span>
          <input type="range" min={0.7} max={1.5} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-20 accent-amber-400 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
