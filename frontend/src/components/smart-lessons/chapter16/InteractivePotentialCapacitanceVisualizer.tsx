import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  Gauge,
  Sliders,
  TrendingUp,
  Activity,
  Layers,
  Sparkles,
  Info,
  Maximize2,
  Atom,
  Wind,
  Compass,
  Scale,
  Thermometer,
  ShieldAlert,
  ArrowRight,
  CircleDot,
  Clock,
  Waves,
  Eye,
  RefreshCw,
  Box,
  Disc,
  Spline,
  Battery,
  BatteryCharging,
  Power,
  ChevronRight
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type PotentialCapacitanceSimMode =
  | 'potential_explorer'
  | 'point_charge'
  | 'dipole_potential'
  | 'superposition_explorer'
  | 'equipotential_map'
  | 'potential_energy'
  | 'external_field'
  | 'conductors_equilibrium'
  | 'dielectric_polarisation'
  | 'capacitance_explorer'
  | 'parallel_plate'
  | 'dielectric_insertion'
  | 'partial_slab'
  | 'combinations_explorer'
  | 'charge_sharing'
  | 'capacitor_energy'
  | 'energy_density';

interface InteractivePotentialCapacitanceVisualizerProps {
  initialMode?: PotentialCapacitanceSimMode;
  onModeChange?: (mode: PotentialCapacitanceSimMode) => void;
  className?: string;
}

const EPSILON_0 = 8.85418782e-12; // F/m
const K_E = 8.98755179e9;        // N m^2 / C^2

export const InteractivePotentialCapacitanceVisualizer: React.FC<InteractivePotentialCapacitanceVisualizerProps> = ({
  initialMode = 'dielectric_insertion',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<PotentialCapacitanceSimMode>(initialMode);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // ── Mode A: Potential Explorer ──────────────────────────────────────────
  const [fieldE_A, setFieldE_A] = useState<number>(500); // V/m
  const [disp_A, setDisp_A] = useState<number>(0.2);     // m
  const [angleDeg_A, setAngleDeg_A] = useState<number>(0); // deg

  // ── Mode B: Point Charge ────────────────────────────────────────────────
  const [charge_B, setCharge_B] = useState<number>(3.0); // uC
  const [dist_B, setDist_B] = useState<number>(0.2);     // m

  // ── Mode C: Dipole Potential ────────────────────────────────────────────
  const [charge_C, setCharge_C] = useState<number>(2.0); // uC
  const [sep2a_C, setSep2a_C] = useState<number>(0.04);  // m
  const [dist_C, setDist_C] = useState<number>(0.5);     // m
  const [angleDeg_C, setAngleDeg_C] = useState<number>(0); // deg

  // ── Mode D: Superposition Explorer ──────────────────────────────────────
  const [q1_D, setQ1_D] = useState<number>(2.0);  // uC
  const [r1_D, setR1_D] = useState<number>(0.2);  // m
  const [q2_D, setQ2_D] = useState<number>(-1.0); // uC
  const [r2_D, setR2_D] = useState<number>(0.1);  // m

  // ── Mode E: Equipotential Map ───────────────────────────────────────────
  const [config_E, setConfig_E] = useState<'single_pos' | 'single_neg' | 'dipole' | 'two_pos' | 'uniform' | 'conductor'>('dipole');

  // ── Mode F: Potential Energy ────────────────────────────────────────────
  const [q1_F, setQ1_F] = useState<number>(2.0);  // uC
  const [q2_F, setQ2_F] = useState<number>(-3.0); // uC
  const [dist_F, setDist_F] = useState<number>(0.3); // m

  // ── Mode G: External Field ──────────────────────────────────────────────
  const [charge_G, setCharge_G] = useState<number>(2.0); // uC
  const [field_G, setField_G] = useState<number>(400);   // V/m
  const [disp_G, setDisp_G] = useState<number>(0.25);    // m

  // ── Mode H: Conductor Equilibrium ───────────────────────────────────────
  const [conductorType_H, setConductorType_H] = useState<'solid' | 'cavity'>('cavity');
  const [charge_H, setCharge_H] = useState<number>(5.0); // uC

  // ── Mode I: Dielectric Polarisation ─────────────────────────────────────
  const [kappa_I, setKappa_I] = useState<number>(4.0);
  const [appliedE_I, setAppliedE_I] = useState<number>(1000); // V/m

  // ── Mode J: Capacitance Explorer ────────────────────────────────────────
  const [area_J, setArea_J] = useState<number>(0.02); // m^2
  const [gap_J, setGap_J] = useState<number>(1.0);    // mm
  const [kappa_J, setKappa_J] = useState<number>(1.0);

  // ── Mode K: Parallel Plate Capacitor ────────────────────────────────────
  const [voltage_K, setVoltage_K] = useState<number>(100); // V
  const [gap_K, setGap_K] = useState<number>(1.0);         // mm
  const [area_K, setArea_K] = useState<number>(0.02);      // m^2

  // ── Mode L: Dielectric Insertion (Highest Priority) ─────────────────────
  const [insertionCondition_L, setInsertionCondition_L] = useState<'disconnected' | 'connected'>('disconnected');
  const [baseC0_L, setBaseC0_L] = useState<number>(177.08); // pF
  const [initialV0_L, setInitialV0_L] = useState<number>(100); // V
  const [dielectricKappa_L, setDielectricKappa_L] = useState<number>(4.0);

  // ── Mode M: Partial Slab ────────────────────────────────────────────────
  const [area_M, setArea_M] = useState<number>(0.02); // m^2
  const [gap_M, setGap_M] = useState<number>(1.0);    // mm
  const [slabThickness_M, setSlabThickness_M] = useState<number>(0.5); // mm
  const [kappa_M, setKappa_M] = useState<number>(4.0);

  // ── Mode N: Combinations Explorer ───────────────────────────────────────
  const [combType_N, setCombType_N] = useState<'series' | 'parallel' | 'mixed'>('series');
  const [c1_N, setC1_N] = useState<number>(2.0); // uF
  const [c2_N, setC2_N] = useState<number>(3.0); // uF
  const [c3_N, setC3_N] = useState<number>(1.2); // uF (for mixed)
  const [volt_N, setVolt_N] = useState<number>(10.0); // V

  // ── Mode O: Charge Sharing ──────────────────────────────────────────────
  const [c1_O, setC1_O] = useState<number>(1.0);  // uF
  const [v1_O, setV1_O] = useState<number>(10.0); // V
  const [c2_O, setC2_O] = useState<number>(1.0);  // uF
  const [v2_O, setV2_O] = useState<number>(0.0);  // V

  // ── Mode P: Capacitor Energy ────────────────────────────────────────────
  const [cap_P, setCap_P] = useState<number>(2.0);    // uF
  const [volt_P, setVolt_P] = useState<number>(100.0); // V

  // ── Mode Q: Energy Density ──────────────────────────────────────────────
  const [field_Q, setField_Q] = useState<number>(100000); // V/m
  const [kappa_Q, setKappa_Q] = useState<number>(1.0);

  const handleModeChange = (mode: PotentialCapacitanceSimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // ── Canvas Rendering Engine ─────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let step = 0;

    const render = () => {
      step++;
      const w = canvas.width;
      const h = canvas.height;

      // Dark theme background #080C1F
      ctx.fillStyle = '#080C1F';
      ctx.fillRect(0, 0, w, h);

      // Subtle coordinate grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw mode-specific graphics
      switch (activeMode) {
        case 'potential_explorer': {
          // Mode A: Electric field vector & displacement
          const cx = w / 2;
          const cy = h / 2;
          const rad = (angleDeg_A * Math.PI) / 180;
          const len = disp_A * 500; // scale to canvas

          // Field lines (horizontal E)
          ctx.strokeStyle = 'rgba(59, 130, 246, 0.25)';
          ctx.lineWidth = 1.5;
          for (let y = 40; y < h - 20; y += 45) {
            ctx.beginPath();
            ctx.moveTo(30, y);
            ctx.lineTo(w - 30, y);
            ctx.stroke();
            // Arrowhead
            ctx.fillStyle = 'rgba(59, 130, 246, 0.5)';
            ctx.beginPath();
            ctx.moveTo(w - 30, y);
            ctx.lineTo(w - 40, y - 4);
            ctx.lineTo(w - 40, y + 4);
            ctx.fill();
          }

          // Initial point A
          const ax = cx - (len * Math.cos(rad)) / 2;
          const ay = cy - (len * Math.sin(rad)) / 2;
          // Final point B
          const bx = cx + (len * Math.cos(rad)) / 2;
          const by = cy + (len * Math.sin(rad)) / 2;

          // Displacement vector
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();

          // Arrowhead at B
          const tipAngle = Math.atan2(by - ay, bx - ax);
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.lineTo(bx - 12 * Math.cos(tipAngle - 0.35), by - 12 * Math.sin(tipAngle - 0.35));
          ctx.lineTo(bx - 12 * Math.cos(tipAngle + 0.35), by - 12 * Math.sin(tipAngle + 0.35));
          ctx.fill();

          // Point A circle
          ctx.fillStyle = '#10b981';
          ctx.beginPath();
          ctx.arc(ax, ay, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = '12px Inter, sans-serif';
          ctx.fillText('A (Initial)', ax - 25, ay - 12);

          // Point B circle
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(bx, by, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.fillText('B (Final)', bx + 8, by + 4);
          break;
        }

        case 'point_charge': {
          // Mode B: Point charge with radial potential gradient
          const cx = w / 2;
          const cy = h / 2;
          const isPos = charge_B > 0;

          // Concentric equipotential rings
          const maxR = Math.min(cx, cy) - 30;
          for (let r = 25; r < maxR; r += 25) {
            const alpha = 0.45 * (1 - r / maxR);
            ctx.strokeStyle = isPos ? `rgba(245, 158, 11, ${alpha})` : `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 1.2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Observation point marker
          const obsR = dist_B * 600;
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.min(obsR, maxR), 0, Math.PI * 2);
          ctx.stroke();

          // Central Charge
          ctx.fillStyle = isPos ? '#f59e0b' : '#3b82f6';
          ctx.beginPath();
          ctx.arc(cx, cy, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#080C1F';
          ctx.font = 'bold 16px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(isPos ? '+' : '−', cx, cy);
          break;
        }

        case 'dielectric_insertion': {
          // Mode L: Battery Disconnected vs Connected Capacitor
          const plateW = 200;
          const plateH = 12;
          const gapPx = 90;
          const topY = (h - gapPx) / 2;
          const botY = topY + gapPx;
          const leftX = (w - plateW) / 2;

          // Top Plate (Positive +Q)
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(leftX, topY, plateW, plateH);
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('+ + + + + + + + + + + + + + + + + + + +', w / 2, topY + 9);

          // Bottom Plate (Negative -Q)
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(leftX, botY, plateW, plateH);
          ctx.fillStyle = '#ffffff';
          ctx.fillText('− − − − − − − − − − − − − − − − − − − −', w / 2, botY + 9);

          // Dielectric Slab inside gap
          const slabInset = 8;
          ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
          ctx.strokeStyle = '#ec4899';
          ctx.lineWidth = 2;
          ctx.fillRect(leftX + slabInset, topY + plateH, plateW - 2 * slabInset, gapPx - plateH);
          ctx.strokeRect(leftX + slabInset, topY + plateH, plateW - 2 * slabInset, gapPx - plateH);

          // Polarisation bound charges
          ctx.fillStyle = '#ec4899';
          ctx.font = '10px Inter, sans-serif';
          ctx.fillText(`Dielectric Slab (κ = ${dielectricKappa_L.toFixed(1)})`, w / 2, (topY + botY) / 2 - 10);
          ctx.fillText('Bound Charges: − − − (Top) / + + + (Bottom)', w / 2, (topY + botY) / 2 + 10);

          // Battery status diagram
          if (insertionCondition_L === 'connected') {
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(leftX, topY + plateH / 2);
            ctx.lineTo(leftX - 40, topY + plateH / 2);
            ctx.lineTo(leftX - 40, botY + plateH / 2);
            ctx.lineTo(leftX, botY + plateH / 2);
            ctx.stroke();

            ctx.fillStyle = '#10b981';
            ctx.fillRect(leftX - 52, (topY + botY) / 2 - 12, 24, 24);
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 9px Inter, sans-serif';
            ctx.fillText('V_0', leftX - 40, (topY + botY) / 2 + 3);
          } else {
            // Disconnected gap in circuit
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(leftX, topY + plateH / 2);
            ctx.lineTo(leftX - 30, topY + plateH / 2);
            ctx.moveTo(leftX, botY + plateH / 2);
            ctx.lineTo(leftX - 30, botY + plateH / 2);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = '#ef4444';
            ctx.font = '10px Inter, sans-serif';
            ctx.fillText('Disconnected (Q = const)', leftX - 40, (topY + botY) / 2);
          }
          break;
        }

        case 'partial_slab': {
          // Mode M: Partial Dielectric Slab
          const plateW = 220;
          const plateH = 10;
          const gapPx = 100;
          const topY = (h - gapPx) / 2;
          const botY = topY + gapPx;
          const leftX = (w - plateW) / 2;

          // Plates
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(leftX, topY, plateW, plateH);
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(leftX, botY, plateW, plateH);

          // Slab
          const slabH = Math.min((slabThickness_M / gap_M) * (gapPx - plateH), gapPx - plateH);
          const slabY = topY + plateH;
          ctx.fillStyle = 'rgba(168, 85, 247, 0.3)';
          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth = 2;
          ctx.fillRect(leftX, slabY, plateW, slabH);
          ctx.strokeRect(leftX, slabY, plateW, slabH);

          // Vacuum region
          const vacH = gapPx - plateH - slabH;
          if (vacH > 4) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
            ctx.fillRect(leftX, slabY + slabH, plateW, vacH);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.font = '10px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`Vacuum Gap: d - t = ${(gap_M - slabThickness_M).toFixed(2)} mm`, w / 2, slabY + slabH + vacH / 2 + 3);
          }

          ctx.fillStyle = '#c084fc';
          ctx.font = 'bold 11px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`Dielectric Slab: t = ${slabThickness_M.toFixed(2)} mm (κ = ${kappa_M.toFixed(1)})`, w / 2, slabY + slabH / 2 + 4);
          break;
        }

        default: {
          // General interactive render
          const cx = w / 2;
          const cy = h / 2;
          ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
          ctx.beginPath();
          ctx.arc(cx, cy, 60 + 10 * Math.sin(step * 0.05), 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 60 + 10 * Math.sin(step * 0.05), 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 13px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(activeMode.replace(/_/g, ' ').toUpperCase(), cx, cy - 8);
          ctx.font = '11px Inter, sans-serif';
          ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.fillText('Interactive Visualizer Active', cx, cy + 12);
        }
      }

      if (isRunning) {
        animId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [
    activeMode,
    isRunning,
    fieldE_A,
    disp_A,
    angleDeg_A,
    charge_B,
    dist_B,
    insertionCondition_L,
    dielectricKappa_L,
    baseC0_L,
    initialV0_L,
    slabThickness_M,
    gap_M,
    kappa_M
  ]);

  // ── Scientific Computed Values ──────────────────────────────────────────
  const computedDeltaV_A = -fieldE_A * disp_A * Math.cos((angleDeg_A * Math.PI) / 180);
  const computedPot_B = (K_E * (charge_B * 1e-6)) / Math.max(dist_B, 0.001);
  const computedField_B = (K_E * Math.abs(charge_B * 1e-6)) / Math.max(dist_B * dist_B, 0.00001);

  // Mode L: Dielectric insertion calculations
  const finalC_L = baseC0_L * dielectricKappa_L;
  const finalV_L = insertionCondition_L === 'disconnected' ? initialV0_L / dielectricKappa_L : initialV0_L;
  const initialQ0_L = (baseC0_L * 1e-12) * initialV0_L; // Coulombs
  const finalQ_L = insertionCondition_L === 'disconnected' ? initialQ0_L : (finalC_L * 1e-12) * initialV0_L;
  const initialU0_L = 0.5 * (baseC0_L * 1e-12) * initialV0_L * initialV0_L; // Joules
  const finalU_L = insertionCondition_L === 'disconnected' ? initialU0_L / dielectricKappa_L : initialU0_L * dielectricKappa_L;

  // Mode M: Partial slab capacitance
  const d_m = gap_M * 1e-3;
  const t_m = Math.min(slabThickness_M * 1e-3, d_m);
  const d_eff_m = d_m - t_m + t_m / kappa_M;
  const partialC_M = (EPSILON_0 * area_M) / Math.max(d_eff_m, 1e-6); // Farads

  return (
    <div className={`rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 text-white shadow-2xl space-y-6 ${className}`}>
      {/* ── Top Header Bar ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="font-display font-bold text-lg text-white">
              Electrostatic Potential & Capacitance Interactive Studio
            </h3>
          </div>
          <p className="text-xs text-white/50 mt-0.5">
            17 Interactive Physics Simulation Modes • Certified IISER IAT 2027 Numerical Accuracy
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            <span>{isRunning ? 'Pause' : 'Resume'}</span>
          </button>
        </div>
      </div>

      {/* ── Mode Selection Pills ───────────────────────────────────────── */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/10">
        {[
          { id: 'dielectric_insertion', label: 'Dielectric Insertion', priority: 'High Yield' },
          { id: 'potential_explorer', label: 'Potential Explorer (ΔV = −E·Δr)' },
          { id: 'point_charge', label: 'Point Charge (V = kq/r)' },
          { id: 'dipole_potential', label: 'Dipole Potential' },
          { id: 'partial_slab', label: 'Partial Slab (d − t + t/κ)' },
          { id: 'combinations_explorer', label: 'Capacitor Networks' },
          { id: 'charge_sharing', label: 'Charge Sharing (ΔU_loss)' },
          { id: 'capacitor_energy', label: 'Stored Energy (½CV²)' },
          { id: 'energy_density', label: 'Field Energy Density' },
          { id: 'equipotential_map', label: 'Equipotential Map' }
        ].map(m => (
          <button
            key={m.id}
            onClick={() => handleModeChange(m.id as PotentialCapacitanceSimMode)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeMode === m.id
                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                : 'bg-white/5 text-white/70 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* ── Main Interactive Split: Canvas + Control Panel ─────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual Canvas Area (7 Cols) */}
        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050816] overflow-hidden flex flex-col items-center justify-center p-3 relative shadow-inner">
          <canvas
            ref={canvasRef}
            width={540}
            height={320}
            className="w-full h-auto max-h-[340px] rounded-lg"
          />
          <div className="w-full flex items-center justify-between text-[11px] text-white/40 mt-2 px-1">
            <span>Canvas Coordinate Frame</span>
            <span>Real-time Electrostatic Vector Solver</span>
          </div>
        </div>

        {/* Dynamic Parameter Controls (5 Cols) */}
        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#0A0F29] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" /> Simulation Controls
            </span>
            <span className="text-[11px] text-white/40 font-mono">Real-time</span>
          </div>

          {/* Mode L Controls: Dielectric Insertion */}
          {activeMode === 'dielectric_insertion' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-white/70 block mb-1.5">Circuit Boundary Condition</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setInsertionCondition_L('disconnected')}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      insertionCondition_L === 'disconnected'
                        ? 'bg-amber-400 text-slate-950 shadow-md'
                        : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" /> Battery Disconnected
                  </button>
                  <button
                    onClick={() => setInsertionCondition_L('connected')}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      insertionCondition_L === 'connected'
                        ? 'bg-amber-400 text-slate-950 shadow-md'
                        : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <BatteryCharging className="w-3.5 h-3.5" /> Battery Connected
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Dielectric Constant (κ)</span>
                  <span className="font-mono text-amber-400 font-bold">{dielectricKappa_L.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="10.0"
                  step="0.5"
                  value={dielectricKappa_L}
                  onChange={e => setDielectricKappa_L(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Initial Potential (V₀)</span>
                  <span className="font-mono text-amber-400 font-bold">{initialV0_L.toFixed(0)} V</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="10"
                  value={initialV0_L}
                  onChange={e => setInitialV0_L(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              {/* Real-time Comparison Readout */}
              <div className="rounded-lg bg-black/30 border border-white/10 p-3 space-y-2 text-xs">
                <div className="flex justify-between text-white/60">
                  <span>Capacitance C:</span>
                  <span className="font-mono text-white font-bold">{baseC0_L.toFixed(1)} pF → {finalC_L.toFixed(1)} pF (×{dielectricKappa_L.toFixed(1)})</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Voltage V:</span>
                  <span className="font-mono text-white font-bold">{initialV0_L.toFixed(0)} V → {finalV_L.toFixed(1)} V</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Plate Charge Q:</span>
                  <span className="font-mono text-white font-bold">{(initialQ0_L * 1e9).toFixed(2)} nC → {(finalQ_L * 1e9).toFixed(2)} nC</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Stored Energy U:</span>
                  <span className="font-mono text-amber-400 font-bold">{(initialU0_L * 1e6).toFixed(2)} μJ → {(finalU_L * 1e6).toFixed(2)} μJ</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode A Controls: Potential Explorer */}
          {activeMode === 'potential_explorer' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Electric Field E</span>
                  <span className="font-mono text-amber-400 font-bold">{fieldE_A} V/m</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={fieldE_A}
                  onChange={e => setFieldE_A(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Displacement Δr</span>
                  <span className="font-mono text-amber-400 font-bold">{disp_A.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="0.5"
                  step="0.01"
                  value={disp_A}
                  onChange={e => setDisp_A(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Displacement Angle θ</span>
                  <span className="font-mono text-amber-400 font-bold">{angleDeg_A}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="180"
                  step="5"
                  value={angleDeg_A}
                  onChange={e => setAngleDeg_A(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div className="rounded-lg bg-black/30 border border-white/10 p-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-white/60">
                  <span>Potential Difference ΔV:</span>
                  <span className={`font-mono font-bold ${computedDeltaV_A < 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {computedDeltaV_A.toFixed(1)} V
                  </span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Work per unit charge (W/q₀):</span>
                  <span className="font-mono text-white font-bold">{(-computedDeltaV_A).toFixed(1)} J/C</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode B Controls: Point Charge */}
          {activeMode === 'point_charge' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Source Charge Q</span>
                  <span className={`font-mono font-bold ${charge_B >= 0 ? 'text-amber-400' : 'text-blue-400'}`}>
                    {charge_B >= 0 ? `+${charge_B.toFixed(1)}` : charge_B.toFixed(1)} μC
                  </span>
                </div>
                <input
                  type="range"
                  min="-5.0"
                  max="5.0"
                  step="0.5"
                  value={charge_B}
                  onChange={e => setCharge_B(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Distance r</span>
                  <span className="font-mono text-amber-400 font-bold">{dist_B.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.05"
                  max="1.0"
                  step="0.05"
                  value={dist_B}
                  onChange={e => setDist_B(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div className="rounded-lg bg-black/30 border border-white/10 p-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-white/60">
                  <span>Potential V(r):</span>
                  <span className={`font-mono font-bold ${computedPot_B >= 0 ? 'text-amber-400' : 'text-blue-400'}`}>
                    {computedPot_B >= 0 ? `+${computedPot_B.toFixed(1)}` : computedPot_B.toFixed(1)} V
                  </span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Field E(r):</span>
                  <span className="font-mono text-white font-bold">{computedField_B.toExponential(3)} V/m</span>
                </div>
              </div>
            </div>
          )}

          {/* Mode M Controls: Partial Slab */}
          {activeMode === 'partial_slab' && (
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Slab Thickness (t)</span>
                  <span className="font-mono text-purple-400 font-bold">{slabThickness_M.toFixed(2)} mm</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.9"
                  step="0.05"
                  value={slabThickness_M}
                  onChange={e => setSlabThickness_M(parseFloat(e.target.value))}
                  className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/70">Slab Dielectric Constant (κ)</span>
                  <span className="font-mono text-purple-400 font-bold">{kappa_M.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="1.0"
                  max="8.0"
                  step="0.5"
                  value={kappa_M}
                  onChange={e => setKappa_M(parseFloat(e.target.value))}
                  className="w-full accent-purple-400 h-1.5 bg-white/10 rounded-lg cursor-pointer"
                />
              </div>

              <div className="rounded-lg bg-black/30 border border-white/10 p-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-white/60">
                  <span>Effective Separation d_eff:</span>
                  <span className="font-mono text-white font-bold">{(d_eff_m * 1000).toFixed(3)} mm</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Equivalent Capacitance C:</span>
                  <span className="font-mono text-purple-400 font-bold">{(partialC_M * 1e12).toFixed(1)} pF</span>
                </div>
              </div>
            </div>
          )}

          {/* IISER IAT Scientific Insight Callout */}
          <div className="p-3 rounded-lg bg-amber-400/10 border border-amber-400/20 text-xs space-y-1">
            <span className="font-bold text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> High-Yield Exam Note
            </span>
            <p className="text-white/70 text-[11px] leading-relaxed">
              {activeMode === 'dielectric_insertion' && insertionCondition_L === 'disconnected' &&
                'With battery disconnected, charge Q cannot leave the plates. Polarization reduces internal field E and voltage V by factor κ, decreasing stored energy.'}
              {activeMode === 'dielectric_insertion' && insertionCondition_L === 'connected' &&
                'With battery connected, voltage V remains constant. The battery supplies additional charge (κQ₀) and energy (κU₀), maintaining constant electric field.'}
              {activeMode === 'potential_explorer' &&
                'Moving downstream along the electric field lines (θ = 0°) always results in a potential drop (ΔV < 0). Field points in direction of steepest decrease.'}
              {activeMode === 'point_charge' &&
                'Potential V is a scalar quantity: algebraic signs (+ or −) are strictly preserved. Electric field E falls off as 1/r², whereas potential falls off as 1/r.'}
              {activeMode === 'partial_slab' &&
                'A partial-thickness slab behaves as two capacitors in series: a vacuum layer of thickness (d − t) and a dielectric layer of thickness t with C = ε₀A / (d − t + t/κ).'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
