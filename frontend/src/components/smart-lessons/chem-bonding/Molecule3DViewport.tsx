import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Eye, Layers, Sparkles, Maximize2 } from 'lucide-react';
import {
  Molecule3DStructure,
  Vec3,
  getAtomVisualColor,
  getAtomVisualRadiusScale,
} from './bondingEngine';

interface Molecule3DViewportProps {
  structure: Molecule3DStructure;
  initialShowLonePairs?: boolean;
  initialShowDipoles?: boolean;
  initialSpaceFill?: boolean;
  highlightAxialEquatorial?: boolean;
  heightClass?: string;
}

interface ProjectedAtom {
  idx: number;
  x: number;
  y: number;
  z: number;
  rPx: number;
  symbol: string;
  color: string;
  role?: string;
}

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Rotate around Y (yaw)
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y1 = p.y;

  // Rotate around X (pitch)
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;

  return { x: x1, y: y2, z: z2 };
}

export const Molecule3DViewport: React.FC<Molecule3DViewportProps> = ({
  structure,
  initialShowLonePairs = true,
  initialShowDipoles = false,
  initialSpaceFill = false,
  highlightAxialEquatorial = false,
  heightClass = 'h-[320px] sm:h-[360px]',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.28);
  const [zoom, setZoom] = useState(1.0);
  const [showLonePairs, setShowLonePairs] = useState(initialShowLonePairs);
  const [showDipoles, setShowDipoles] = useState(initialShowDipoles);
  const [spaceFill, setSpaceFill] = useState(initialSpaceFill);
  const [is2DFallback, setIs2DFallback] = useState(false);

  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  // Reset camera nicely on species change if helpful, keep user toggles
  useEffect(() => {
    setYaw(0.52);
    setPitch(0.26);
  }, [structure.id]);

  const uniqueElements = useMemo(() => {
    const seen = new Set<string>();
    const list: { symbol: string; color: string }[] = [];
    for (const a of structure.atoms) {
      if (!seen.has(a.symbol)) {
        seen.add(a.symbol);
        list.push({ symbol: a.symbol, color: getAtomVisualColor(a.symbol) });
      }
    }
    return list;
  }, [structure]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(260, Math.round(rect.width || 460));
    const height = Math.max(220, Math.round(rect.height || 340));

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Subtle dark laboratory backdrop radial
    const bgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      12,
      width * 0.5,
      height * 0.5,
      width * 0.7
    );
    bgGrad.addColorStop(0, '#101b38');
    bgGrad.addColorStop(1, '#060916');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.5;
    const baseScale = Math.min(width, height) * 0.24 * zoom;
    const fov = 7.5;

    const activeYaw = is2DFallback ? 0 : yaw;
    const activePitch = is2DFallback ? 0 : pitch;

    const project = (p: Vec3) => {
      const rp = rotatePoint(p, activeYaw, activePitch);
      const persp = is2DFallback ? 1 : fov / Math.max(1.8, fov - rp.z);
      return {
        x: cx + rp.x * baseScale * persp,
        y: cy - rp.y * baseScale * persp,
        z: rp.z,
        persp,
      };
    };

    const projectedAtoms: ProjectedAtom[] = structure.atoms.map((atom, idx) => {
      const pr = project(atom.pos);
      const radiusFactor = getAtomVisualRadiusScale(atom.symbol);
      const rBase = spaceFill ? 40 : 18;
      return {
        idx,
        x: pr.x,
        y: pr.y,
        z: pr.z,
        rPx: rBase * radiusFactor * pr.persp * (zoom * 0.85 + 0.15),
        symbol: atom.symbol,
        color: getAtomVisualColor(atom.symbol),
        role: atom.role,
      };
    });

    type DrawItem =
      | { kind: 'bond'; z: number; bIdx: number }
      | { kind: 'atom'; z: number; atom: ProjectedAtom }
      | { kind: 'lp'; z: number; lpIdx: number }
      | { kind: 'hbridge'; z: number; hIdx: number };

    const items: DrawItem[] = [];

    structure.bonds.forEach((b, bIdx) => {
      const a1 = projectedAtoms[b.from];
      const a2 = projectedAtoms[b.to];
      if (!a1 || !a2) return;
      items.push({ kind: 'bond', z: (a1.z + a2.z) * 0.5 - 0.02, bIdx });
    });

    projectedAtoms.forEach((atom) => {
      items.push({ kind: 'atom', z: atom.z, atom });
    });

    if (showLonePairs) {
      structure.lonePairs.forEach((lp, lpIdx) => {
        const origin = structure.atoms[lp.originAtomIndex];
        if (!origin) return;
        const tip3D = {
          x: origin.pos.x + lp.dir.x * 1.15,
          y: origin.pos.y + lp.dir.y * 1.15,
          z: origin.pos.z + lp.dir.z * 1.15,
        };
        const prTip = project(tip3D);
        items.push({ kind: 'lp', z: prTip.z, lpIdx });
      });
    }

    (structure.hBridges ?? []).forEach((hb, hIdx) => {
      const a1 = projectedAtoms[hb.from];
      const a2 = projectedAtoms[hb.to];
      if (!a1 || !a2) return;
      items.push({ kind: 'hbridge', z: (a1.z + a2.z) * 0.5 - 0.03, hIdx });
    });

    // Painter's sort back-to-front
    items.sort((a, b) => a.z - b.z);

    for (const item of items) {
      if (item.kind === 'bond') {
        const bond = structure.bonds[item.bIdx];
        const a1 = projectedAtoms[bond.from];
        const a2 = projectedAtoms[bond.to];
        const dx = a2.x - a1.x;
        const dy = a2.y - a1.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const offsets =
          bond.order === 1 ? [0] : bond.order === 2 ? [-4.2, 4.2] : [-6.5, 0, 6.5];

        const isAxial =
          highlightAxialEquatorial &&
          (a1.role === 'axial' || a2.role === 'axial');

        ctx.strokeStyle = isAxial ? 'rgba(251, 191, 36, 0.85)' : 'rgba(203, 213, 225, 0.72)';
        ctx.lineWidth = bond.order === 1 ? 5.2 : 3.2;
        ctx.lineCap = 'round';

        for (const off of offsets) {
          ctx.beginPath();
          ctx.moveTo(a1.x + nx * off, a1.y + ny * off);
          ctx.lineTo(a2.x + nx * off, a2.y + ny * off);
          ctx.stroke();
        }

        // Dipole arrow overlay
        if (showDipoles && bond.polarToIndex !== undefined) {
          const tail = bond.polarToIndex === bond.to ? a1 : a2;
          const head = bond.polarToIndex === bond.to ? a2 : a1;
          const mx = (tail.x + head.x) * 0.5;
          const my = (tail.y + head.y) * 0.5;
          const vx = head.x - tail.x;
          const vy = head.y - tail.y;
          const vlen = Math.hypot(vx, vy) || 1;
          const ux = vx / vlen;
          const uy = vy / vlen;
          const px = -uy;
          const py = ux;

          const startX = mx - ux * 18 + px * 11;
          const startY = my - uy * 18 + py * 11;
          const endX = mx + ux * 18 + px * 11;
          const endY = my + uy * 18 + py * 11;

          ctx.save();
          ctx.strokeStyle = '#22d3ee';
          ctx.fillStyle = '#22d3ee';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(endX, endY);
          ctx.stroke();

          // Crossbar on tail (+)
          ctx.beginPath();
          ctx.moveTo(startX + ux * 4 - px * 4, startY + uy * 4 - py * 4);
          ctx.lineTo(startX + ux * 4 + px * 4, startY + uy * 4 + py * 4);
          ctx.stroke();

          // Arrowhead
          ctx.beginPath();
          ctx.moveTo(endX, endY);
          ctx.lineTo(endX - ux * 7 + px * 3.5, endY - uy * 7 + py * 3.5);
          ctx.lineTo(endX - ux * 7 - px * 3.5, endY - uy * 7 - py * 3.5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      } else if (item.kind === 'hbridge') {
        const hb = (structure.hBridges ?? [])[item.hIdx];
        if (!hb) continue;
        const a1 = projectedAtoms[hb.from];
        const a2 = projectedAtoms[hb.to];
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();
        ctx.restore();
      } else if (item.kind === 'lp') {
        const lp = structure.lonePairs[item.lpIdx];
        const origin = structure.atoms[lp.originAtomIndex];
        const prOrigin = project(origin.pos);
        const prTip = project({
          x: origin.pos.x + lp.dir.x * 1.15,
          y: origin.pos.y + lp.dir.y * 1.15,
          z: origin.pos.z + lp.dir.z * 1.15,
        });

        const dx = prTip.x - prOrigin.x;
        const dy = prTip.y - prOrigin.y;
        const angle = Math.atan2(dy, dx);
        const dist = Math.hypot(dx, dy);

        ctx.save();
        ctx.translate(prOrigin.x, prOrigin.y);
        ctx.rotate(angle);

        const lobeGrad = ctx.createRadialGradient(dist * 0.65, 0, 2, dist * 0.65, 0, Math.max(22, dist * 0.55));
        lobeGrad.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
        lobeGrad.addColorStop(0.65, 'rgba(245, 158, 11, 0.25)');
        lobeGrad.addColorStop(1, 'rgba(245, 158, 11, 0.04)');

        ctx.fillStyle = lobeGrad;
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(dist * 0.4, -18, dist * 1.08, -16, dist * 1.08, 0);
        ctx.bezierCurveTo(dist * 1.08, 16, dist * 0.4, 18, 0, 0);
        ctx.fill();
        ctx.stroke();

        // Two dots inside the lone-pair lobe
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(dist * 0.72, -4.2, 2.7, 0, Math.PI * 2);
        ctx.arc(dist * 0.72, 4.2, 2.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (item.kind === 'atom') {
        const a = item.atom;
        ctx.save();
        const grad = ctx.createRadialGradient(
          a.x - a.rPx * 0.34,
          a.y - a.rPx * 0.34,
          Math.max(1, a.rPx * 0.12),
          a.x,
          a.y,
          a.rPx
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.28, a.color);
        grad.addColorStop(1, '#0f172a');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.rPx, 0, Math.PI * 2);
        ctx.fill();

        if (highlightAxialEquatorial && a.role === 'axial') {
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        } else if (highlightAxialEquatorial && a.role === 'equatorial') {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Symbol label
        ctx.fillStyle = a.symbol === 'H' ? '#0f172a' : '#f8fafc';
        ctx.font = `700 ${Math.max(10, Math.round(a.rPx * 0.62))}px ui-sans-serif, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(a.symbol, a.x, a.y + 0.5);
        ctx.restore();
      }
    }

    ctx.restore();
  }, [structure, yaw, pitch, zoom, showLonePairs, showDipoles, spaceFill, is2DFallback, highlightAxialEquatorial]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active || is2DFallback) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current.x = e.clientX;
    dragRef.current.y = e.clientY;
    setYaw((y) => y + dx * 0.011);
    setPitch((p) => Math.max(-1.45, Math.min(1.45, p + dy * 0.011)));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#060916] overflow-hidden">
      {/* Top Toolbar */}
      <div className="px-3.5 py-2.5 border-b border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-cyan-300">{structure.formula}</span>
          <span className="text-white/50">•</span>
          <span className="text-white/80 font-medium">{structure.molecularShape}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setYaw(0);
              setPitch(0);
            }}
            className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 text-[11px] cursor-pointer"
          >
            Front
          </button>
          <button
            type="button"
            onClick={() => {
              setYaw(0);
              setPitch(1.42);
            }}
            className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 text-[11px] cursor-pointer"
          >
            Top
          </button>
          <button
            type="button"
            onClick={() => {
              setYaw(0.55);
              setPitch(0.28);
              setZoom(1.0);
            }}
            className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 text-[11px] inline-flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className={`relative w-full ${heightClass}`}>
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-full touch-none cursor-grab active:cursor-grabbing block"
        />

        {/* Element Color Legend Overlay */}
        <div className="absolute top-2.5 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          {uniqueElements.map((el) => (
            <span
              key={el.symbol}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-white/85"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: el.color }}
              />
              {el.symbol}
            </span>
          ))}
        </div>

        {/* Drag Hint */}
        <div className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-md bg-black/60 text-[10px] text-white/50 pointer-events-none">
          {is2DFallback ? '2D Orthographic Projection' : 'Drag to orbit 3D'}
        </div>
      </div>

      {/* Bottom Interactive Toggles */}
      <div className="px-3.5 py-2.5 border-t border-white/10 bg-white/[0.02] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          {structure.lonePairs.length > 0 && (
            <button
              type="button"
              onClick={() => setShowLonePairs((v) => !v)}
              className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 cursor-pointer transition-colors ${
                showLonePairs
                  ? 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              Lone Pairs ({structure.lonePairs.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowDipoles((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 cursor-pointer transition-colors ${
              showDipoles
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            <Eye className="w-3 h-3" />
            Bond Dipoles
          </button>
          <button
            type="button"
            onClick={() => setSpaceFill((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 cursor-pointer transition-colors ${
              spaceFill
                ? 'bg-violet-500/20 border-violet-400/40 text-violet-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            <Maximize2 className="w-3 h-3" />
            {spaceFill ? 'Space-Fill' : 'Ball & Stick'}
          </button>
          <button
            type="button"
            onClick={() => setIs2DFallback((v) => !v)}
            className={`px-2.5 py-1 rounded-lg border inline-flex items-center gap-1 cursor-pointer transition-colors ${
              is2DFallback
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            <Layers className="w-3 h-3" />
            {is2DFallback ? '2D View' : '3D View'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/50">Zoom</span>
          <input
            type="range"
            min={0.65}
            max={1.55}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="w-20 accent-amber-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
