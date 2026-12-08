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
  ChevronRight,
  HelpCircle,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type CurrentElectricitySimMode =
  | 'current_explorer'
  | 'current_density'
  | 'ohms_law'
  | 'drift_explorer'
  | 'resistance_geometry'
  | 'ohmic_vs_non_ohmic'
  | 'resistivity_materials'
  | 'temperature_dependence'
  | 'power_calculator'
  | 'cell_internal_r'
  | 'terminal_voltage_graph'
  | 'max_power_transfer'
  | 'resistors_series_parallel'
  | 'cells_series_parallel'
  | 'kirchhoff_junction'
  | 'kirchhoff_loop'
  | 'multi_loop_solver'
  | 'wheatstone_bridge'
  | 'meter_bridge';

interface InteractiveCurrentElectricityVisualizerProps {
  initialMode?: CurrentElectricitySimMode;
  onModeChange?: (mode: CurrentElectricitySimMode) => void;
  className?: string;
}

export const InteractiveCurrentElectricityVisualizer: React.FC<InteractiveCurrentElectricityVisualizerProps> = ({
  initialMode = 'wheatstone_bridge',
  onModeChange,
  className = ''
}) => {
  const [activeMode, setActiveMode] = useState<CurrentElectricitySimMode>(initialMode);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // ── Mode A: Electric Current Explorer ─────────────────────────────────
  const [charge_A, setCharge_A] = useState<number>(20.0); // Coulombs
  const [time_A, setTime_A] = useState<number>(5.0);      // Seconds

  // ── Mode B: Charge Flow & Current Density ─────────────────────────────
  const [current_B, setCurrent_B] = useState<number>(3.0); // Amperes
  const [areaMm2_B, setAreaMm2_B] = useState<number>(1.0); // mm^2

  // ── Mode C: Ohm's Law Explorer ────────────────────────────────────────
  const [voltage_C, setVoltage_C] = useState<number>(12.0); // Volts
  const [resistance_C, setResistance_C] = useState<number>(4.0); // Ohms

  // ── Mode D: Electron Drift Explorer ───────────────────────────────────
  const [fieldE_D, setFieldE_D] = useState<number>(2.0); // V/m
  const [carrierND_D, setCarrierND_D] = useState<number>(8.5); // x 10^28 m^-3 (Cu)
  const [tauFs_D, setTauFs_D] = useState<number>(25.0); // femtoseconds (10^-15 s)

  // ── Mode E: Resistance Geometry Explorer ──────────────────────────────
  const [resRho_E, setResRho_E] = useState<number>(1.7e-8); // Ohm m (Copper)
  const [length_E, setLength_E] = useState<number>(10.0); // meters
  const [radiusMm_E, setRadiusMm_E] = useState<number>(0.5); // mm

  // ── Mode F: Ohmic vs Non-Ohmic Graphs ─────────────────────────────────
  const [device_F, setDevice_F] = useState<'ohmic' | 'bulb' | 'diode' | 'tunnel'>('ohmic');
  const [voltage_F, setVoltage_F] = useState<number>(5.0);

  // ── Mode G: Resistivity Materials Explorer ────────────────────────────
  const [matClass_G, setMatClass_G] = useState<'copper' | 'nichrome' | 'silicon' | 'glass' | 'superconductor'>('copper');

  // ── Mode H: Temperature and Resistance ────────────────────────────────
  const [r0_H, setR0_H] = useState<number>(10.0); // Ohms
  const [alpha_H, setAlpha_H] = useState<number>(0.004); // K^-1
  const [t0_H, setT0_H] = useState<number>(20.0); // deg C
  const [temp_H, setTemp_H] = useState<number>(70.0); // deg C

  // ── Mode I: Electrical Power Calculator ───────────────────────────────
  const [powerV_I, setPowerV_I] = useState<number>(12.0); // Volts
  const [powerR_I, setPowerR_I] = useState<number>(4.0);  // Ohms
  const [timeS_I, setTimeS_I] = useState<number>(120.0);  // seconds

  // ── Mode J: Cell with Internal Resistance ─────────────────────────────
  const [emf_J, setEmf_J] = useState<number>(12.0); // Volts
  const [intR_J, setIntR_J] = useState<number>(2.0);  // Ohms
  const [loadR_J, setLoadR_J] = useState<number>(6.0); // Ohms

  // ── Mode K: Terminal Voltage Graph ────────────────────────────────────
  const [emf_K, setEmf_K] = useState<number>(12.0); // Volts
  const [intR_K, setIntR_K] = useState<number>(2.0); // Ohms
  const [opCurrent_K, setOpCurrent_K] = useState<number>(1.5); // Amperes

  // ── Mode L: Maximum Power Transfer ────────────────────────────────────
  const [emf_L, setEmf_L] = useState<number>(12.0); // Volts
  const [intR_L, setIntR_L] = useState<number>(2.0); // Ohms
  const [testLoadR_L, setTestLoadR_L] = useState<number>(2.0); // Ohms

  // ── Mode M: Resistors Series & Parallel ───────────────────────────────
  const [r1_M, setR1_M] = useState<number>(2.0); // Ohms
  const [r2_M, setR2_M] = useState<number>(3.0); // Ohms
  const [srcV_M, setSrcV_M] = useState<number>(12.0); // Volts
  const [config_M, setConfig_M] = useState<'series' | 'parallel'>('parallel');

  // ── Mode N: Cells Series & Parallel ───────────────────────────────────
  const [cellCount_N, setCellCount_N] = useState<number>(2);
  const [cellEmf_N, setCellEmf_N] = useState<number>(1.5); // Volts
  const [cellR_N, setCellR_N] = useState<number>(0.5);   // Ohms
  const [loadR_N, setLoadR_N] = useState<number>(10.0);  // Ohms
  const [cellConfig_N, setCellConfig_N] = useState<'series_aligned' | 'series_opposing' | 'parallel'>('series_aligned');

  // ── Mode O: Kirchhoff Junction Explorer ───────────────────────────────
  const [i1_In_O, setI1_In_O] = useState<number>(5.0);  // A entering
  const [i2_Out_O, setI2_Out_O] = useState<number>(2.0); // A leaving
  const [i3_Out_O, setI3_Out_O] = useState<number>(1.5); // A leaving

  // ── Mode P: Kirchhoff Loop Explorer ───────────────────────────────────
  const [loopEmf_P, setLoopEmf_P] = useState<number>(12.0);
  const [loopR1_P, setLoopR1_P] = useState<number>(2.0);
  const [loopR2_P, setLoopR2_P] = useState<number>(4.0);
  const [traversalDir_P, setTraversalDir_P] = useState<'clockwise' | 'counter_clockwise'>('clockwise');

  // ── Mode Q: Multi-Loop Circuit Solver ─────────────────────────────────
  const [mlE1_Q, setMlE1_Q] = useState<number>(12.0); // V
  const [mlE2_Q, setMlE2_Q] = useState<number>(6.0);  // V
  const [mlR1_Q, setMlR1_Q] = useState<number>(2.0);  // Ohm
  const [mlR2_Q, setMlR2_Q] = useState<number>(4.0);  // Ohm
  const [mlR3_Q, setMlR3_Q] = useState<number>(6.0);  // Ohm (Shared)

  // ── Mode R: Wheatstone Bridge Explorer ────────────────────────────────
  const [wbR1_R, setWbR1_R] = useState<number>(100.0); // Ohms
  const [wbR2_R, setWbR2_R] = useState<number>(200.0); // Ohms
  const [wbR3_R, setWbR3_R] = useState<number>(300.0); // Ohms
  const [wbR4_R, setWbR4_R] = useState<number>(600.0); // Ohms
  const [wbVin_R, setWbVin_R] = useState<number>(10.0); // Volts

  // ── Mode S: Meter Bridge Explorer ─────────────────────────────────────
  const [mbR_S, setMbR_S] = useState<number>(2.0); // Ohms (left)
  const [mbX_S, setMbX_S] = useState<number>(3.0); // Ohms (right)

  // Handle external mode change
  const handleSelectMode = (mode: CurrentElectricitySimMode) => {
    setActiveMode(mode);
    if (onModeChange) onModeChange(mode);
  };

  // ── Animation Frame / Particle Canvas Rendering ───────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Dark background
      ctx.fillStyle = '#060A18';
      ctx.fillRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = '#1e293b22';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (activeMode === 'current_explorer' || activeMode === 'current_density' || activeMode === 'drift_explorer') {
        // Render wire cross-section with drifting electron particles
        const wireY = h / 2 - 40;
        const wireH = 80;
        const wireX = 40;
        const wireW = w - 80;

        // Wire body gradient
        const grad = ctx.createLinearGradient(0, wireY, 0, wireY + wireH);
        grad.addColorStop(0, '#1e293b88');
        grad.addColorStop(0.5, '#0f172a99');
        grad.addColorStop(1, '#1e293b88');
        ctx.fillStyle = grad;
        ctx.fillRect(wireX, wireY, wireW, wireH);

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.strokeRect(wireX, wireY, wireW, wireH);

        // Electric Field Arrow (Left to Right)
        ctx.strokeStyle = '#38bdf8';
        ctx.fillStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(wireX + 30, wireY - 15);
        ctx.lineTo(wireX + wireW - 30, wireY - 15);
        ctx.stroke();
        // Arrowhead
        ctx.beginPath();
        ctx.moveTo(wireX + wireW - 30, wireY - 15);
        ctx.lineTo(wireX + wireW - 40, wireY - 20);
        ctx.lineTo(wireX + wireW - 40, wireY - 10);
        ctx.fill();

        ctx.font = '11px monospace';
        ctx.fillText('Electric Field E -> (Conventional Current I ->)', wireX + 40, wireY - 22);

        // Particle simulation of drifting electrons (moving Right to Left)
        const particleCount = 28;
        const speed = isRunning ? 0.8 : 0;
        for (let i = 0; i < particleCount; i++) {
          const px = ((i * 37 + (w - (tick * speed * 1.5) % w)) % (wireW - 20)) + wireX + 10;
          const py = wireY + 15 + ((i * 19) % (wireH - 30));

          // Draw electron
          ctx.fillStyle = '#60a5fa';
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#050816';
          ctx.font = 'bold 8px sans-serif';
          ctx.fillText('-', px - 1.5, py + 2.5);
        }

        // Electron drift direction label
        ctx.fillStyle = '#60a5fa';
        ctx.fillText('<- Conduction Electrons Drift (v_d)', wireX + 40, wireY + wireH + 20);
      } else if (activeMode === 'ohms_law' || activeMode === 'ohmic_vs_non_ohmic') {
        // Draw coordinate axes
        const ox = 60;
        const oy = h - 40;
        const axisW = w - 100;
        const axisH = h - 80;

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + axisW, oy); // X axis (Voltage V)
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox, oy - axisH); // Y axis (Current I)
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px monospace';
        ctx.fillText('Voltage V (volts) ->', ox + axisW - 120, oy + 25);
        ctx.fillText('Current I (amperes) ^', ox - 50, oy - axisH + 15);

        // Plot curve depending on device
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        if (activeMode === 'ohms_law' || device_F === 'ohmic') {
          ctx.strokeStyle = '#f59e0b';
          const maxV = 20;
          const r = activeMode === 'ohms_law' ? resistance_C : 4.0;
          const maxI = maxV / r;
          ctx.moveTo(ox, oy);
          ctx.lineTo(ox + axisW * 0.85, oy - (maxI / 6) * axisH);
          ctx.stroke();

          // Operating point dot
          const curV = activeMode === 'ohms_law' ? voltage_C : voltage_F;
          const curI = curV / r;
          const dotX = ox + (curV / maxV) * (axisW * 0.85);
          const dotY = oy - (curI / 6) * axisH;

          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#38bdf888';
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(dotX, oy);
          ctx.lineTo(dotX, dotY);
          ctx.lineTo(ox, dotY);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (device_F === 'bulb') {
          // Heated filament bulb: curves downward on I vs V (R increases)
          ctx.strokeStyle = '#fb923c';
          ctx.moveTo(ox, oy);
          for (let vx = 0; vx <= axisW * 0.85; vx += 5) {
            const vNorm = vx / (axisW * 0.85);
            const iNorm = Math.pow(vNorm, 0.6); // sublinear current growth
            ctx.lineTo(ox + vx, oy - iNorm * (axisH * 0.8));
          }
          ctx.stroke();
        } else if (device_F === 'diode') {
          // Semiconductor Diode: exponential knee
          ctx.strokeStyle = '#34d399';
          ctx.moveTo(ox, oy);
          for (let vx = 0; vx <= axisW * 0.85; vx += 5) {
            const vVal = (vx / (axisW * 0.85)) * 1.5;
            let iNorm = 0;
            if (vVal > 0.6) {
              iNorm = Math.min(1.0, Math.exp((vVal - 0.6) * 5) * 0.05);
            }
            ctx.lineTo(ox + vx, oy - iNorm * (axisH * 0.85));
          }
          ctx.stroke();
        } else if (device_F === 'tunnel') {
          // Tunnel diode N-curve with negative dynamic resistance
          ctx.strokeStyle = '#ec4899';
          ctx.moveTo(ox, oy);
          for (let vx = 0; vx <= axisW * 0.85; vx += 5) {
            const xVal = vx / (axisW * 0.85);
            // Peak at x=0.25, valley at x=0.5, then sharp rise
            const yVal = 1.8 * xVal * Math.exp(-xVal * 4) + Math.pow(Math.max(0, xVal - 0.5), 2) * 2;
            ctx.lineTo(ox + vx, oy - Math.min(0.9, yVal) * (axisH * 0.85));
          }
          ctx.stroke();
        }
      } else if (activeMode === 'wheatstone_bridge') {
        // Draw diamond Wheatstone bridge
        const cx = w / 2;
        const cy = h / 2;
        const dw = 110;
        const dh = 70;

        const nodeA = { x: cx, y: cy - dh };      // Top (Battery +)
        const nodeC = { x: cx, y: cy + dh };      // Bottom (Battery -)
        const nodeB = { x: cx - dw, y: cy };      // Left (Midpoint B)
        const nodeD = { x: cx + dw, y: cy };      // Right (Midpoint D)

        // Draw bridge arms
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.5;

        // AB (R1)
        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeB.x, nodeB.y);
        ctx.stroke();

        // BC (R2)
        ctx.beginPath();
        ctx.moveTo(nodeB.x, nodeB.y);
        ctx.lineTo(nodeC.x, nodeC.y);
        ctx.stroke();

        // AD (R3)
        ctx.beginPath();
        ctx.moveTo(nodeA.x, nodeA.y);
        ctx.lineTo(nodeD.x, nodeD.y);
        ctx.stroke();

        // DC (R4)
        ctx.beginPath();
        ctx.moveTo(nodeD.x, nodeD.y);
        ctx.lineTo(nodeC.x, nodeC.y);
        ctx.stroke();

        // Central galvanometer branch BD
        const isBalanced = Math.abs(wbR1_R * wbR4_R - wbR2_R * wbR3_R) < 1e-3;
        ctx.strokeStyle = isBalanced ? '#10b981' : '#f43f5e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(nodeB.x, nodeB.y);
        ctx.lineTo(nodeD.x, nodeD.y);
        ctx.stroke();

        // Galvanometer meter circle
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = isBalanced ? '#10b981' : '#f43f5e';
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Galvanometer needle
        const unbalanceRatio = (wbR1_R / wbR2_R) - (wbR3_R / wbR4_R);
        const needleAngle = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, unbalanceRatio * 1.5));
        ctx.strokeStyle = isBalanced ? '#34d399' : '#fb7185';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 10);
        ctx.lineTo(cx + Math.sin(needleAngle) * 16, cy - Math.cos(needleAngle) * 16);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('G', cx - 4, cy + 17);

        // Node dots & labels
        const nodes = [
          { pt: nodeA, label: 'A (Top)' },
          { pt: nodeB, label: 'B (Left)' },
          { pt: nodeC, label: 'C (Bottom)' },
          { pt: nodeD, label: 'D (Right)' }
        ];
        nodes.forEach(n => {
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.arc(n.pt.x, n.pt.y, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#94a3b8';
          ctx.font = '10px monospace';
          ctx.fillText(n.label, n.pt.x - 15, n.pt.y + (n.pt.y < cy ? -10 : 18));
        });

        // Resistor Labels
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 11px monospace';
        ctx.fillText(`R1 = ${wbR1_R}Ω`, (nodeA.x + nodeB.x) / 2 - 40, (nodeA.y + nodeB.y) / 2);
        ctx.fillText(`R2 = ${wbR2_R}Ω`, (nodeB.x + nodeC.x) / 2 - 40, (nodeB.y + nodeC.y) / 2);
        ctx.fillText(`R3 = ${wbR3_R}Ω`, (nodeA.x + nodeD.x) / 2 + 10, (nodeA.y + nodeD.y) / 2);
        ctx.fillText(`R4 = ${wbR4_R}Ω`, (nodeD.x + nodeC.x) / 2 + 10, (nodeD.y + nodeC.y) / 2);

        // Status banner
        ctx.fillStyle = isBalanced ? '#065f46' : '#881337';
        ctx.fillRect(cx - 90, cy + dh + 20, 180, 24);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(isBalanced ? '✓ BRIDGE IS BALANCED (Ig = 0)' : '✗ UNBALANCED (Ig ≠ 0)', cx, cy + dh + 36);
        ctx.textAlign = 'left';
      } else if (activeMode === 'meter_bridge') {
        // Meter Bridge wire simulation
        const wireStartX = 50;
        const wireEndX = w - 50;
        const wireY = h / 2 + 20;
        const totalLen = wireEndX - wireStartX;

        // Wooden board
        ctx.fillStyle = '#1e1b18';
        ctx.fillRect(wireStartX - 15, wireY - 60, totalLen + 30, 110);
        ctx.strokeStyle = '#78350f';
        ctx.strokeRect(wireStartX - 15, wireY - 60, totalLen + 30, 110);

        // Resistance wire (1 meter)
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(wireStartX, wireY);
        ctx.lineTo(wireEndX, wireY);
        ctx.stroke();

        // Calculate balance point
        const balLengthCm = (mbR_S / (mbR_S + mbX_S)) * 100;
        const jockeyX = wireStartX + (balLengthCm / 100) * totalLen;

        // Jockey knife-edge contact
        ctx.strokeStyle = '#f59e0b';
        ctx.fillStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(jockeyX, wireY);
        ctx.lineTo(jockeyX - 6, wireY - 20);
        ctx.lineTo(jockeyX + 6, wireY - 20);
        ctx.closePath();
        ctx.fill();

        // Galvanometer connection to jockey
        ctx.strokeStyle = '#10b981';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(jockeyX, wireY - 20);
        ctx.lineTo(w / 2, wireY - 50);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#38bdf8';
        ctx.font = '11px monospace';
        ctx.fillText(`Balance l = ${balLengthCm.toFixed(1)} cm`, wireStartX + 10, wireY + 25);
        ctx.fillText(`(100 - l) = ${(100 - balLengthCm).toFixed(1)} cm`, wireEndX - 130, wireY + 25);

        // Resistor gaps
        ctx.fillStyle = '#fbbf24';
        ctx.fillText(`Left Gap: R = ${mbR_S}Ω`, wireStartX + 20, wireY - 35);
        ctx.fillText(`Right Gap: X = ${mbX_S}Ω`, wireEndX - 150, wireY - 35);
      } else if (activeMode === 'max_power_transfer') {
        // Curve of P_load vs R_load
        const ox = 60;
        const oy = h - 35;
        const axisW = w - 100;
        const axisH = h - 70;

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + axisW, oy);
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox, oy - axisH);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px monospace';
        ctx.fillText('Load Resistance R (Ω) ->', ox + axisW - 150, oy + 25);
        ctx.fillText('Power P_load (W) ^', ox - 50, oy - axisH + 15);

        // Draw curve: P = E^2 * R / (R + r)^2
        const pMax = (emf_L * emf_L) / (4 * intR_L);
        const maxR = intR_L * 5;

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        for (let rx = 0; rx <= axisW * 0.9; rx += 4) {
          const rVal = (rx / (axisW * 0.9)) * maxR;
          const pVal = (emf_L * emf_L * rVal) / Math.pow(rVal + intR_L, 2);
          const py = oy - (pVal / (pMax * 1.2)) * axisH;
          ctx.lineTo(ox + rx, py);
        }
        ctx.stroke();

        // Mark peak R = r
        const peakX = ox + (intR_L / maxR) * (axisW * 0.9);
        const peakY = oy - (pMax / (pMax * 1.2)) * axisH;

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(peakX, peakY, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#10b98188';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(peakX, oy);
        ctx.lineTo(peakX, peakY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`Peak at R = r = ${intR_L}Ω (P_max = ${pMax.toFixed(1)}W, η=50%)`, peakX - 80, peakY - 12);
      }

      tick++;
      if (isRunning) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    activeMode,
    isRunning,
    charge_A,
    time_A,
    current_B,
    areaMm2_B,
    voltage_C,
    resistance_C,
    fieldE_D,
    carrierND_D,
    tauFs_D,
    resRho_E,
    length_E,
    radiusMm_E,
    device_F,
    voltage_F,
    matClass_G,
    r0_H,
    alpha_H,
    t0_H,
    temp_H,
    powerV_I,
    powerR_I,
    timeS_I,
    emf_J,
    intR_J,
    loadR_J,
    emf_K,
    intR_K,
    opCurrent_K,
    emf_L,
    intR_L,
    testLoadR_L,
    r1_M,
    r2_M,
    srcV_M,
    config_M,
    cellCount_N,
    cellEmf_N,
    cellR_N,
    loadR_N,
    cellConfig_N,
    i1_In_O,
    i2_Out_O,
    i3_Out_O,
    loopEmf_P,
    loopR1_P,
    loopR2_P,
    traversalDir_P,
    mlE1_Q,
    mlE2_Q,
    mlR1_Q,
    mlR2_Q,
    mlR3_Q,
    wbR1_R,
    wbR2_R,
    wbR3_R,
    wbR4_R,
    wbVin_R,
    mbR_S,
    mbX_S
  ]);

  // ── Calculation Computations ──────────────────────────────────────────
  // Mode A
  const current_Calc_A = time_A > 0 ? charge_A / time_A : 0;
  const electrons_Calc_A = (charge_A / 1.602176634e-19);

  // Mode B
  const areaM2_B = areaMm2_B * 1e-6;
  const currentDensity_Calc_B = areaM2_B > 0 ? current_B / areaM2_B : 0;

  // Mode C
  const current_Calc_C = resistance_C > 0 ? voltage_C / resistance_C : 0;
  const conductance_Calc_C = resistance_C > 0 ? 1 / resistance_C : 0;

  // Mode D
  const e_charge = 1.602176634e-19;
  const m_e = 9.1093837e-31;
  const n_e_actual = carrierND_D * 1e28;
  const tau_actual = tauFs_D * 1e-15;
  const driftSpeed_Calc_D = (e_charge * tau_actual * fieldE_D) / m_e;
  const mobility_Calc_D = (e_charge * tau_actual) / m_e;
  const sigma_Calc_D = (n_e_actual * e_charge * e_charge * tau_actual) / m_e;
  const rho_Calc_D = sigma_Calc_D > 0 ? 1 / sigma_Calc_D : 0;

  // Mode E
  const area_Calc_E = Math.PI * Math.pow(radiusMm_E * 1e-3, 2);
  const resistance_Calc_E = area_Calc_E > 0 ? (resRho_E * length_E) / area_Calc_E : 0;

  // Mode H
  const deltaT_H = temp_H - t0_H;
  const rT_Calc_H = r0_H * (1 + alpha_H * deltaT_H);

  // Mode I
  const current_Calc_I = powerR_I > 0 ? powerV_I / powerR_I : 0;
  const power_Calc_I = powerV_I * current_Calc_I;
  const energyJ_Calc_I = power_Calc_I * timeS_I;
  const energyKWh_Calc_I = energyJ_Calc_I / 3.6e6;

  // Mode J
  const totalR_J = loadR_J + intR_J;
  const current_Calc_J = totalR_J > 0 ? emf_J / totalR_J : 0;
  const terminalV_Calc_J = current_Calc_J * loadR_J;
  const internalDrop_Calc_J = current_Calc_J * intR_J;
  const powerGen_Calc_J = emf_J * current_Calc_J;
  const powerLoad_Calc_J = Math.pow(current_Calc_J, 2) * loadR_J;
  const powerLoss_Calc_J = Math.pow(current_Calc_J, 2) * intR_J;
  const efficiency_Calc_J = powerGen_Calc_J > 0 ? (powerLoad_Calc_J / powerGen_Calc_J) * 100 : 0;

  // Mode M
  const rSeries_Calc_M = r1_M + r2_M;
  const rParallel_Calc_M = (r1_M + r2_M > 0) ? (r1_M * r2_M) / (r1_M + r2_M) : 0;
  const rEq_Calc_M = config_M === 'series' ? rSeries_Calc_M : rParallel_Calc_M;
  const iTot_Calc_M = rEq_Calc_M > 0 ? srcV_M / rEq_Calc_M : 0;

  // Mode R
  const isBalanced_R = Math.abs(wbR1_R * wbR4_R - wbR2_R * wbR3_R) < 1e-3;
  const r4_Ideal_R = wbR1_R > 0 ? (wbR2_R * wbR3_R) / wbR1_R : 0;
  const rAC_Balanced_R = (wbR1_R + wbR2_R + wbR3_R + wbR4_R > 0)
    ? ((wbR1_R + wbR2_R) * (wbR3_R + wbR4_R)) / (wbR1_R + wbR2_R + wbR3_R + wbR4_R)
    : 0;

  // Mode S
  const meterBalanceL_S = (mbR_S + mbX_S > 0) ? (mbR_S / (mbR_S + mbX_S)) * 100 : 50;

  return (
    <div className={`bg-[#080C1F] border border-amber-500/20 rounded-2xl overflow-hidden shadow-2xl ${className}`}>
      {/* Header Bar */}
      <div className="bg-slate-900/90 border-b border-slate-800 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
                19 Interactive Simulations
              </span>
              <span className="text-xs text-slate-400 font-mono">Simulations A — S</span>
            </div>
            <h3 className="text-lg font-bold text-white font-heading mt-0.5">
              Current Electricity Master Circuit & Transport Simulator
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 transition ${
              isRunning ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'Pause Flow' : 'Resume Flow'}</span>
          </button>
        </div>
      </div>

      {/* Simulator Mode Tabs Pills */}
      <div className="bg-slate-950 border-b border-slate-800/80 px-4 py-3 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {[
            { id: 'wheatstone_bridge', label: 'Sim R: Wheatstone Bridge', icon: Scale },
            { id: 'meter_bridge', label: 'Sim S: Meter Bridge', icon: Gauge },
            { id: 'drift_explorer', label: 'Sim D: Electron Drift & Drude', icon: Atom },
            { id: 'ohms_law', label: "Sim C: Ohm's Law V-I", icon: Activity },
            { id: 'cell_internal_r', label: 'Sim J: Cell & Internal r', icon: Battery },
            { id: 'max_power_transfer', label: 'Sim L: Max Power Transfer', icon: Power },
            { id: 'resistors_series_parallel', label: 'Sim M: Resistor Networks', icon: Layers },
            { id: 'cells_series_parallel', label: 'Sim N: Battery Arrays', icon: BatteryCharging },
            { id: 'kirchhoff_junction', label: 'Sim O: KCL Junction', icon: CircleDot },
            { id: 'kirchhoff_loop', label: 'Sim P: KVL Loop Rule', icon: RotateCcw },
            { id: 'current_explorer', label: 'Sim A: Current Explorer', icon: Zap },
            { id: 'current_density', label: 'Sim B: Current Density J', icon: Wind },
            { id: 'resistance_geometry', label: 'Sim E: Wire Resistance rho*L/A', icon: Box },
            { id: 'ohmic_vs_non_ohmic', label: 'Sim F: Ohmic vs Non-Ohmic', icon: TrendingUp },
            { id: 'temperature_dependence', label: 'Sim H: Thermal Resistance R(T)', icon: Thermometer },
            { id: 'power_calculator', label: 'Sim I: Joule Power & Heat', icon: Sparkles }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeMode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleSelectMode(tab.id as CurrentElectricitySimMode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium flex items-center gap-1.5 transition whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Canvas & Parameter Panel Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Canvas Display View (7 cols) */}
        <div className="lg:col-span-7 bg-slate-950 p-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="relative rounded-xl overflow-hidden border border-slate-800/80 bg-[#060A18] h-[340px] flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={540}
              height={340}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Quick Mathematical Readout Footer */}
          <div className="mt-3 bg-slate-900/60 border border-slate-800/80 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-mono text-slate-300">
              <span className="text-amber-400 font-bold">Live Status: </span>
              {activeMode === 'wheatstone_bridge' && (
                <span>
                  Ratio L: {(wbR1_R / wbR2_R).toFixed(3)} | Ratio R: {(wbR3_R / wbR4_R).toFixed(3)} |{' '}
                  <span className={isBalanced_R ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                    {isBalanced_R ? 'BALANCED (Ig = 0)' : 'UNBALANCED'}
                  </span>
                </span>
              )}
              {activeMode === 'meter_bridge' && (
                <span>
                  Balance: <span className="text-amber-400 font-bold">{meterBalanceL_S.toFixed(2)} cm</span> from left (X = {mbX_S}Ω)
                </span>
              )}
              {activeMode === 'ohms_law' && (
                <span>
                  Current: <span className="text-amber-400 font-bold">{current_Calc_C.toFixed(3)} A</span> | Conductance: {conductance_Calc_C.toFixed(3)} S
                </span>
              )}
              {activeMode === 'cell_internal_r' && (
                <span>
                  Current: <span className="text-amber-400 font-bold">{current_Calc_J.toFixed(2)} A</span> | Terminal: {terminalV_Calc_J.toFixed(2)} V | Lost: {internalDrop_Calc_J.toFixed(2)} V
                </span>
              )}
              {activeMode === 'max_power_transfer' && (
                <span>
                  Matched R=r ({intR_L}Ω) delivers{' '}
                  <span className="text-emerald-400 font-bold">{((emf_L * emf_L) / (4 * intR_L)).toFixed(2)} W</span> at 50% efficiency
                </span>
              )}
              {activeMode === 'drift_explorer' && (
                <span>
                  v_d: <span className="text-amber-400 font-bold">{(driftSpeed_Calc_D * 1e3).toFixed(3)} mm/s</span> | mu_e: {mobility_Calc_D.toFixed(3)} m^2/(Vs)
                </span>
              )}
            </div>

            <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>SI Calibrated</span>
            </div>
          </div>
        </div>

        {/* Interactive Parameter Controls (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/40 p-5 space-y-5">
          {/* Wheatstone Bridge Controls */}
          {activeMode === 'wheatstone_bridge' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Simulation R — Wheatstone Bridge</span>
                <button
                  onClick={() => {
                    setWbR1_R(100);
                    setWbR2_R(200);
                    setWbR3_R(300);
                    setWbR4_R(600);
                  }}
                  className="text-[11px] font-mono text-slate-400 hover:text-amber-300 underline"
                >
                  Balance Bridge
                </button>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Arm AB (R1):</span>
                  <span className="text-amber-400 font-bold">{wbR1_R} Ω</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={wbR1_R}
                  onChange={e => setWbR1_R(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Arm BC (R2):</span>
                  <span className="text-amber-400 font-bold">{wbR2_R} Ω</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={wbR2_R}
                  onChange={e => setWbR2_R(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Arm AD (R3):</span>
                  <span className="text-amber-400 font-bold">{wbR3_R} Ω</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={wbR3_R}
                  onChange={e => setWbR3_R(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Arm DC (R4):</span>
                  <span className="text-amber-400 font-bold">{wbR4_R} Ω</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="10"
                  value={wbR4_R}
                  onChange={e => setWbR4_R(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              {/* KaTeX Equation readout */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="text-slate-400">Balance Criterion:</div>
                <div className="text-amber-300 flex justify-center">
                  <BlockMath math="\frac{R_1}{R_2} = \frac{R_3}{R_4} \iff R_1 R_4 = R_2 R_3" />
                </div>
                <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                  Equivalent R_AC at balance:{' '}
                  <span className="text-amber-400 font-bold">{rAC_Balanced_R.toFixed(1)} Ω</span>
                </div>
              </div>
            </div>
          )}

          {/* Meter Bridge Controls */}
          {activeMode === 'meter_bridge' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Simulation S — Meter Bridge</span>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Left Standard Resistance (R):</span>
                  <span className="text-amber-400 font-bold">{mbR_S} Ω</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={mbR_S}
                  onChange={e => setMbR_S(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Right Unknown Resistance (X):</span>
                  <span className="text-amber-400 font-bold">{mbX_S} Ω</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={mbX_S}
                  onChange={e => setMbX_S(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="text-slate-400">Meter Bridge Formula:</div>
                <div className="text-amber-300 flex justify-center">
                  <BlockMath math="\frac{R}{X} = \frac{l}{100 - l} \implies X = R \frac{100 - l}{l}" />
                </div>
                <div className="text-emerald-400 text-center font-bold">
                  Null Point: l = {meterBalanceL_S.toFixed(1)} cm
                </div>
              </div>
            </div>
          )}

          {/* Ohm's Law Controls */}
          {activeMode === 'ohms_law' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Simulation C — Ohm's Law</span>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Applied Voltage (V):</span>
                  <span className="text-amber-400 font-bold">{voltage_C} V</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="24"
                  step="0.5"
                  value={voltage_C}
                  onChange={e => setVoltage_C(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Resistance (R):</span>
                  <span className="text-amber-400 font-bold">{resistance_C} Ω</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={resistance_C}
                  onChange={e => setResistance_C(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="text-slate-400">Calculated Current & Power:</div>
                <div className="text-amber-300 flex justify-center">
                  <BlockMath math={`I = \\frac{V}{R} = \\frac{${voltage_C}}{${resistance_C}} = ${current_Calc_C.toFixed(2)}\\text{ A}`} />
                </div>
                <div className="text-slate-300 text-center">
                  Power: <span className="text-amber-400 font-bold">{(voltage_C * current_Calc_C).toFixed(1)} W</span> | Conductance: <span className="text-emerald-400 font-bold">{conductance_Calc_C.toFixed(3)} S</span>
                </div>
              </div>
            </div>
          )}

          {/* Cell & Internal Resistance Controls */}
          {activeMode === 'cell_internal_r' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Simulation J — Cell & Internal Resistance</span>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Cell EMF (E):</span>
                  <span className="text-amber-400 font-bold">{emf_J} V</span>
                </div>
                <input
                  type="range"
                  min="1.5"
                  max="24"
                  step="0.5"
                  value={emf_J}
                  onChange={e => setEmf_J(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Internal Resistance (r):</span>
                  <span className="text-amber-400 font-bold">{intR_J} Ω</span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="5"
                  step="0.1"
                  value={intR_J}
                  onChange={e => setIntR_J(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>External Load (R):</span>
                  <span className="text-amber-400 font-bold">{loadR_J} Ω</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="20"
                  step="0.5"
                  value={loadR_J}
                  onChange={e => setLoadR_J(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="text-slate-400">Terminal Voltage & Efficiency:</div>
                <div className="text-amber-300 flex justify-center">
                  <BlockMath math={`V_t = \\mathcal{E} - I r = ${emf_J} - (${current_Calc_J.toFixed(2)} \\times ${intR_J}) = ${terminalV_Calc_J.toFixed(2)}\\text{ V}`} />
                </div>
                <div className="text-emerald-400 text-center font-bold">
                  Cell Efficiency: η = {efficiency_Calc_J.toFixed(1)}%
                </div>
              </div>
            </div>
          )}

          {/* Maximum Power Transfer Controls */}
          {activeMode === 'max_power_transfer' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Simulation L — Maximum Power Transfer</span>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Battery EMF (E):</span>
                  <span className="text-amber-400 font-bold">{emf_L} V</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="24"
                  step="1"
                  value={emf_L}
                  onChange={e => setEmf_L(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Internal Resistance (r):</span>
                  <span className="text-amber-400 font-bold">{intR_L} Ω</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={intR_L}
                  onChange={e => setIntR_L(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="text-slate-400">Theorem Condition:</div>
                <div className="text-amber-300 flex justify-center">
                  <BlockMath math="P_{\text{load}} \text{ is MAXIMUM when } R = r \implies P_{\max} = \frac{\mathcal{E}^2}{4r}" />
                </div>
                <div className="text-center font-mono text-[11px] text-slate-300">
                  Peak Power: <span className="text-amber-400 font-bold">{((emf_L * emf_L) / (4 * intR_L)).toFixed(1)} W</span> at η = 50%
                </div>
              </div>
            </div>
          )}

          {/* Electron Drift Controls */}
          {activeMode === 'drift_explorer' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-mono uppercase text-amber-400 font-bold">Simulation D — Electron Drift & Drude Model</span>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Electric Field (E):</span>
                  <span className="text-amber-400 font-bold">{fieldE_D} V/m</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={fieldE_D}
                  onChange={e => setFieldE_D(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Carrier Density (n_e):</span>
                  <span className="text-amber-400 font-bold">{carrierND_D} x 10^28 m^-3</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.5"
                  value={carrierND_D}
                  onChange={e => setCarrierND_D(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Relaxation Time (tau):</span>
                  <span className="text-amber-400 font-bold">{tauFs_D} fs</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="50"
                  step="1"
                  value={tauFs_D}
                  onChange={e => setTauFs_D(parseFloat(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono space-y-1.5">
                <div className="text-slate-400">Drude Drift Speed:</div>
                <div className="text-amber-300 flex justify-center">
                  <BlockMath math={`v_d = \\frac{e \\tau E}{m_e} = ${(driftSpeed_Calc_D * 1e3).toFixed(3)}\\text{ mm/s}`} />
                </div>
                <div className="text-center font-mono text-[11px] text-slate-300">
                  Resistivity rho: <span className="text-amber-400 font-bold">{rho_Calc_D.toExponential(2)} Ω m</span>
                </div>
              </div>
            </div>
          )}

          {/* High-Yield Exam Note Card */}
          <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-[11px] text-amber-200/90 leading-relaxed font-sans">
              <strong className="text-amber-300">IISER IAT Tip: </strong>
              {activeMode === 'wheatstone_bridge' &&
                'In Wheatstone bridge, product of opposite arms must match: R1*R4 = R2*R3. At balance, removing or shorting the galvanometer branch yields the exact same equivalent resistance!'}
              {activeMode === 'meter_bridge' &&
                'In meter bridge, balance point is measured from the left end corresponding to R: R/X = l / (100 - l). Keep balance near 50 cm for minimal percentage error.'}
              {activeMode === 'ohms_law' &&
                "Check graph axes carefully! On an I vs V plot, slope is 1/R (conductance). On a V vs I plot, slope is R. Steeper slope on I-V means smaller resistance."}
              {activeMode === 'cell_internal_r' &&
                'During discharge, terminal voltage is strictly less than EMF: V_t = E - Ir. During charging, terminal voltage exceeds EMF: V_t = E + Ir!'}
              {activeMode === 'max_power_transfer' &&
                'Maximum power is transferred when load resistance R equals internal resistance r (R = r). At this maximum, cell efficiency is exactly 50%.'}
              {activeMode === 'drift_explorer' &&
                'Electron drift speed is extraordinarily slow (~0.1 mm/s), while random thermal speed is ~10^5 m/s, and electric signal propagates at near the speed of light (~10^8 m/s).'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
