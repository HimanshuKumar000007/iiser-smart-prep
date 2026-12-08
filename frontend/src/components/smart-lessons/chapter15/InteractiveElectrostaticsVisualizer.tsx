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
  Spline
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';

export type ElectrostaticsSimMode =
  | 'charge_explorer'
  | 'conductors_insulators'
  | 'coulomb_law'
  | 'multiple_charges_forces'
  | 'electric_field_explorer'
  | 'field_lines_gallery'
  | 'electric_flux_explorer'
  | 'electric_dipole'
  | 'dipole_torque_energy'
  | 'continuous_distributions'
  | 'gauss_law_symmetry'
  | 'infinite_line_charge'
  | 'infinite_plane_sheet'
  | 'spherical_distributions';

interface SimModeInfo {
  id: ElectrostaticsSimMode;
  label: string;
  category: string;
  badge: string;
  summary: string;
}

const SIM_MODES: SimModeInfo[] = [
  {
    id: 'charge_explorer',
    label: '1. Charge Quantization & Transfer',
    category: 'Electric Charge',
    badge: 'Q = ±Ne',
    summary: 'Add or remove electrons to observe discrete charge quantization and submicroscopic mass changes.'
  },
  {
    id: 'conductors_insulators',
    label: '2. Conductors vs Insulators in Field',
    category: 'Materials',
    badge: 'E_in = 0 vs Polarization',
    summary: 'Free electrons redistribute in a conductor to cancel the internal field, whereas dielectric atoms polarize.'
  },
  {
    id: 'coulomb_law',
    label: '3. Coulomb Law & Dielectric Media',
    category: 'Coulomb Force',
    badge: 'F = k_e |q1 q2| / (K r²)',
    summary: 'Adjust point charges, separation distance r, and medium dielectric constant K with Newton 3rd law vectors.'
  },
  {
    id: 'multiple_charges_forces',
    label: '4. Vector Superposition of Forces',
    category: 'Superposition',
    badge: 'F_net = Σ F_i',
    summary: 'Analyze orthogonal components (Fx, Fy) and net resultant force vector on a test charge.'
  },
  {
    id: 'electric_field_explorer',
    label: '5. Electric Field Vector Mapping',
    category: 'Electric Field',
    badge: 'E = k_e q / r²',
    summary: 'Probe electric field vectors across 2D space around positive and negative source charges.'
  },
  {
    id: 'field_lines_gallery',
    label: '6. Electric Field Lines Gallery',
    category: 'Field Lines',
    badge: 'Streamlines & Null Points',
    summary: 'Explore non-intersecting field line patterns for isolated charges, dipoles, like charges, and parallel plates.'
  },
  {
    id: 'electric_flux_explorer',
    label: '7. Electric Flux & Surface Orientation',
    category: 'Electric Flux',
    badge: 'Φ = E · A = EA cos θ',
    summary: 'Rotate a planar surface relative to electric field lines to observe positive, zero, and negative flux.'
  },
  {
    id: 'electric_dipole',
    label: '8. Electric Dipole Field Profiles',
    category: 'Dipole',
    badge: 'E_axial ≈ 2 E_eq (1/r³)',
    summary: 'Compare exact and far-field axial and equatorial fields, verifying the exact 2:1 ratio and 1/r³ falloff.'
  },
  {
    id: 'dipole_torque_energy',
    label: '9. Dipole in External Field & SHM',
    category: 'Dipole Dynamics',
    badge: 'τ = p × E, U = -p · E',
    summary: 'Inspect torque, potential energy, stable (0°) and unstable (180°) equilibria, and small-angle oscillation frequency.'
  },
  {
    id: 'continuous_distributions',
    label: '10. Charged Ring & Disk Axial Fields',
    category: 'Continuous Charge',
    badge: 'Ring Peak at x = R/√2',
    summary: 'Plot axial electric fields for circular rings and disks, displaying the critical peak at x = R/√2.'
  },
  {
    id: 'gauss_law_symmetry',
    label: '11. Gauss Law & Enclosed Charge',
    category: 'Gauss Law',
    badge: '∮ E · dA = Q_enc / ε₀',
    summary: 'Verify that external charges contribute zero net flux, while internal charges determine total closed flux.'
  },
  {
    id: 'infinite_line_charge',
    label: '12. Infinite Line Charge (1/r)',
    category: 'Gauss Applications',
    badge: 'E = λ / (2πε₀r)',
    summary: 'Cylindrical Gaussian surface around infinite wire showing zero end-cap flux and 1/r radial decay.'
  },
  {
    id: 'infinite_plane_sheet',
    label: '13. Infinite Non-Conducting Sheet',
    category: 'Gauss Applications',
    badge: 'E = σ / (2ε₀) = Const',
    summary: 'Gaussian pillbox through infinite sheet demonstrating distance-independent uniform electric field.'
  },
  {
    id: 'spherical_distributions',
    label: '14. Spherical Shell vs Solid Sphere',
    category: 'Gauss Applications',
    badge: 'E_in = 0 vs E_in ∝ r',
    summary: 'Compare radial field curves: hollow shell step jump vs solid dielectric sphere continuous linear profile.'
  }
];

export const InteractiveElectrostaticsVisualizer: React.FC = () => {
  const [mode, setMode] = useState<ElectrostaticsSimMode>('coulomb_law');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Common constants
  const k_e = 8.98755e9; // N·m²/C²
  const eps_0 = 8.8541878e-12; // F/m
  const elem_e = 1.602176634e-19; // C
  const mass_e = 9.1093837e-31; // kg

  // 1. Charge Explorer state
  const [electronExcess, setElectronExcess] = useState<number>(15);

  // 2. Conductors vs Insulators
  const [materialType, setMaterialType] = useState<'conductor' | 'dielectric'>('conductor');
  const [extFieldStrength, setExtFieldStrength] = useState<number>(500); // V/m
  const [dielectricK, setDielectricK] = useState<number>(4);

  // 3. Coulomb Law state
  const [q1, setQ1] = useState<number>(4); // μC
  const [q2, setQ2] = useState<number>(-6); // μC
  const [coulombDist, setCoulombDist] = useState<number>(0.2); // m
  const [coulombMediumK, setCoulombMediumK] = useState<number>(1.0); // 1 = vacuum, 80 = water

  // 4. Multiple Charges state
  const [qA, setQA] = useState<number>(5); // μC at (-0.2, 0)
  const [qB, setQB] = useState<number>(-5); // μC at (+0.2, 0)
  const [testQ, setTestQ] = useState<number>(1); // μC at (x, y)
  const [testPosX, setTestPosX] = useState<number>(0.0);
  const [testPosY, setTestPosY] = useState<number>(0.15);

  // 5. Electric Field Explorer
  const [sourceCharge, setSourceCharge] = useState<number>(5); // nC
  const [fieldProbeDist, setFieldProbeDist] = useState<number>(0.25); // m
  const [fieldProbeAngle, setFieldProbeAngle] = useState<number>(45); // deg

  // 6. Field Lines Gallery
  const [fieldLinePreset, setFieldLinePreset] = useState<'single_pos' | 'single_neg' | 'dipole' | 'like_charges' | 'parallel_plates'>('dipole');

  // 7. Electric Flux state
  const [fluxFieldE, setFluxFieldE] = useState<number>(400); // N/C
  const [fluxAreaA, setFluxAreaA] = useState<number>(0.25); // m²
  const [fluxAngleTheta, setFluxAngleTheta] = useState<number>(30); // deg with normal

  // 8. Electric Dipole state
  const [dipoleQ, setDipoleQ] = useState<number>(2); // μC
  const [dipoleSep2a, setDipoleSep2a] = useState<number>(4); // mm
  const [dipoleDistR, setDipoleDistR] = useState<number>(0.2); // m

  // 9. Dipole in External Field
  const [dipoleFieldE, setDipoleFieldE] = useState<number>(50000); // N/C
  const [dipoleAngleDeg, setDipoleAngleDeg] = useState<number>(45); // deg
  const [dipoleMomentP, setDipoleMomentP] = useState<number>(4e-10); // C·m
  const [dipoleInertiaI, setDipoleInertiaI] = useState<number>(2e-6); // kg·m²

  // 10. Continuous Distributions
  const [ringRadiusR, setRingRadiusR] = useState<number>(0.1); // m (10 cm)
  const [ringTotalQ, setRingTotalQ] = useState<number>(10); // μC
  const [ringProbeX, setRingProbeX] = useState<number>(0.0707); // m

  // 11. Gauss Law Symmetry
  const [gaussGeometry, setGaussGeometry] = useState<'sphere' | 'cylinder' | 'cube'>('sphere');
  const [chargeInside, setChargeInside] = useState<number>(12); // nC
  const [chargeOutside, setChargeOutside] = useState<number>(25); // nC

  // 12. Infinite Line Charge
  const [lineLambda, setLineLambda] = useState<number>(5); // μC/m
  const [lineRadiusR, setLineRadiusR] = useState<number>(0.15); // m

  // 13. Infinite Plane Sheet
  const [sheetSigma, setSheetSigma] = useState<number>(17.7); // nC/m²
  const [sheetDistanceZ, setSheetDistanceZ] = useState<number>(0.2); // m

  // 14. Spherical Distributions
  const [sphereRadiusR, setSphereRadiusR] = useState<number>(0.2); // m
  const [sphereTotalQ, setSphereTotalQ] = useState<number>(8); // μC
  const [sphereProbeR, setSphereProbeR] = useState<number>(0.15); // m

  // Animation frame
  const animTimeRef = useRef<number>(0);
  useEffect(() => {
    let animId: number;
    const renderLoop = () => {
      if (isPlaying) {
        animTimeRef.current += 0.03;
      }
      drawCanvas();
      animId = requestAnimationFrame(renderLoop);
    };
    animId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(animId);
  });

  const activeModeInfo = useMemo(() => {
    return SIM_MODES.find((m) => m.id === mode) || SIM_MODES[0];
  }, [mode]);

  // Canvas Drawing Routine
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#050816');
    bgGrad.addColorStop(1, '#090d24');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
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

    const t = animTimeRef.current;
    const cx = w / 2;
    const cy = h / 2;

    switch (mode) {
      case 'charge_explorer': {
        // Draw atom / sphere receiving electrons
        ctx.save();
        const sphereR = 60;
        ctx.fillStyle = electronExcess >= 0 ? '#1e3a8a' : '#831843';
        ctx.beginPath();
        ctx.arc(cx, cy, sphereR, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = electronExcess >= 0 ? '#60a5fa' : '#f43f5e';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          electronExcess === 0
            ? 'Neutral Body'
            : electronExcess > 0
            ? `-${electronExcess}e Excess`
            : `+${Math.abs(electronExcess)}e Deficit`,
          cx,
          cy - 10
        );

        ctx.font = '12px Inter, sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(`Q = ${(electronExcess * -elem_e * 1e18).toFixed(2)} aC`, cx, cy + 15);

        // Orbiting / surface electrons
        const count = Math.min(Math.abs(electronExcess), 24);
        for (let i = 0; i < count; i++) {
          const angle = (2 * Math.PI * i) / count + t * 0.5;
          const orbitR = sphereR + 25 + Math.sin(t * 2 + i) * 5;
          const ex = cx + orbitR * Math.cos(angle);
          const ey = cy + orbitR * Math.sin(angle);

          ctx.beginPath();
          ctx.arc(ex, ey, 6, 0, 2 * Math.PI);
          ctx.fillStyle = electronExcess > 0 ? '#38bdf8' : '#fb7185';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 9px monospace';
          ctx.fillText(electronExcess > 0 ? 'e⁻' : 'p⁺', ex, ey + 3);
        }
        ctx.restore();
        break;
      }

      case 'conductors_insulators': {
        // Side-by-side or chosen material slab in external field
        ctx.save();
        // External field lines (pointing left to right)
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
        ctx.lineWidth = 2;
        for (let y = 50; y < h - 40; y += 40) {
          ctx.beginPath();
          ctx.moveTo(30, y);
          ctx.lineTo(w - 30, y);
          ctx.stroke();
          // Arrowhead
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath();
          ctx.moveTo(w - 30, y);
          ctx.lineTo(w - 40, y - 4);
          ctx.lineTo(w - 40, y + 4);
          ctx.fill();
        }

        // Material block
        const slabW = 200;
        const slabH = 180;
        const sx = cx - slabW / 2;
        const sy = cy - slabH / 2;

        ctx.fillStyle = materialType === 'conductor' ? 'rgba(30, 41, 59, 0.95)' : 'rgba(49, 46, 129, 0.85)';
        ctx.strokeStyle = materialType === 'conductor' ? '#38bdf8' : '#a855f7';
        ctx.lineWidth = 3;
        ctx.fillRect(sx, sy, slabW, slabH);
        ctx.strokeRect(sx, sy, slabW, slabH);

        // Surface charge redistribution
        if (materialType === 'conductor') {
          // Negative induced on left face, positive on right face
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 14px monospace';
          ctx.textAlign = 'center';
          for (let y = sy + 25; y < sy + slabH; y += 30) {
            ctx.fillText('-', sx + 15, y);
            ctx.fillText('+', sx + slabW - 15, y);
          }

          // Interior net field is zero
          ctx.fillStyle = '#4ade80';
          ctx.font = 'bold 18px Inter, sans-serif';
          ctx.fillText('E_inside = 0', cx, cy - 10);
          ctx.font = '12px Inter, sans-serif';
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('Electrostatic Shielding Active', cx, cy + 15);
        } else {
          // Dielectric: bound polarized dipoles aligned
          for (let px = sx + 35; px < sx + slabW - 20; px += 45) {
            for (let py = sy + 30; py < sy + slabH - 15; py += 35) {
              ctx.strokeStyle = '#c084fc';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(px - 10, py, 6, 0, 2 * Math.PI);
              ctx.fillStyle = '#38bdf8';
              ctx.fill();
              ctx.stroke();

              ctx.beginPath();
              ctx.arc(px + 10, py, 6, 0, 2 * Math.PI);
              ctx.fillStyle = '#f43f5e';
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = '#ffffff';
              ctx.font = 'bold 8px monospace';
              ctx.fillText('-', px - 10, py + 3);
              ctx.fillText('+', px + 10, py + 3);
            }
          }
          ctx.fillStyle = '#e9d5ff';
          ctx.font = 'bold 15px Inter, sans-serif';
          ctx.textAlign = 'center';
          const eIn = (extFieldStrength / dielectricK).toFixed(0);
          ctx.fillText(`E_net = E₀ / K = ${eIn} V/m`, cx, cy + slabH / 2 + 25);
        }
        ctx.restore();
        break;
      }

      case 'coulomb_law': {
        // Two point charges with vector arrows
        ctx.save();
        const sepPx = Math.max(120, Math.min(360, coulombDist * 1000));
        const c1x = cx - sepPx / 2;
        const c2x = cx + sepPx / 2;
        const qY = cy;

        // Force calculation
        const forceMag = (k_e * Math.abs(q1 * 1e-6) * Math.abs(q2 * 1e-6)) / (coulombMediumK * (coulombDist * coulombDist));
        const isRepulsive = (q1 > 0 && q2 > 0) || (q1 < 0 && q2 < 0);

        // Connecting dashed line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(c1x, qY);
        ctx.lineTo(c2x, qY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Force vector on q1
        const fLen = Math.min(100, Math.max(25, Math.log10(forceMag + 1) * 25));
        const dir1 = isRepulsive ? -1 : 1;
        const f1End = c1x + dir1 * fLen;

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(c1x, qY);
        ctx.lineTo(f1End, qY);
        ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(f1End, qY);
        ctx.lineTo(f1End - dir1 * 10, qY - 6);
        ctx.lineTo(f1End - dir1 * 10, qY + 6);
        ctx.fill();

        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('F₁₂', f1End, qY - 12);

        // Force vector on q2
        const dir2 = isRepulsive ? 1 : -1;
        const f2End = c2x + dir2 * fLen;

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(c2x, qY);
        ctx.lineTo(f2End, qY);
        ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(f2End, qY);
        ctx.lineTo(f2End - dir2 * 10, qY - 6);
        ctx.lineTo(f2End - dir2 * 10, qY + 6);
        ctx.fill();

        ctx.fillText('F₂₁ = -F₁₂', f2End, qY - 12);

        // Draw Charge 1
        ctx.beginPath();
        ctx.arc(c1x, qY, 22, 0, 2 * Math.PI);
        ctx.fillStyle = q1 >= 0 ? '#ef4444' : '#3b82f6';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillText(q1 >= 0 ? `+${q1}μC` : `${q1}μC`, c1x, qY + 4);

        // Draw Charge 2
        ctx.beginPath();
        ctx.arc(c2x, qY, 22, 0, 2 * Math.PI);
        ctx.fillStyle = q2 >= 0 ? '#ef4444' : '#3b82f6';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillText(q2 >= 0 ? `+${q2}μC` : `${q2}μC`, c2x, qY + 4);

        // Distance marker
        ctx.fillStyle = '#94a3b8';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText(`r = ${(coulombDist * 100).toFixed(1)} cm`, cx, qY + 25);
        ctx.fillText(`F = ${forceMag.toFixed(2)} N (${isRepulsive ? 'Repulsion' : 'Attraction'})`, cx, qY + 45);
        ctx.restore();
        break;
      }

      case 'multiple_charges_forces': {
        // 3 Charges: qA at (-d, 0), qB at (+d, 0), testQ at (testPosX, testPosY)
        ctx.save();
        const scale = 500; // px per m
        const ax = cx - 0.2 * scale;
        const ay = cy + 60;
        const bx = cx + 0.2 * scale;
        const by = cy + 60;
        const tx = cx + testPosX * scale;
        const ty = cy - testPosY * scale;

        // Connecting lines to test charge
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(tx, ty);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.setLineDash([]);

        // Source Charges A & B
        ctx.beginPath();
        ctx.arc(ax, ay, 18, 0, 2 * Math.PI);
        ctx.fillStyle = qA >= 0 ? '#ef4444' : '#3b82f6';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`qA: ${qA}μC`, ax, ay + 30);

        ctx.beginPath();
        ctx.arc(bx, by, 18, 0, 2 * Math.PI);
        ctx.fillStyle = qB >= 0 ? '#ef4444' : '#3b82f6';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`qB: ${qB}μC`, bx, by + 30);

        // Force from A on Test Q
        const dxA = (tx - ax) / scale;
        const dyA = (ay - ty) / scale;
        const rA = Math.sqrt(dxA * dxA + dyA * dyA);
        const fA_mag = (k_e * Math.abs(qA * 1e-6) * Math.abs(testQ * 1e-6)) / (rA * rA);
        const sgnA = qA * testQ > 0 ? 1 : -1;
        const fAx = sgnA * fA_mag * (dxA / rA);
        const fAy = sgnA * fA_mag * (dyA / rA);

        // Force from B on Test Q
        const dxB = (tx - bx) / scale;
        const dyB = (by - ty) / scale;
        const rB = Math.sqrt(dxB * dxB + dyB * dyB);
        const fB_mag = (k_e * Math.abs(qB * 1e-6) * Math.abs(testQ * 1e-6)) / (rB * rB);
        const sgnB = qB * testQ > 0 ? 1 : -1;
        const fBx = sgnB * fB_mag * (dxB / rB);
        const fBy = sgnB * fB_mag * (dyB / rB);

        // Net resultant force
        const fNetX = fAx + fBx;
        const fNetY = fAy + fBy;
        const fNet_mag = Math.sqrt(fNetX * fNetX + fNetY * fNetY);

        // Draw component vector FA
        const vScale = 0.8;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx + fAx * vScale, ty - fAy * vScale);
        ctx.stroke();

        // Draw component vector FB
        ctx.strokeStyle = '#a855f7';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx + fBx * vScale, ty - fBy * vScale);
        ctx.stroke();

        // Draw Net Resultant Vector (Golden Orange)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx + fNetX * vScale, ty - fNetY * vScale);
        ctx.stroke();

        // Test charge circle
        ctx.beginPath();
        ctx.arc(tx, ty, 14, 0, 2 * Math.PI);
        ctx.fillStyle = '#10b981';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(`q₀: +${testQ}μC`, tx, ty - 22);

        // Metrics display
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillText(`F_net = ${fNet_mag.toFixed(1)} N`, tx + 40, ty);
        ctx.restore();
        break;
      }

      case 'field_lines_gallery': {
        // Field line streamlines
        ctx.save();
        if (fieldLinePreset === 'dipole') {
          const d = 80;
          const px = cx - d;
          const mx = cx + d;

          // Draw charges
          ctx.beginPath();
          ctx.arc(px, cy, 14, 0, 2 * Math.PI);
          ctx.fillStyle = '#ef4444';
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('+q', px, cy + 4);

          ctx.beginPath();
          ctx.arc(mx, cy, 14, 0, 2 * Math.PI);
          ctx.fillStyle = '#3b82f6';
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.fillText('-q', mx, cy + 4);

          // Dipole curved field lines
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
          ctx.lineWidth = 1.5;

          for (let angle = 15; angle <= 165; angle += 25) {
            const rad = (angle * Math.PI) / 180;
            ctx.beginPath();
            ctx.moveTo(px, cy);
            const ctrlY = cy - Math.sin(rad) * 160;
            ctx.bezierCurveTo(px + Math.cos(rad) * 40, ctrlY, mx - Math.cos(rad) * 40, ctrlY, mx, cy);
            ctx.stroke();

            // Bottom symmetric lines
            ctx.beginPath();
            ctx.moveTo(px, cy);
            const ctrlYB = cy + Math.sin(rad) * 160;
            ctx.bezierCurveTo(px + Math.cos(rad) * 40, ctrlYB, mx - Math.cos(rad) * 40, ctrlYB, mx, cy);
            ctx.stroke();
          }

          // Central straight line
          ctx.beginPath();
          ctx.moveTo(px, cy);
          ctx.lineTo(mx, cy);
          ctx.stroke();
        } else if (fieldLinePreset === 'like_charges') {
          const d = 80;
          const p1x = cx - d;
          const p2x = cx + d;

          ctx.beginPath();
          ctx.arc(p1x, cy, 14, 0, 2 * Math.PI);
          ctx.fillStyle = '#ef4444';
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('+q', p1x, cy + 4);

          ctx.beginPath();
          ctx.arc(p2x, cy, 14, 0, 2 * Math.PI);
          ctx.fillStyle = '#ef4444';
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.fillText('+q', p2x, cy + 4);

          // Neutral point at center
          ctx.beginPath();
          ctx.arc(cx, cy, 5, 0, 2 * Math.PI);
          ctx.fillStyle = '#fbbf24';
          ctx.fill();
          ctx.font = '11px Inter, sans-serif';
          ctx.fillText('Neutral Point (E = 0)', cx, cy - 12);

          // Repelled curved lines
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
          ctx.lineWidth = 1.5;
          for (let angle = 20; angle < 180; angle += 35) {
            const rad = (angle * Math.PI) / 180;
            // Left charge lines
            ctx.beginPath();
            ctx.moveTo(p1x, cy);
            ctx.quadraticCurveTo(cx - 15, cy - Math.sin(rad) * 180, p1x - Math.cos(rad) * 140, cy - Math.sin(rad) * 140);
            ctx.stroke();

            // Right charge lines
            ctx.beginPath();
            ctx.moveTo(p2x, cy);
            ctx.quadraticCurveTo(cx + 15, cy - Math.sin(rad) * 180, p2x + Math.cos(rad) * 140, cy - Math.sin(rad) * 140);
            ctx.stroke();
          }
        } else if (fieldLinePreset === 'parallel_plates') {
          // Parallel plate uniform field with fringe lines
          const plateH = 160;
          const plateSep = 140;
          const lx = cx - plateSep / 2;
          const rx = cx + plateSep / 2;

          // Plates
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(lx - 8, cy - plateH / 2, 8, plateH);
          ctx.fillStyle = '#3b82f6';
          ctx.fillRect(rx, cy - plateH / 2, 8, plateH);

          // Uniform lines between plates
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          for (let y = cy - plateH / 2 + 15; y <= cy + plateH / 2 - 15; y += 22) {
            ctx.beginPath();
            ctx.moveTo(lx, y);
            ctx.lineTo(rx, y);
            ctx.stroke();

            // Arrow
            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.moveTo(cx + 10, y);
            ctx.lineTo(cx, y - 4);
            ctx.lineTo(cx, y + 4);
            ctx.fill();
          }

          // Edge fringing
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
          ctx.beginPath();
          ctx.arc(cx, cy - plateH / 2, plateSep / 2, Math.PI, 0);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy + plateH / 2, plateSep / 2, 0, Math.PI);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 13px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('+σ Plate', lx - 25, cy - plateH / 2 - 10);
          ctx.fillText('-σ Plate', rx + 25, cy - plateH / 2 - 10);
          ctx.fillStyle = '#fbbf24';
          ctx.fillText('E = σ / ε₀ (Uniform Interior)', cx, cy + plateH / 2 + 30);
        } else {
          // Monopole radial lines
          const isPos = fieldLinePreset === 'single_pos';
          ctx.beginPath();
          ctx.arc(cx, cy, 18, 0, 2 * Math.PI);
          ctx.fillStyle = isPos ? '#ef4444' : '#3b82f6';
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 12px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(isPos ? '+q' : '-q', cx, cy + 4);

          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          const numLines = 16;
          for (let i = 0; i < numLines; i++) {
            const angle = (2 * Math.PI * i) / numLines;
            const r1 = 25;
            const r2 = 140;
            const x1 = cx + r1 * Math.cos(angle);
            const y1 = cy + r1 * Math.sin(angle);
            const x2 = cx + r2 * Math.cos(angle);
            const y2 = cy + r2 * Math.sin(angle);

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();

            // Arrow direction
            const midR = isPos ? r2 - 20 : r1 + 35;
            const mx = cx + midR * Math.cos(angle);
            const my = cy + midR * Math.sin(angle);
            const sgn = isPos ? 1 : -1;

            ctx.fillStyle = '#f59e0b';
            ctx.beginPath();
            ctx.moveTo(mx + sgn * 6 * Math.cos(angle), my + sgn * 6 * Math.sin(angle));
            ctx.lineTo(mx - sgn * 6 * Math.sin(angle), my + sgn * 6 * Math.cos(angle));
            ctx.lineTo(mx + sgn * 6 * Math.sin(angle), my - sgn * 6 * Math.cos(angle));
            ctx.fill();
          }
        }
        ctx.restore();
        break;
      }

      case 'electric_flux_explorer': {
        // Tilted surface in uniform field lines
        ctx.save();
        // Uniform field lines (horizontal)
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 2;
        for (let y = 60; y < h - 40; y += 35) {
          ctx.beginPath();
          ctx.moveTo(50, y);
          ctx.lineTo(w - 50, y);
          ctx.stroke();
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(w - 50, y);
          ctx.lineTo(w - 60, y - 4);
          ctx.lineTo(w - 60, y + 4);
          ctx.fill();
        }

        // Tilted planar surface (represented as tilted rectangle in projection)
        const radTheta = (fluxAngleTheta * Math.PI) / 180;
        const plateLen = 140;
        const tiltAngle = radTheta + Math.PI / 2; // normal is at radTheta

        const x1 = cx - (plateLen / 2) * Math.cos(tiltAngle);
        const y1 = cy - (plateLen / 2) * Math.sin(tiltAngle);
        const x2 = cx + (plateLen / 2) * Math.cos(tiltAngle);
        const y2 = cy + (plateLen / 2) * Math.sin(tiltAngle);

        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Normal Vector n̂ (at angle radTheta)
        const normLen = 80;
        const nxEnd = cx + normLen * Math.cos(radTheta);
        const nyEnd = cy + normLen * Math.sin(radTheta);

        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nxEnd, nyEnd);
        ctx.stroke();

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(nxEnd, nyEnd, 5, 0, 2 * Math.PI);
        ctx.fill();

        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillText('n̂ (Area Vector)', nxEnd + 10, nyEnd);

        // Flux metric
        const fluxVal = fluxFieldE * fluxAreaA * Math.cos(radTheta);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 15px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`θ = ${fluxAngleTheta}° (Angle between E⃗ and n̂)`, cx, cy + 90);
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.fillText(`Φ = E · A = EA cos θ = ${fluxVal.toFixed(2)} N·m²/C`, cx, cy + 115);
        ctx.restore();
        break;
      }

      case 'dipole_torque_energy': {
        // Dipole with angle θ in uniform horizontal field
        ctx.save();
        // External field lines
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
        ctx.lineWidth = 1.5;
        for (let y = 50; y < h - 40; y += 45) {
          ctx.beginPath();
          ctx.moveTo(40, y);
          ctx.lineTo(w - 40, y);
          ctx.stroke();
        }

        const thetaRad = (dipoleAngleDeg * Math.PI) / 180;
        const armL = 75;
        const posEndX = cx + armL * Math.cos(thetaRad);
        const posEndY = cy - armL * Math.sin(thetaRad);
        const negEndX = cx - armL * Math.cos(thetaRad);
        const negEndY = cy + armL * Math.sin(thetaRad);

        // Dipole rod
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(negEndX, negEndY);
        ctx.lineTo(posEndX, posEndY);
        ctx.stroke();

        // Negative charge
        ctx.beginPath();
        ctx.arc(negEndX, negEndY, 14, 0, 2 * Math.PI);
        ctx.fillStyle = '#3b82f6';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('-q', negEndX, negEndY + 4);

        // Positive charge
        ctx.beginPath();
        ctx.arc(posEndX, posEndY, 14, 0, 2 * Math.PI);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.fillText('+q', posEndX, posEndY + 4);

        // Dipole moment vector p⃗ (pointing - to +)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + (armL + 25) * Math.cos(thetaRad), cy - (armL + 25) * Math.sin(thetaRad));
        ctx.stroke();

        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillText('p⃗ (Moment)', cx + (armL + 35) * Math.cos(thetaRad), cy - (armL + 35) * Math.sin(thetaRad));

        // Torque calculation
        const torqueVal = dipoleMomentP * dipoleFieldE * Math.sin(thetaRad);
        const potEnergyVal = -dipoleMomentP * dipoleFieldE * Math.cos(thetaRad);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Orientation θ = ${dipoleAngleDeg}°`, cx, cy + 95);
        ctx.fillStyle = '#fbbf24';
        ctx.fillText(`Torque τ = pE sin θ = ${(torqueVal * 1e6).toFixed(2)} μN·m`, cx, cy + 115);
        ctx.fillStyle = potEnergyVal < 0 ? '#34d399' : '#f87171';
        ctx.fillText(`Potential Energy U = -pE cos θ = ${(potEnergyVal * 1e6).toFixed(2)} μJ`, cx, cy + 135);

        if (dipoleAngleDeg === 0) {
          ctx.fillStyle = '#10b981';
          ctx.fillText('★ STABLE EQUILIBRIUM (Minimum U = -pE)', cx, cy + 155);
        } else if (dipoleAngleDeg === 180) {
          ctx.fillStyle = '#ef4444';
          ctx.fillText('⚠ UNSTABLE EQUILIBRIUM (Maximum U = +pE)', cx, cy + 155);
        }
        ctx.restore();
        break;
      }

      case 'continuous_distributions': {
        // Charged Ring axial profile plot
        ctx.save();
        const originX = 70;
        const originY = cy + 50;
        const plotW = w - 140;
        const plotH = 150;

        // Axes
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX + plotW, originY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX, originY - plotH);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Electric Field E_x(x)', originX + 5, originY - plotH + 10);
        ctx.fillText('Axial Distance x', originX + plotW - 80, originY + 18);

        // Curve: Ex(x) = k_e Q x / (x² + R²)^(3/2)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();

        const xMaxPhysical = ringRadiusR * 3;
        for (let i = 0; i <= plotW; i++) {
          const xVal = (i / plotW) * xMaxPhysical;
          const denom = Math.pow(xVal * xVal + ringRadiusR * ringRadiusR, 1.5);
          const eVal = denom > 0 ? (k_e * ringTotalQ * 1e-6 * xVal) / denom : 0;
          const eNorm = eVal / ((k_e * ringTotalQ * 1e-6 * (ringRadiusR / Math.SQRT2)) / Math.pow(1.5 * ringRadiusR * ringRadiusR, 1.5));
          const yPx = originY - eNorm * (plotH * 0.85);

          if (i === 0) ctx.moveTo(originX + i, yPx);
          else ctx.lineTo(originX + i, yPx);
        }
        ctx.stroke();

        // Mark Maximum: x = R / √2
        const xMaxPx = originX + (ringRadiusR / Math.SQRT2 / xMaxPhysical) * plotW;
        const yMaxPx = originY - plotH * 0.85;

        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(xMaxPx, yMaxPx, 5, 0, 2 * Math.PI);
        ctx.fill();

        ctx.strokeStyle = '#ef4444';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(xMaxPx, originY);
        ctx.lineTo(xMaxPx, yMaxPx);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Peak: x = R / √2 ≈ 0.707 R', xMaxPx, yMaxPx - 10);
        ctx.restore();
        break;
      }

      case 'spherical_distributions': {
        // Spherical shell (step) vs solid sphere (linear + 1/r²)
        ctx.save();
        const originX = 70;
        const originY = cy + 50;
        const plotW = w - 140;
        const plotH = 150;

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX + plotW, originY);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX, originY - plotH);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Electric Field E(r)', originX + 5, originY - plotH + 10);
        ctx.fillText('Radial Distance r', originX + plotW - 90, originY + 18);

        const rMax = sphereRadiusR * 3;
        const rSurfPx = originX + (sphereRadiusR / rMax) * plotW;

        // Thin Spherical Shell curve (Cyan)
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(rSurfPx, originY); // 0 inside
        ctx.stroke();

        // Discontinuous Jump at R
        ctx.strokeStyle = '#38bdf8';
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(rSurfPx, originY);
        ctx.lineTo(rSurfPx, originY - plotH * 0.8);
        ctx.stroke();
        ctx.setLineDash([]);

        // Shell 1/r² outside
        ctx.beginPath();
        for (let x = rSurfPx; x <= originX + plotW; x++) {
          const rVal = ((x - originX) / plotW) * rMax;
          const eNorm = (sphereRadiusR * sphereRadiusR) / (rVal * rVal);
          const yPx = originY - eNorm * (plotH * 0.8);
          if (x === rSurfPx) ctx.moveTo(x, yPx);
          else ctx.lineTo(x, yPx);
        }
        ctx.stroke();

        // Uniform Solid Sphere curve (Amber)
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(rSurfPx, originY - plotH * 0.8); // Linear rise
        for (let x = rSurfPx; x <= originX + plotW; x++) {
          const rVal = ((x - originX) / plotW) * rMax;
          const eNorm = (sphereRadiusR * sphereRadiusR) / (rVal * rVal);
          const yPx = originY - eNorm * (plotH * 0.8);
          ctx.lineTo(x, yPx);
        }
        ctx.stroke();

        // Surface boundary marker
        ctx.strokeStyle = '#64748b';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(rSurfPx, originY);
        ctx.lineTo(rSurfPx, originY - plotH);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('r = R (Surface)', rSurfPx, originY + 18);

        // Legend
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('■ Thin Shell: E=0 inside, Discontinuous Step', cx, cy - 80);
        ctx.fillStyle = '#f59e0b';
        ctx.fillText('■ Solid Sphere: E ∝ r inside, Continuous at R', cx, cy - 60);
        ctx.restore();
        break;
      }

      default: {
        // General fallback placeholder
        ctx.fillStyle = '#f59e0b';
        ctx.font = 'bold 18px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Electrostatics Lab: ${activeModeInfo.label}`, cx, cy - 10);
        ctx.fillStyle = '#94a3b8';
        ctx.font = '13px Inter, sans-serif';
        ctx.fillText(activeModeInfo.summary, cx, cy + 20);
        break;
      }
    }
  };

  return (
    <div className="w-full bg-[#050816] border border-amber-500/30 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-5">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-amber-400 uppercase">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Interactive Electrostatics Laboratory</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-0.5">{activeModeInfo.label}</h3>
          <p className="text-xs text-slate-400 mt-1">{activeModeInfo.summary}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Animate'}</span>
          </button>
        </div>
      </div>

      {/* Mode Selector Pill Strip */}
      <div className="overflow-x-auto no-scrollbar pb-1">
        <div className="flex items-center gap-2 min-w-max">
          {SIM_MODES.map((m) => {
            const isActive = m.id === mode;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span>{m.label}</span>
                <span className="text-[10px] opacity-60 font-mono">[{m.badge}]</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Canvas Display View */}
      <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-[#030611] flex items-center justify-center">
        <canvas ref={canvasRef} width={800} height={320} className="w-full h-auto max-h-[340px] block" />
      </div>

      {/* Dynamic Controls per Mode */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-4">
        {mode === 'charge_explorer' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-slate-300">
              <span>Excess / Deficit Electrons (N): <strong>{electronExcess}</strong></span>
              <span className="font-mono text-amber-300">
                Q = {(electronExcess * -elem_e * 1e18).toFixed(3)} aC (10⁻¹⁸ C)
              </span>
            </div>
            <input
              type="range"
              min="-25"
              max="25"
              step="1"
              value={electronExcess}
              onChange={(e) => setElectronExcess(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>-25e (Deficit, Positive)</span>
              <span>0 (Neutral)</span>
              <span>+25e (Excess, Negative)</span>
            </div>
          </div>
        )}

        {mode === 'conductors_insulators' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Material State</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setMaterialType('conductor')}
                  className={`flex-1 py-1.5 rounded-lg border font-semibold ${
                    materialType === 'conductor'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  Conductor (Metal)
                </button>
                <button
                  onClick={() => setMaterialType('dielectric')}
                  className={`flex-1 py-1.5 rounded-lg border font-semibold ${
                    materialType === 'dielectric'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-slate-800 text-slate-400 border-slate-700'
                  }`}
                >
                  Dielectric Insulator
                </button>
              </div>
            </div>

            {materialType === 'dielectric' && (
              <div>
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Dielectric Constant (K): <strong>{dielectricK}</strong></span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="80"
                  step="1"
                  value={dielectricK}
                  onChange={(e) => setDielectricK(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            )}
          </div>
        )}

        {mode === 'coulomb_law' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Charge q₁: <strong>{q1} μC</strong></span>
              </div>
              <input
                type="range"
                min="-10"
                max="10"
                step="1"
                value={q1}
                onChange={(e) => setQ1(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Charge q₂: <strong>{q2} μC</strong></span>
              </div>
              <input
                type="range"
                min="-10"
                max="10"
                step="1"
                value={q2}
                onChange={(e) => setQ2(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Distance r: <strong>{(coulombDist * 100).toFixed(0)} cm</strong></span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.5"
                step="0.01"
                value={coulombDist}
                onChange={(e) => setCoulombDist(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>
        )}

        {mode === 'field_lines_gallery' && (
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: 'single_pos', label: 'Single +q' },
              { id: 'single_neg', label: 'Single -q' },
              { id: 'dipole', label: 'Dipole (+q, -q)' },
              { id: 'like_charges', label: 'Like Charges (+q, +q)' },
              { id: 'parallel_plates', label: 'Parallel Plates (±σ)' }
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => setFieldLinePreset(p.id as any)}
                className={`px-3 py-1.5 rounded-lg border font-medium ${
                  fieldLinePreset === p.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        {mode === 'electric_flux_explorer' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Angle θ with Normal: <strong>{fluxAngleTheta}°</strong></span>
              </div>
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={fluxAngleTheta}
                onChange={(e) => setFluxAngleTheta(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>0° (Max Φ)</span>
                <span>90° (Zero Φ)</span>
                <span>180° (-Max Φ)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Electric Field E: <strong>{fluxFieldE} N/C</strong></span>
              </div>
              <input
                type="range"
                min="100"
                max="1000"
                step="50"
                value={fluxFieldE}
                onChange={(e) => setFluxFieldE(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>
        )}

        {mode === 'dipole_torque_energy' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs text-slate-300">
              <span>Dipole Angle θ: <strong>{dipoleAngleDeg}°</strong></span>
              <div className="flex gap-2">
                <button
                  onClick={() => setDipoleAngleDeg(0)}
                  className="px-2 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-400"
                >
                  Set Stable (0°)
                </button>
                <button
                  onClick={() => setDipoleAngleDeg(90)}
                  className="px-2 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-400"
                >
                  Max Torque (90°)
                </button>
                <button
                  onClick={() => setDipoleAngleDeg(180)}
                  className="px-2 py-0.5 rounded text-[10px] bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-400"
                >
                  Set Unstable (180°)
                </button>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={dipoleAngleDeg}
              onChange={(e) => setDipoleAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        )}

        {mode === 'continuous_distributions' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Ring Radius R: <strong>{(ringRadiusR * 100).toFixed(0)} cm</strong></span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.25"
                step="0.01"
                value={ringRadiusR}
                onChange={(e) => setRingRadiusR(parseFloat(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Total Charge Q: <strong>{ringTotalQ} μC</strong></span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={ringTotalQ}
                onChange={(e) => setRingTotalQ(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
