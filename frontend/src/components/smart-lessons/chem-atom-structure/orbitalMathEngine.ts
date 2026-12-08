// ============================================================================
// Analytic Hydrogenic Wave-Function & 3D Orbital Geometry Engine
// Real hydrogenic R_{nl}(r) * Y_{l,real}(theta, phi) in atomic units (a0 = 1)
// Supports 1s, 2s, 2p, 3s, 3p, all five 3d orbitals, and all seven 4f orbitals
// ============================================================================

export type OrbitalId =
  | '1s'
  | '2s'
  | '2px'
  | '2py'
  | '2pz'
  | '3s'
  | '3px'
  | '3py'
  | '3pz'
  | '3dxy'
  | '3dxz'
  | '3dyz'
  | '3dx2-y2'
  | '3dz2'
  | '4fz3'
  | '4fxz2'
  | '4fyz2'
  | '4fz(x2-y2)'
  | '4fxyz'
  | '4fx(x2-3y2)'
  | '4fy(3x2-y2)';

export interface OrbitalMeta {
  id: OrbitalId;
  label: string;
  n: number;
  l: number;
  subshell: 's' | 'p' | 'd' | 'f';
  mlNote: string;
  radialNodes: number;
  angularNodes: number;
  totalNodes: number;
  radialNodeRadiiA0: number[]; // for Z = 1 (scales as 1/Z)
  angularNodeDesc: string;
  angularNodeType: 'none' | 'plane_x' | 'plane_y' | 'plane_z' | 'xy_planes' | 'xz_planes' | 'yz_planes' | 'x2y2_planes' | 'dz2_cones' | 'f_complex';
  rMaxPlotA0: number; // recommended radial plotting range at Z=1
  formulaLabel: string;
}

export const ORBITAL_CATALOG: OrbitalMeta[] = [
  { id: '1s', label: '1s', n: 1, l: 0, subshell: 's', mlNote: 'm_l = 0', radialNodes: 0, angularNodes: 0, totalNodes: 0, radialNodeRadiiA0: [], angularNodeDesc: 'None (spherically symmetric)', angularNodeType: 'none', rMaxPlotA0: 8, formulaLabel: '(1/√π)(Z/a₀)^(3/2) e^(−Zr/a₀)' },
  { id: '2s', label: '2s', n: 2, l: 0, subshell: 's', mlNote: 'm_l = 0', radialNodes: 1, angularNodes: 0, totalNodes: 1, radialNodeRadiiA0: [2], angularNodeDesc: 'None (spherical nodal shell at r = 2a₀/Z)', angularNodeType: 'none', rMaxPlotA0: 14, formulaLabel: '(1/4√(2π))(Z/a₀)^(3/2) (2 − Zr/a₀) e^(−Zr/2a₀)' },
  { id: '2px', label: '2px', n: 2, l: 1, subshell: 'p', mlNote: 'real linear comb. of m_l = ±1', radialNodes: 0, angularNodes: 1, totalNodes: 1, radialNodeRadiiA0: [], angularNodeDesc: 'yz-plane (x = 0)', angularNodeType: 'plane_x', rMaxPlotA0: 14, formulaLabel: 'R₂₁(r) · √(3/4π) sinθ cosφ' },
  { id: '2py', label: '2py', n: 2, l: 1, subshell: 'p', mlNote: 'real linear comb. of m_l = ±1', radialNodes: 0, angularNodes: 1, totalNodes: 1, radialNodeRadiiA0: [], angularNodeDesc: 'xz-plane (y = 0)', angularNodeType: 'plane_y', rMaxPlotA0: 14, formulaLabel: 'R₂₁(r) · √(3/4π) sinθ sinφ' },
  { id: '2pz', label: '2pz', n: 2, l: 1, subshell: 'p', mlNote: 'm_l = 0 eigenstate', radialNodes: 0, angularNodes: 1, totalNodes: 1, radialNodeRadiiA0: [], angularNodeDesc: 'xy-plane (z = 0)', angularNodeType: 'plane_z', rMaxPlotA0: 14, formulaLabel: 'R₂₁(r) · √(3/4π) cosθ' },
  { id: '3s', label: '3s', n: 3, l: 0, subshell: 's', mlNote: 'm_l = 0', radialNodes: 2, angularNodes: 0, totalNodes: 2, radialNodeRadiiA0: [6 - 2 * Math.sqrt(3), 6 + 2 * Math.sqrt(3)], angularNodeDesc: 'None (2 spherical radial nodes)', angularNodeType: 'none', rMaxPlotA0: 24, formulaLabel: 'R₃₀(r) · 1/√(4π), nodes at (3 ± √3)·2a₀/Z' },
  { id: '3px', label: '3px', n: 3, l: 1, subshell: 'p', mlNote: 'real linear comb. of m_l = ±1', radialNodes: 1, angularNodes: 1, totalNodes: 2, radialNodeRadiiA0: [6], angularNodeDesc: 'yz-plane (x = 0) + spherical radial node at r = 6a₀/Z', angularNodeType: 'plane_x', rMaxPlotA0: 24, formulaLabel: 'R₃₁(r) · √(3/4π) sinθ cosφ' },
  { id: '3py', label: '3py', n: 3, l: 1, subshell: 'p', mlNote: 'real linear comb. of m_l = ±1', radialNodes: 1, angularNodes: 1, totalNodes: 2, radialNodeRadiiA0: [6], angularNodeDesc: 'xz-plane (y = 0) + spherical radial node at r = 6a₀/Z', angularNodeType: 'plane_y', rMaxPlotA0: 24, formulaLabel: 'R₃₁(r) · √(3/4π) sinθ sinφ' },
  { id: '3pz', label: '3pz', n: 3, l: 1, subshell: 'p', mlNote: 'm_l = 0 eigenstate', radialNodes: 1, angularNodes: 1, totalNodes: 2, radialNodeRadiiA0: [6], angularNodeDesc: 'xy-plane (z = 0) + spherical radial node at r = 6a₀/Z', angularNodeType: 'plane_z', rMaxPlotA0: 24, formulaLabel: 'R₃₁(r) · √(3/4π) cosθ' },
  { id: '3dxy', label: '3dxy', n: 3, l: 2, subshell: 'd', mlNote: 'real linear comb. of m_l = ±2', radialNodes: 0, angularNodes: 2, totalNodes: 2, radialNodeRadiiA0: [], angularNodeDesc: 'Two planes: x = 0 and y = 0', angularNodeType: 'xy_planes', rMaxPlotA0: 24, formulaLabel: 'R₃₂(r) · √(15/4π) sin²θ sinφ cosφ' },
  { id: '3dxz', label: '3dxz', n: 3, l: 2, subshell: 'd', mlNote: 'real linear comb. of m_l = ±1', radialNodes: 0, angularNodes: 2, totalNodes: 2, radialNodeRadiiA0: [], angularNodeDesc: 'Two planes: x = 0 and z = 0', angularNodeType: 'xz_planes', rMaxPlotA0: 24, formulaLabel: 'R₃₂(r) · √(15/4π) sinθ cosθ cosφ' },
  { id: '3dyz', label: '3dyz', n: 3, l: 2, subshell: 'd', mlNote: 'real linear comb. of m_l = ±1', radialNodes: 0, angularNodes: 2, totalNodes: 2, radialNodeRadiiA0: [], angularNodeDesc: 'Two planes: y = 0 and z = 0', angularNodeType: 'yz_planes', rMaxPlotA0: 24, formulaLabel: 'R₃₂(r) · √(15/4π) sinθ cosθ sinφ' },
  { id: '3dx2-y2', label: '3dx²−y²', n: 3, l: 2, subshell: 'd', mlNote: 'real linear comb. of m_l = ±2', radialNodes: 0, angularNodes: 2, totalNodes: 2, radialNodeRadiiA0: [], angularNodeDesc: 'Two planes: x = y and x = −y', angularNodeType: 'x2y2_planes', rMaxPlotA0: 24, formulaLabel: 'R₃₂(r) · √(15/16π) sin²θ cos(2φ)' },
  { id: '3dz2', label: '3dz²', n: 3, l: 2, subshell: 'd', mlNote: 'm_l = 0 eigenstate', radialNodes: 0, angularNodes: 2, totalNodes: 2, radialNodeRadiiA0: [], angularNodeDesc: 'Two nodal cones at 3cos²θ − 1 = 0 (θ ≈ 54.7°, 125.3°)', angularNodeType: 'dz2_cones', rMaxPlotA0: 24, formulaLabel: 'R₃₂(r) · √(5/16π) (3cos²θ − 1)' },
  { id: '4fz3', label: '4fz³', n: 4, l: 3, subshell: 'f', mlNote: 'm_l = 0 eigenstate', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'xy-plane (z=0) + 2 nodal cones (5cos²θ − 3 = 0)', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(7/16π) (5cos³θ − 3cosθ)' },
  { id: '4fxz2', label: '4fxz²', n: 4, l: 3, subshell: 'f', mlNote: 'real comb. m_l = ±1', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'x=0 plane + 2 nodal cones (5cos²θ − 1 = 0)', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(21/32π) sinθ (5cos²θ − 1) cosφ' },
  { id: '4fyz2', label: '4fyz²', n: 4, l: 3, subshell: 'f', mlNote: 'real comb. m_l = ±1', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'y=0 plane + 2 nodal cones (5cos²θ − 1 = 0)', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(21/32π) sinθ (5cos²θ − 1) sinφ' },
  { id: '4fz(x2-y2)', label: '4fz(x²−y²)', n: 4, l: 3, subshell: 'f', mlNote: 'real comb. m_l = ±2', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'Three nodal planes: z=0, x=y, x=−y', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(105/16π) sin²θ cosθ cos(2φ)' },
  { id: '4fxyz', label: '4fxyz', n: 4, l: 3, subshell: 'f', mlNote: 'real comb. m_l = ±2', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'Three nodal planes: x=0, y=0, z=0', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(105/4π) sin²θ cosθ sinφ cosφ' },
  { id: '4fx(x2-3y2)', label: '4fx(x²−3y²)', n: 4, l: 3, subshell: 'f', mlNote: 'real comb. m_l = ±3', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'Three vertical planes at φ = ±30°, 90°', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(35/32π) sin³θ cos(3φ)' },
  { id: '4fy(3x2-y2)', label: '4fy(3x²−y²)', n: 4, l: 3, subshell: 'f', mlNote: 'real comb. m_l = ±3', radialNodes: 0, angularNodes: 3, totalNodes: 3, radialNodeRadiiA0: [], angularNodeDesc: 'Three vertical planes at φ = 0°, ±60°', angularNodeType: 'f_complex', rMaxPlotA0: 36, formulaLabel: 'R₄₃(r) · √(35/32π) sin³θ sin(3φ)' },
];

export function getOrbitalMeta(id: OrbitalId): OrbitalMeta {
  return ORBITAL_CATALOG.find((o) => o.id === id) ?? ORBITAL_CATALOG[0];
}

/** Normalized hydrogenic radial function R_{nl}(r) in units of a0^(-3/2) where r is in a0. */
export function evaluateRadialRnl(n: number, l: number, rA0: number, Z = 1): number {
  const z32 = Math.pow(Z, 1.5);
  const rho = (2 * Z * rA0) / n;
  const expHalf = Math.exp(-rho / 2);

  if (n === 1 && l === 0) return 2 * z32 * Math.exp(-Z * rA0);
  if (n === 2 && l === 0) return (z32 / (2 * Math.sqrt(2))) * (2 - rho) * expHalf;
  if (n === 2 && l === 1) return (z32 / (2 * Math.sqrt(6))) * rho * expHalf;
  if (n === 3 && l === 0) return (z32 / (9 * Math.sqrt(3))) * (6 - 6 * rho + rho * rho) * expHalf;
  if (n === 3 && l === 1) return ((2 * z32) / (27 * Math.sqrt(6))) * rho * (4 - rho) * expHalf;
  if (n === 3 && l === 2) return ((2 * z32) / (27 * Math.sqrt(30))) * (rho * rho) * expHalf;
  if (n === 4 && l === 3) {
    // R_43(r) = Z^(3/2) / (96 * sqrt(35)) * rho^3 * e^(-rho/2) where rho = 2Zr/4 = Zr/2
    return (z32 / (96 * Math.sqrt(35))) * Math.pow(rho, 3) * expHalf;
  }
  return 0;
}

/** Normalized real spherical harmonic Y_{real}(x/r, y/r, z/r) on the unit sphere (integral |Y|^2 dOmega = 1). */
export function evaluateRealAngularY(id: OrbitalId, ux: number, uy: number, uz: number): number {
  const s = ORBITAL_CATALOG.find((o) => o.id === id);
  if (!s) return 1 / Math.sqrt(4 * Math.PI);
  if (s.subshell === 's') return 1 / Math.sqrt(4 * Math.PI);

  if (id === '2px' || id === '3px') return Math.sqrt(3 / (4 * Math.PI)) * ux;
  if (id === '2py' || id === '3py') return Math.sqrt(3 / (4 * Math.PI)) * uy;
  if (id === '2pz' || id === '3pz') return Math.sqrt(3 / (4 * Math.PI)) * uz;

  if (id === '3dxy') return Math.sqrt(15 / (4 * Math.PI)) * ux * uy;
  if (id === '3dxz') return Math.sqrt(15 / (4 * Math.PI)) * ux * uz;
  if (id === '3dyz') return Math.sqrt(15 / (4 * Math.PI)) * uy * uz;
  if (id === '3dx2-y2') return Math.sqrt(15 / (16 * Math.PI)) * (ux * ux - uy * uy);
  if (id === '3dz2') return Math.sqrt(5 / (16 * Math.PI)) * (3 * uz * uz - 1);

  if (id === '4fz3') return Math.sqrt(7 / (16 * Math.PI)) * (5 * uz * uz * uz - 3 * uz);
  if (id === '4fxz2') return Math.sqrt(21 / (32 * Math.PI)) * ux * (5 * uz * uz - 1);
  if (id === '4fyz2') return Math.sqrt(21 / (32 * Math.PI)) * uy * (5 * uz * uz - 1);
  if (id === '4fz(x2-y2)') return Math.sqrt(105 / (16 * Math.PI)) * uz * (ux * ux - uy * uy);
  if (id === '4fxyz') return Math.sqrt(105 / (4 * Math.PI)) * ux * uy * uz;
  if (id === '4fx(x2-3y2)') return Math.sqrt(35 / (32 * Math.PI)) * ux * (ux * ux - 3 * uy * uy);
  if (id === '4fy(3x2-y2)') return Math.sqrt(35 / (32 * Math.PI)) * uy * (3 * ux * ux - uy * uy);

  return 1 / Math.sqrt(4 * Math.PI);
}

/** Full spatial wave function psi_{nlm}(x, y, z) where coordinates are in units of a0. */
export function evaluateOrbitalPsi(id: OrbitalId, xA0: number, yA0: number, zA0: number, Z = 1): number {
  const meta = getOrbitalMeta(id);
  const r = Math.hypot(xA0, yA0, zA0);
  const R = evaluateRadialRnl(meta.n, meta.l, r, Z);
  if (r < 1e-12) {
    // At origin, only s orbitals are nonzero
    return meta.l === 0 ? R * (1 / Math.sqrt(4 * Math.PI)) : 0;
  }
  const Y = evaluateRealAngularY(id, xA0 / r, yA0 / r, zA0 / r);
  return R * Y;
}

/** Computes 1D radial profile curves R(r), |R(r)|^2, and radial probability density P(r) = r^2 |R(r)|^2. */
export function generateRadialCurves(id: OrbitalId, Z = 1, pointsCount = 120) {
  const meta = getOrbitalMeta(id);
  const rMax = meta.rMaxPlotA0 / Math.max(1, Z);
  const rows: { r: number; R: number; R2: number; radialProb: number }[] = [];
  for (let i = 0; i <= pointsCount; i++) {
    const r = (i / pointsCount) * rMax;
    const R = evaluateRadialRnl(meta.n, meta.l, r, Z);
    const R2 = R * R;
    const radialProb = r * r * R2;
    rows.push({ r, R, R2, radialProb });
  }
  return {
    rMax,
    radialNodesZ: meta.radialNodeRadiiA0.map((r) => r / Z),
    rows,
  };
}

// ── Deterministic Seeded PRNG (no UI jitter on re-render) ──────────────────
function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface OrbitalCloudPoint {
  x: number;
  y: number;
  z: number;
  sign: 1 | -1;
  weight: number;
}

/**
 * Generates deterministic rejection-sampled 3D probability points from actual |psi_{nlm}(x,y,z)|^2.
 */
export function generateProbabilityCloud(
  id: OrbitalId,
  Z = 1,
  count = 650
): { points: OrbitalCloudPoint[]; boxHalfA0: number } {
  const meta = getOrbitalMeta(id);
  const boxHalfA0 = (meta.rMaxPlotA0 * 0.85) / Math.max(1, Z);
  const rand = mulberry32(id.split('').reduce((acc, c) => acc * 31 + c.charCodeAt(0), 17) + Z * 101);

  // Estimate empirical maximum density along typical directions/radii
  let maxDens = 1e-12;
  const probeSteps = 30;
  for (let i = 0; i <= probeSteps; i++) {
    const r = (i / probeSteps) * boxHalfA0;
    const dirs = [
      [0, 0, 1],
      [1, 0, 0],
      [0, 1, 0],
      [Math.SQRT1_2, Math.SQRT1_2, 0],
      [Math.SQRT1_2, 0, Math.SQRT1_2],
      [0, Math.SQRT1_2, Math.SQRT1_2],
      [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)],
    ];
    for (const [ux, uy, uz] of dirs) {
      const psi = evaluateOrbitalPsi(id, r * ux, r * uy, r * uz, Z);
      maxDens = Math.max(maxDens, psi * psi);
    }
  }

  const points: OrbitalCloudPoint[] = [];
  let attempts = 0;
  const maxAttempts = count * 85;
  while (points.length < count && attempts < maxAttempts) {
    attempts++;
    const x = (rand() * 2 - 1) * boxHalfA0;
    const y = (rand() * 2 - 1) * boxHalfA0;
    const z = (rand() * 2 - 1) * boxHalfA0;
    if (x * x + y * y + z * z > boxHalfA0 * boxHalfA0) continue;
    const psi = evaluateOrbitalPsi(id, x, y, z, Z);
    const dens = psi * psi;
    if (rand() < dens / (maxDens * 0.85)) {
      points.push({
        x,
        y,
        z,
        sign: psi >= 0 ? 1 : -1,
        weight: Math.min(1, dens / maxDens),
      });
    }
  }
  return { points, boxHalfA0 };
}

export interface OrbitalMeshTriangle {
  p0: [number, number, number];
  p1: [number, number, number];
  p2: [number, number, number];
  normal: [number, number, number];
  sign: 1 | -1;
  layer: 'outer' | 'inner';
}

/**
 * Generates clean mathematically faithful 3D orbital lobe surfaces driven directly by |psi| or |Y|.
 * Note: For s-orbitals with radial nodes (2s, 3s), renders outer phase shell + inner opposite-phase core cutout;
 * for directional orbitals (p, d, f), renders shaded parametric spherical-harmonic lobes scaled by typical radial extent
 * and adjusted smoothly by threshold factor.
 */
export function generateOrbitalSurfaceMesh(
  id: OrbitalId,
  Z = 1,
  thresholdFactor = 0.35
): { triangles: OrbitalMeshTriangle[]; scaleA0: number } {
  const meta = getOrbitalMeta(id);
  const scaleA0 = (meta.rMaxPlotA0 * 0.62) / Math.max(1, Z);
  const triangles: OrbitalMeshTriangle[] = [];
  const ampScale = Math.max(0.45, Math.min(1.4, 1.35 - thresholdFactor * 0.75));

  const pushTri = (
    p0: [number, number, number],
    p1: [number, number, number],
    p2: [number, number, number],
    sign: 1 | -1,
    layer: 'outer' | 'inner' = 'outer'
  ) => {
    const ux = p1[0] - p0[0];
    const uy = p1[1] - p0[1];
    const uz = p1[2] - p0[2];
    const vx = p2[0] - p0[0];
    const vy = p2[1] - p0[1];
    const vz = p2[2] - p0[2];
    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    const len = Math.hypot(nx, ny, nz);
    if (len < 1e-10) return;
    triangles.push({ p0, p1, p2, normal: [nx / len, ny / len, nz / len], sign, layer });
  };

  if (meta.subshell === 's') {
    // Concentric translucent shells illustrating sign flip across radial nodes
    const buildSphere = (radius: number, sign: 1 | -1, layer: 'outer' | 'inner', nTheta = 16, nPhi = 24) => {
      const grid: [number, number, number][][] = [];
      for (let i = 0; i <= nTheta; i++) {
        const theta = (i / nTheta) * Math.PI;
        const row: [number, number, number][] = [];
        for (let j = 0; j <= nPhi; j++) {
          const phi = (j / nPhi) * 2 * Math.PI;
          row.push([
            radius * Math.sin(theta) * Math.cos(phi),
            radius * Math.sin(theta) * Math.sin(phi),
            radius * Math.cos(theta),
          ]);
        }
        grid.push(row);
      }
      for (let i = 0; i < nTheta; i++) {
        for (let j = 0; j < nPhi; j++) {
          pushTri(grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], sign, layer);
          pushTri(grid[i][j], grid[i + 1][j + 1], grid[i][j + 1], sign, layer);
        }
      }
    };
    const rOuter = scaleA0 * 0.72 * ampScale;
    buildSphere(rOuter, 1, 'outer', 16, 24);
    if (meta.radialNodes >= 1) {
      buildSphere(rOuter * 0.42, -1, 'inner', 12, 18);
    }
    return { triangles, scaleA0 };
  }

  // Directional orbitals: r(theta, phi) proportional to |Y_{real}(theta, phi)|
  const nTheta = 34;
  const nPhi = 54;
  // Normalize max |Y|
  let maxY = 1e-9;
  for (let i = 0; i <= nTheta; i++) {
    const theta = (i / nTheta) * Math.PI;
    for (let j = 0; j <= nPhi; j++) {
      const phi = (j / nPhi) * 2 * Math.PI;
      const yVal = Math.abs(
        evaluateRealAngularY(id, Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta))
      );
      if (yVal > maxY) maxY = yVal;
    }
  }

  const grid: { p: [number, number, number]; y: number }[][] = [];
  for (let i = 0; i <= nTheta; i++) {
    const theta = (i / nTheta) * Math.PI;
    const row: { p: [number, number, number]; y: number }[] = [];
    for (let j = 0; j <= nPhi; j++) {
      const phi = (j / nPhi) * 2 * Math.PI;
      const ux = Math.sin(theta) * Math.cos(phi);
      const uy = Math.sin(theta) * Math.sin(phi);
      const uz = Math.cos(theta);
      const yVal = evaluateRealAngularY(id, ux, uy, uz);
      const r = (Math.abs(yVal) / maxY) * scaleA0 * 0.92 * ampScale;
      row.push({ p: [r * ux, r * uy, r * uz], y: yVal });
    }
    grid.push(row);
  }

  for (let i = 0; i < nTheta; i++) {
    for (let j = 0; j < nPhi; j++) {
      const a = grid[i][j];
      const b = grid[i + 1][j];
      const c = grid[i + 1][j + 1];
      const d = grid[i][j + 1];
      const avgY1 = (a.y + b.y + c.y) / 3;
      const avgY2 = (a.y + c.y + d.y) / 3;
      if (Math.abs(avgY1) > 1e-4) pushTri(a.p, b.p, c.p, avgY1 >= 0 ? 1 : -1, 'outer');
      if (Math.abs(avgY2) > 1e-4) pushTri(a.p, c.p, d.p, avgY2 >= 0 ? 1 : -1, 'outer');
    }
  }

  return { triangles, scaleA0 };
}
