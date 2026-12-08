import React, { useState, useMemo } from 'react';
import {
  Sigma,
  Search,
  Copy,
  Check,
  Filter,
  Sparkles,
  BookOpen,
  ArrowRight,
  Layers,
  HelpCircle,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  X,
  Table,
  CheckCircle2,
  Compass,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Maximize2,
  Sliders,
  Scale,
  Zap,
  Split,
  Atom,
  Wind,
  Gauge,
  Thermometer,
  ShieldAlert,
  Clock,
  RefreshCw,
  Waves,
  CircleDot,
  Box,
  Disc
} from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import {
  FORMULA_VAULT_CARDS,
  SYLLABUS_MODULES,
  ELECTRIC_CHARGE_TABLE,
  CONDUCTORS_INSULATORS_TABLE,
  BASIC_PROPERTIES_TABLE,
  COULOMBS_LAW_TABLE,
  ELECTRIC_FIELD_TABLE,
  ELECTRIC_FLUX_TABLE,
  ELECTRIC_DIPOLE_TABLE,
  DIPOLE_FIELD_TABLE,
  CHARGE_DISTRIBUTIONS_TABLE,
  GAUSS_LAW_TABLE,
  GAUSS_APPLICATIONS_TABLE,
  EXAM_INSIGHTS,
  VERIFIED_TEST_CASES,
  VaultEntry,
  ElectricChargeTableItem,
  ConductorsInsulatorsTableItem,
  BasicPropertiesTableItem,
  CoulombsLawTableItem,
  ElectricFieldTableItem,
  ElectricFluxTableItem,
  ElectricDipoleTableItem,
  DipoleFieldTableItem,
  ChargeDistributionsTableItem,
  GaussLawTableItem,
  GaussApplicationsTableItem,
  TestCase
} from './formulaVaultData';
import { InteractiveElectrostaticsVisualizer } from './InteractiveElectrostaticsVisualizer';

export function FormulasTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  const [copiedCheatSheet, setCopiedCheatSheet] = useState(false);
  const [isVisualizerOpen, setIsVisualizerOpen] = useState(true);
  const [activeTableTab, setActiveTableTab] = useState<
    | 'charge'
    | 'materials'
    | 'properties'
    | 'coulomb'
    | 'fields'
    | 'flux'
    | 'dipole'
    | 'dipole_field'
    | 'distributions'
    | 'gauss_law'
    | 'gauss_apps'
  >('coulomb');

  // 28 Quick preset search chips for high-frequency Electrostatics queries
  const QUICK_SEARCH_CHIPS = [
    { label: 'All', query: '' },
    { label: 'Q = ±Ne', query: 'quantization' },
    { label: 'E_inside = 0', query: 'inside conductor' },
    { label: 'E_surf = σ/ε₀', query: 'immediately outside' },
    { label: 'F = k_e |q1 q2|/r²', query: 'inverse-square' },
    { label: 'F_med = F_vac / K', query: 'dielectric' },
    { label: 'r_eff = (r-t) + t√K', query: 'effective distance' },
    { label: 'F_net = Σ F_i', query: 'superposition' },
    { label: 'Null point x = d/(1+√q2/q1)', query: 'neutral' },
    { label: 'E = k_e q / r²', query: 'point charge' },
    { label: 'F = qE', query: 'force on charge' },
    { label: 'a = qE/m', query: 'acceleration' },
    { label: 'y ∝ x²', query: 'parabolic' },
    { label: 'Φ = EA cos θ', query: 'electric flux' },
    { label: '∮ E·dA = Q_enc/ε₀', query: 'gauss' },
    { label: 'Cube face q/(6ε₀)', query: 'cube face' },
    { label: 'Cube vertex q/(8ε₀)', query: 'vertex' },
    { label: 'p = q(2a)', query: 'dipole moment' },
    { label: 'E_axial ≈ 2k_e p / r³', query: 'axial' },
    { label: 'E_eq ≈ -k_e p / r³', query: 'equatorial' },
    { label: 'Ratio E_axial/E_eq = 2', query: 'ratio' },
    { label: 'τ = p × E', query: 'torque' },
    { label: 'U = -p · E', query: 'potential energy' },
    { label: 'T = 2π√(I/pE)', query: 'shm' },
    { label: 'Ring peak x = R/√2', query: 'maximum ring' },
    { label: 'Line E = λ/(2πε₀r)', query: 'line charge' },
    { label: 'Sheet E = σ/(2ε₀)', query: 'plane sheet' },
    { label: 'Shell E_in = 0', query: 'shell' },
    { label: 'Solid E_in ∝ r', query: 'solid sphere' }
  ];

  // 13 Modules for filtering
  const MODULE_PILLS = [
    { id: 'all', label: 'All Modules' },
    { id: 'module-1', label: '1. Electric Charge' },
    { id: 'module-2', label: '2. Conductors & Insulators' },
    { id: 'module-3', label: '3. Charge Properties' },
    { id: 'module-4', label: "4. Coulomb's Law" },
    { id: 'module-5', label: '5. Multi-Charge Forces' },
    { id: 'module-6', label: '6. Electric Field' },
    { id: 'module-7', label: '7. Field Lines' },
    { id: 'module-8', label: '8. Electric Flux' },
    { id: 'module-9', label: '9. Electric Dipole' },
    { id: 'module-10', label: '10. Dipole in Field' },
    { id: 'module-11', label: '11. Continuous Distributions' },
    { id: 'module-12', label: "12. Gauss's Law" },
    { id: 'module-13', label: '13. Gauss Applications' }
  ];

  // Classification types
  const TYPE_PILLS = [
    { id: 'all', label: 'All Types' },
    { id: 'core', label: 'Core Laws' },
    { id: 'theorem', label: 'Theorems' },
    { id: 'equation', label: 'Equations' },
    { id: 'conservation', label: 'Conservation' },
    { id: 'rule', label: 'Rules' }
  ];

  const handleCopyLatex = (latex: string, id: string) => {
    navigator.clipboard.writeText(latex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyCheatSheet = () => {
    const lines = [
      "# IISER SmartPrep — Chapter 15: Electric Charges and Fields Master Formula Cheat Sheet",
      "",
      "### 1. Fundamental Constants & Charge Properties:",
      "- Elementary Charge: e = 1.602176634 × 10^-19 C (Exact SI constant)",
      "- Vacuum Permittivity: ε₀ = 8.8541878 × 10^-12 F/m",
      "- Coulomb Constant: k_e = 1 / (4πε₀) ≈ 8.98755 × 10^9 N·m²/C²",
      "- Charge Quantization: Q = ± N e  (N is integer)",
      "- Mass Transfer: ΔM = ± N m_e = ± (|Q| / e) m_e",
      "- Specific Charge: (e/m_e) = 1.758820 × 10^11 C/kg,  (e/m_p) = 9.578833 × 10^7 C/kg",
      "- Conservation of Charge: ∑ Q_initial = ∑ Q_final  (∂ρ/∂t + ∇·J = 0)",
      "- Relativistic Invariance: q(v) = q_0 (Independent of velocity, unlike mass)",
      "- Contact Charge Sharing (Identical Spheres): q' = (q1 + q2) / 2",
      "- Contact Charge Sharing (Unequal Spheres): q1'/q2' = R1/R2,  σ1'/σ2' = R2/R1",
      "",
      "### 2. Conductors, Insulators & Shielding:",
      "- Conductor Equilibrium: E_inside = 0,  E_tangential = 0",
      "- Surface Normal Field: E_surface = (σ / ε₀) n̂",
      "- Electrostatic Mechanical Pressure: P_e = 1/2 ε₀ E² = σ² / (2ε₀)",
      "- Curvature Rule: σ ∝ 1 / R_curv  (Sharp tips have high charge density and corona discharge)",
      "- Cavity Shielding: E_cavity = 0  (Empty uncharged cavity inside conductor)",
      "- Cavity Induced Charge: q_inner = -q_enc,  q_outer = q_enc + q_initial",
      "",
      "### 3. Coulomb's Law & Multi-Charge Systems:",
      "- Scalar Coulomb Force: F = k_e |q1 q2| / r² = (1/4πε₀) |q1 q2| / r²",
      "- Vector Coulomb Force: F₁₂ = (1/4πε₀) [q1 q2 / |r1 - r2|³] (r1 - r2)",
      "- Newton 3rd Law Reciprocity: F₁₂ = -F₂₁",
      "- Dielectric Medium Force: F_med = F_vac / K = (1/4πε₀ K) |q1 q2| / r²",
      "- Dielectric Slab Effective Distance: r_eff = (r - t) + t√K",
      "- Coulomb vs Gravity (e-e): F_e / F_g ≈ 4.17 × 10^42",
      "- Suspended Pith Balls: x = [q² L / (2πε₀ m g)]^(1/3)",
      "- Collinear Null Point: x_null = d / [1 + √(q2/q1)]  (Like charges)",
      "- Three-Charge Complete Equilibrium: q3 = -q / 4 at d/2 (for equal charges +q)",
      "- Regular Polygon Centroid: F_centroid = 0,  E_centroid = 0",
      "- Missing Corner Charge: F_remaining = -F_missing",
      "- Earnshaw's Theorem: No stable static electrostatic equilibrium in vacuum",
      "",
      "### 4. Electric Field & Kinematics:",
      "- Definition: E = lim(q₀→0) F / q₀",
      "- Point Charge Field: E = k_e q / r² r̂",
      "- Force on Charge: F = q E",
      "- Acceleration: a = q E / m",
      "- Parabolic Path: y(x) = [q E_y / (2m v₀²)] x²",
      "- Angular Deflection: tan θ = q E L / (m v₀²)",
      "- Work-Energy: ΔK = q ΔV = q E d",
      "",
      "### 5. Electric Field Lines & Flux:",
      "- Line Tangent: Tangent gives direction of E vector",
      "- Line Density: Density ∝ |E|; Number of lines ∝ |q|",
      "- Uniqueness: Field lines NEVER cross (unique E vector)",
      "- Conductor Boundary: Lines are strictly perpendicular to conductor surfaces",
      "- Conservative Nature: Electrostatic field lines NEVER form closed loops",
      "- Electric Flux: Φ = E · A = EA cos θ  (θ measured with normal n̂)",
      "- Solid Angle Disk Flux: Φ = (q / 2ε₀) [1 - d / √(d² + R²)]",
      "- Cylinder in Uniform Field: Net flux = 0",
      "- Open Hemisphere (Charge at Center): Φ_curved = q / (2ε₀)",
      "",
      "### 6. Electric Dipole:",
      "- Dipole Moment: p = q(2a)  (Points from -q to +q in Physics)",
      "- Axial Field (Exact): E_axial = (1/4πε₀) [2pr / (r² - a²)²] p̂",
      "- Axial Field (Short r ≫ a): E_axial ≈ (1/4πε₀) (2p / r³)",
      "- Equatorial Field (Exact): E_eq = -(1/4πε₀) [p / (r² + a²)^(3/2)]",
      "- Equatorial Field (Short r ≫ a): E_eq ≈ -(1/4πε₀) (p / r³)",
      "- Field Ratio at Equal Distance: E_axial / E_eq = 2",
      "- Arbitrary Polar Point (r, θ): E(r, θ) = [p / (4πε₀ r³)] √(3 cos²θ + 1),  tan α = 1/2 tan θ",
      "- Uniform Field Net Force: F_net = 0",
      "- Uniform Field Torque: τ = p × E  (τ = pE sin θ, max at 90°)",
      "- Potential Energy: U(θ) = -p · E = -pE cos θ",
      "- Stable Equilibrium: θ = 0°,  U_min = -pE,  τ = 0",
      "- Unstable Equilibrium: θ = 180°,  U_max = +pE,  τ = 0",
      "- Work to Rotate: W_ext = -pE (cos θ₂ - cos θ₁)",
      "- Work (0° → 180°): W_ext = 2pE",
      "- Dipole Small Oscillations: T = 2π √(I / pE),  ω = √(pE / I)",
      "- Non-Uniform Field Force: F = p (dE/dx)",
      "",
      "### 7. Continuous Distributions & Gauss's Law:",
      "- Linear: λ = dq/dl [C/m],  Surface: σ = dq/dA [C/m²],  Volume: ρ = dq/dV [C/m³]",
      "- Charged Ring Axis: E_x = k_e Q x / (x² + R²)^(3/2)",
      "- Ring Max Field: x_max = ± R / √2,  E_max = Q / (6√3 π ε₀ R²)",
      "- Charged Disk Axis: E_z = (σ / 2ε₀) [1 - z / √(z² + R²)]",
      "- Finite Rod Bisector: E_⊥ = (2k_e λ / y) sin θ₀",
      "- Circular Arc Center: E = (2k_e λ / R) sin(ϕ/2)",
      "- Semi-Infinite Wire Endpoint: E_net = (√2 k_e λ / y) at 45°",
      "- Gauss's Law: ∮ E · dA = Q_enc / ε₀",
      "- Gauss Differential Form: ∇ · E = ρ / ε₀",
      "- External Charges: Contributed net flux = 0",
      "- Cube Face (Centered Charge): Φ_face = q / (6ε₀)",
      "- Cube Vertex (Corner Charge): Φ_cube = q / (8ε₀),  Φ_adj = 0,  Φ_opp_face = q / (24ε₀)",
      "- Infinite Line Charge: E(r) = λ / (2πε₀r) = 2k_e λ / r  (1/r decay)",
      "- Infinite Non-Conducting Sheet: E = σ / (2ε₀)  (Independent of distance)",
      "- Parallel Opposing Sheets (±σ): E_between = σ/ε₀,  E_outside = 0",
      "- Thin Spherical Shell: E_in = 0 (r < R),  E_out = k_e Q / r² (r ≥ R),  Jump at R is σ/ε₀",
      "- Solid Dielectric Sphere: E_in = (k_e Q / R³) r = ρr / (3ε₀) (Linear),  E_out = k_e Q / r² (1/r²)"
    ].join('\n');

    navigator.clipboard.writeText(lines);
    setCopiedCheatSheet(true);
    setTimeout(() => setCopiedCheatSheet(false), 2500);
  };

  // Filter cards by module, classification, and multi-field search
  const filteredCards = useMemo(() => {
    return FORMULA_VAULT_CARDS.filter((card) => {
      const matchesModule =
        selectedModule === 'all' ||
        card.moduleId === parseInt(selectedModule.replace('module-', ''), 10);

      const matchesType = selectedType === 'all' || card.type === selectedType;

      if (!searchTerm.trim()) {
        return matchesModule && matchesType;
      }

      const q = searchTerm.toLowerCase().trim();
      const matchesText =
        card.name.toLowerCase().includes(q) ||
        card.description.toLowerCase().includes(q) ||
        card.latex.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q) ||
        card.examInsight.toLowerCase().includes(q) ||
        card.variables.some(
          (v) =>
            v.symbol.toLowerCase().includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.unit.toLowerCase().includes(q)
        );

      return matchesModule && matchesType && matchesText;
    });
  }, [searchTerm, selectedModule, selectedType]);

  return (
    <div className="w-full mx-auto box-border space-y-6 sm:space-y-8 animate-in fade-in duration-300 font-heading">
      {/* ── 1. CHAPTER HEADER CARD ────────────────────────────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30 flex items-center gap-1.5">
              <Sigma className="w-3.5 h-3.5" />
              Formula Vault • Chapter 15
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 text-white/50 border border-white/10">
              13 Syllabus Modules • 97 Master Equations
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsVisualizerOpen(!isVisualizerOpen)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer ${
                isVisualizerOpen
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{isVisualizerOpen ? 'Hide Interactive Lab' : 'Launch Interactive Lab'}</span>
            </button>

            <button
              onClick={handleCopyCheatSheet}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              title="Copy entire Chapter 15 formula summary as formatted markdown"
            >
              {copiedCheatSheet ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied Vault!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export Cheat Sheet</span>
                  <span className="sm:hidden">Export</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight font-heading">
            Chapter 15: Electric Charges and Fields — Master Formula Directory
          </h2>
          <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans max-w-3xl">
            Mathematical compendium for elementary charge (<InlineMath math="e = 1.602\times 10^{-19}\text{ C}" />), conductor equilibrium (<InlineMath math="\vec{E}_{\text{in}} = 0" />), Coulomb’s law (<InlineMath math="F = k_e \frac{|q_1 q_2|}{r^2}" />), electric dipole fields (<InlineMath math="E_{\text{axial}} \approx \frac{2k_e p}{r^3}" />), dipole torque (<InlineMath math="\vec{\tau} = \vec{p}\times\vec{E}" />), Gauss’s law (<InlineMath math="\oint \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}" />), and cylindrical, planar, and spherical applications for IISER IAT 2026/2027.
          </p>
        </div>
      </div>

      {/* ── 2. INTERACTIVE SIMULATION LAB DRAWER ───────────────────────────── */}
      {isVisualizerOpen && (
        <div className="animate-in fade-in slide-in-from-top-3 duration-300">
          <InteractiveElectrostaticsVisualizer />
        </div>
      )}

      {/* ── 3. SEARCH & CHIPS CONTROL BAR ─────────────────────────────────── */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#080C1F] border border-white/10 space-y-4">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search 97+ formulas by name, symbol, equation, variable, or concept (e.g., 'Coulomb', 'dipole', 'Gauss', '1/r³')..."
            className="w-full bg-[#040611] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm text-white placeholder-white/40 focus:outline-none focus:border-amber-500/50 transition font-sans"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 28 Quick Preset Search Chips */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/50 uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>High-Frequency Concept Chips:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_SEARCH_CHIPS.map((chip, idx) => {
              const isSelected = searchTerm === chip.query && chip.query !== '';
              return (
                <button
                  key={idx}
                  onClick={() => setSearchTerm(chip.query)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
                    isSelected
                      ? 'bg-amber-500 text-black font-bold border-amber-400 shadow-sm'
                      : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 13 Module Selector Pills */}
        <div className="pt-2 border-t border-white/5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/50 uppercase tracking-wider">
            <Layers className="w-3 h-3 text-amber-400" />
            <span>Syllabus Modules (13):</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {MODULE_PILLS.map((pill) => {
              const isSelected = selectedModule === pill.id;
              const count =
                pill.id === 'all'
                  ? FORMULA_VAULT_CARDS.length
                  : FORMULA_VAULT_CARDS.filter(
                      (c) => c.moduleId === parseInt(pill.id.replace('module-', ''), 10)
                    ).length;

              return (
                <button
                  key={pill.id}
                  onClick={() => setSelectedModule(pill.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                      : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>{pill.label}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/40 text-white/60 font-mono">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Classification Type Pills */}
        <div className="pt-2 border-t border-white/5 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 text-[11px] font-mono text-white/50 uppercase tracking-wider mr-1">
            <Filter className="w-3 h-3 text-amber-400" />
            <span>Classification:</span>
          </div>
          {TYPE_PILLS.map((pill) => {
            const isSelected = selectedType === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => setSelectedType(pill.id)}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono transition cursor-pointer border ${
                  isSelected
                    ? 'bg-white/20 text-white border-white/40 font-bold'
                    : 'bg-white/5 text-white/50 border-white/5 hover:text-white hover:bg-white/10'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── 4. 11 SPECIALIZED SCIENTIFIC REFERENCE TABLES ─────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-amber-400" />
            <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
              Official IISER Reference Tables (11 Compendiums)
            </h3>
          </div>

          {/* Table Tab Selector Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'charge', label: '1. Particles' },
              { id: 'materials', label: '2. Materials' },
              { id: 'properties', label: '3. Properties' },
              { id: 'coulomb', label: '4. Coulomb' },
              { id: 'fields', label: '5. Field Profiles' },
              { id: 'flux', label: '6. Flux Geometries' },
              { id: 'dipole', label: '7. Dipole' },
              { id: 'dipole_field', label: '8. Dipole in Field' },
              { id: 'distributions', label: '9. Densities' },
              { id: 'gauss_law', label: '10. Gauss Symmetry' },
              { id: 'gauss_apps', label: '11. Gauss Apps' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTableTab(tab.id as any)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer border ${
                  activeTableTab === tab.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-white/5 text-white/50 border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table Content Switcher */}
        <div className="overflow-x-auto rounded-xl border border-white/10">
          {activeTableTab === 'charge' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Particle</th>
                  <th className="p-3">Symbol</th>
                  <th className="p-3">Charge (e)</th>
                  <th className="p-3">Charge (C)</th>
                  <th className="p-3">Rest Mass (kg)</th>
                  <th className="p-3">Specific Charge (C/kg)</th>
                  <th className="p-3">Spin</th>
                  <th className="p-3">Significance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {ELECTRIC_CHARGE_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.particle}</td>
                    <td className="p-3 font-mono text-amber-300"><InlineMath math={row.symbol} /></td>
                    <td className="p-3 font-mono">{row.chargeE}</td>
                    <td className="p-3 font-mono">{row.chargeCoulomb}</td>
                    <td className="p-3 font-mono">{row.restMassKg}</td>
                    <td className="p-3 font-mono text-emerald-300">{row.specificCharge}</td>
                    <td className="p-3">{row.spin}</td>
                    <td className="p-3 text-white/70 max-w-xs">{row.significance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'materials' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Material Category</th>
                  <th className="p-3">Charge Carriers</th>
                  <th className="p-3">Carrier Density</th>
                  <th className="p-3">Band Gap</th>
                  <th className="p-3">Interior Equilibrium Field</th>
                  <th className="p-3">Surface Charge Behavior</th>
                  <th className="p-3">Temperature Effect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {CONDUCTORS_INSULATORS_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.materialType}</td>
                    <td className="p-3 text-amber-300">{row.chargeCarriers}</td>
                    <td className="p-3 font-mono">{row.carrierDensity}</td>
                    <td className="p-3 font-mono">{row.bandGap}</td>
                    <td className="p-3 font-mono text-emerald-300">{row.interiorEquilibriumField}</td>
                    <td className="p-3 text-white/70">{row.surfaceBehavior}</td>
                    <td className="p-3 text-white/60">{row.temperatureEffect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'properties' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Property</th>
                  <th className="p-3">Mathematical Expression</th>
                  <th className="p-3">Physical Principle</th>
                  <th className="p-3">Experimental Benchmark</th>
                  <th className="p-3">Domain of Validity</th>
                  <th className="p-3">IISER Exam Trap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {BASIC_PROPERTIES_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.property}</td>
                    <td className="p-3 font-mono text-amber-300"><InlineMath math={row.mathematicalExpression} /></td>
                    <td className="p-3 text-white/80">{row.physicalPrinciple}</td>
                    <td className="p-3 text-white/70">{row.experimentalProof}</td>
                    <td className="p-3 text-white/60">{row.domainOfValidity}</td>
                    <td className="p-3 text-red-300 font-medium">{row.iiserExamPitfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'coulomb' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Medium / Geometry</th>
                  <th className="p-3">Dielectric Constant K</th>
                  <th className="p-3">Permittivity ε</th>
                  <th className="p-3">Coulomb Force Expression</th>
                  <th className="p-3">Ratio to Vacuum (F/F₀)</th>
                  <th className="p-3">Physical Consequence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {COULOMBS_LAW_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.mediumOrGeometry}</td>
                    <td className="p-3 font-mono text-amber-300">{row.relativePermittivityK}</td>
                    <td className="p-3 font-mono">{row.permittivityEpsilon}</td>
                    <td className="p-3 font-mono text-emerald-300"><InlineMath math={row.forceFormula} /></td>
                    <td className="p-3 font-mono font-bold">{row.ratioToVacuum}</td>
                    <td className="p-3 text-white/70">{row.physicalConsequence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'fields' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Source Configuration</th>
                  <th className="p-3">Electric Field Formula</th>
                  <th className="p-3">Distance Scaling</th>
                  <th className="p-3">Symmetry</th>
                  <th className="p-3">Profile Sketch Description</th>
                  <th className="p-3">Key Limit / Maximum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {ELECTRIC_FIELD_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.sourceGeometry}</td>
                    <td className="p-3 font-mono text-amber-300"><InlineMath math={row.electricFieldFormula} /></td>
                    <td className="p-3 font-mono font-bold text-emerald-300">{row.distanceScaling}</td>
                    <td className="p-3">{row.symmetryType}</td>
                    <td className="p-3 text-white/70">{row.profileDescription}</td>
                    <td className="p-3 text-white/60">{row.keyLimit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'flux' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Geometry</th>
                  <th className="p-3">Charge Position</th>
                  <th className="p-3">Subtended Solid Angle</th>
                  <th className="p-3">Total Enclosed Flux</th>
                  <th className="p-3">Flux Through Target Surface</th>
                  <th className="p-3">Symmetry Argument</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {ELECTRIC_FLUX_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.geometry}</td>
                    <td className="p-3 text-amber-300">{row.chargePosition}</td>
                    <td className="p-3 font-mono">{row.subtendedSolidAngle}</td>
                    <td className="p-3 font-mono text-emerald-300">{row.totalEnclosedFlux}</td>
                    <td className="p-3 font-mono font-bold text-white">{row.fluxThroughSpecificSurface}</td>
                    <td className="p-3 text-white/70 max-w-xs">{row.symmetryArgument}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'dipole' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Parameter / Location</th>
                  <th className="p-3">Exact Formula</th>
                  <th className="p-3">Short Dipole Approximation</th>
                  <th className="p-3">Vector Direction</th>
                  <th className="p-3">Distance Dependence</th>
                  <th className="p-3">Physical Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {ELECTRIC_DIPOLE_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.parameterOrLocation}</td>
                    <td className="p-3 font-mono text-amber-300"><InlineMath math={row.exactFormula} /></td>
                    <td className="p-3 font-mono text-emerald-300"><InlineMath math={row.shortDipoleFormula} /></td>
                    <td className="p-3 text-white/80">{row.vectorDirection}</td>
                    <td className="p-3 font-mono font-bold">{row.distanceDependence}</td>
                    <td className="p-3 text-white/70 max-w-xs">{row.physicalNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'dipole_field' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Field Condition</th>
                  <th className="p-3">Net Force Formula</th>
                  <th className="p-3">Torque Formula</th>
                  <th className="p-3">Potential Energy</th>
                  <th className="p-3">Equilibrium Type</th>
                  <th className="p-3">Exam Alert</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {DIPOLE_FIELD_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.fieldCondition}</td>
                    <td className="p-3 font-mono text-amber-300"><InlineMath math={row.netForceFormula} /></td>
                    <td className="p-3 font-mono text-emerald-300"><InlineMath math={row.torqueFormula} /></td>
                    <td className="p-3 font-mono"><InlineMath math={row.potentialEnergy} /></td>
                    <td className="p-3 text-white/80">{row.equilibriumType}</td>
                    <td className="p-3 text-red-300 font-medium">{row.examAlert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'distributions' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Distribution Type</th>
                  <th className="p-3">Symbol</th>
                  <th className="p-3">Defining Formula</th>
                  <th className="p-3">SI Unit</th>
                  <th className="p-3">Dimensions</th>
                  <th className="p-3">Classic Example Geometry</th>
                  <th className="p-3">Integration Approach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {CHARGE_DISTRIBUTIONS_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.distributionType}</td>
                    <td className="p-3 font-mono text-amber-300">{row.densitySymbol}</td>
                    <td className="p-3 font-mono text-emerald-300"><InlineMath math={row.definingFormula} /></td>
                    <td className="p-3 font-mono">{row.siUnit}</td>
                    <td className="p-3 font-mono">{row.dimensions}</td>
                    <td className="p-3 text-white/70">{row.classicExampleGeometry}</td>
                    <td className="p-3 text-white/60">{row.integrationApproach}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'gauss_law' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Symmetry Class</th>
                  <th className="p-3">Gaussian Surface</th>
                  <th className="p-3">Field on Surface</th>
                  <th className="p-3">Normal Alignment</th>
                  <th className="p-3">Area Formula</th>
                  <th className="p-3">Computational Utility</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {GAUSS_LAW_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.symmetryClass}</td>
                    <td className="p-3 text-amber-300">{row.gaussianSurface}</td>
                    <td className="p-3 text-white/80">{row.fieldMagnitudeOnSurface}</td>
                    <td className="p-3 text-white/70">{row.fieldNormalAlignment}</td>
                    <td className="p-3 font-mono text-emerald-300"><InlineMath math={row.surfaceAreaFormula} /></td>
                    <td className="p-3 text-white/60">{row.computationalUtility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTableTab === 'gauss_apps' && (
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#050816] text-amber-400 font-mono uppercase text-[10px] tracking-wider border-b border-white/10">
                <tr>
                  <th className="p-3">Configuration</th>
                  <th className="p-3">Interior Field</th>
                  <th className="p-3">Surface Field</th>
                  <th className="p-3">Exterior Field</th>
                  <th className="p-3">Boundary Discontinuity</th>
                  <th className="p-3">Graph Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {GAUSS_APPLICATIONS_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="p-3 font-bold text-white">{row.configuration}</td>
                    <td className="p-3 font-mono text-amber-300"><InlineMath math={row.interiorField} /></td>
                    <td className="p-3 font-mono text-emerald-300"><InlineMath math={row.surfaceField} /></td>
                    <td className="p-3 font-mono text-white"><InlineMath math={row.exteriorField} /></td>
                    <td className="p-3 text-red-300 font-medium">{row.surfaceDiscontinuity}</td>
                    <td className="p-3 text-white/60">{row.graphProfile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ── 5. 45 HIGH-YIELD IISER IAT EXAM TRAPS SECTION ────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
            45 High-Yield IISER IAT Exam Warnings & Pitfalls
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {EXAM_INSIGHTS.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-[#040611] border border-white/5 hover:border-amber-500/30 transition flex flex-col justify-between space-y-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                    {item.highYieldTag}
                  </span>
                  <span className="text-[10px] font-mono text-white/40">{item.id}</span>
                </div>
                <h4 className="text-xs font-bold text-white leading-snug">{item.title}</h4>
                <div className="p-2 rounded-lg bg-red-950/20 border border-red-500/20 text-[11px] text-red-200 leading-relaxed font-sans">
                  <strong>Trap:</strong> {item.trap}
                </div>
                <div className="p-2 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-[11px] text-emerald-200 leading-relaxed font-sans">
                  <strong>Scientific Reality:</strong> {item.correctConcept}
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-amber-300">
                <InlineMath math={item.formula} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 6. 25 SCIENTIFIC NUMERICAL VALIDATION TESTS ───────────────────── */}
      <div className="p-5 sm:p-7 rounded-2xl bg-[#080C1F] border border-white/10 shadow-xl space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
            25 Scientific Numerical Validation Benchmarks (Tests A through Y)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {VERIFIED_TEST_CASES.map((tc) => (
            <div
              key={tc.id}
              className="p-4 rounded-xl bg-[#040611] border border-white/5 hover:border-emerald-500/30 transition space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">{tc.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {tc.category}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono bg-white/5 p-2 rounded-lg">
                {Object.entries(tc.inputs).map(([k, v]) => (
                  <div key={k} className="truncate">
                    <span className="text-white/40">{k}: </span>
                    <span className="text-amber-300 font-bold">{v}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/60">Formula: <InlineMath math={tc.expectedFormula} /></span>
                <span className="text-emerald-400 font-bold">{tc.expectedResult}</span>
              </div>

              <div className="text-[11px] text-white/50 border-t border-white/5 pt-1.5 font-sans leading-relaxed">
                <strong>Verification:</strong> {tc.scientificCheck}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 7. MASTER FORMULA CARDS GRID (97 CARDS) ───────────────────────── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Atom className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white tracking-wide">
              Master Formula Vault Cards ({filteredCards.length} of {FORMULA_VAULT_CARDS.length})
            </h3>
          </div>
          <span className="text-xs font-mono text-white/50">
            Click card to view variables, validity, and exam insights
          </span>
        </div>

        {filteredCards.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-[#080C1F] border border-white/10 space-y-2">
            <HelpCircle className="w-8 h-8 text-white/40 mx-auto" />
            <p className="text-sm font-semibold text-white">No formulas match your criteria</p>
            <p className="text-xs text-white/50">Try broadening your search or resetting filters.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedModule('all');
                setSelectedType('all');
              }}
              className="mt-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCards.map((card) => {
              const isExpanded = expandedCardId === card.id;
              const isCopied = copiedId === card.id;

              return (
                <div
                  key={card.id}
                  className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between space-y-3.5 bg-[#080C1F] ${
                    isExpanded
                      ? 'border-amber-500/50 shadow-xl shadow-amber-500/5'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="space-y-2.5">
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-amber-400 border border-white/10 font-bold">
                            Module {card.moduleId} • {card.category}
                          </span>
                          {card.isHighYield && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-wider font-bold">
                              High Yield
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white tracking-tight font-heading pt-1">
                          {card.name}
                        </h4>
                      </div>

                      <button
                        onClick={() => handleCopyLatex(card.latex, card.id)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition cursor-pointer"
                        title="Copy KaTeX LaTeX string"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* KaTeX Equation Block */}
                    <div className="p-3 sm:p-4 rounded-xl bg-[#040611] border border-white/5 text-amber-300 text-center overflow-x-auto shadow-inner my-1.5">
                      <BlockMath math={card.latex} />
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-white/70 leading-relaxed font-sans">
                      {card.description}
                    </p>

                    {/* Expandable Technical Details */}
                    {isExpanded && (
                      <div className="pt-3 border-t border-white/10 space-y-3 animate-in fade-in duration-200">
                        {/* Variables Definition Table */}
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider">
                            Variables & SI Units:
                          </span>
                          <div className="rounded-lg border border-white/5 overflow-hidden">
                            <table className="w-full text-left text-[11px] font-sans">
                              <thead className="bg-[#050816] text-white/50 text-[10px] font-mono">
                                <tr>
                                  <th className="p-1.5">Symbol</th>
                                  <th className="p-1.5">Physical Meaning</th>
                                  <th className="p-1.5">SI Unit</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/5 text-white/80">
                                {card.variables.map((v, idx) => (
                                  <tr key={idx} className="hover:bg-white/5">
                                    <td className="p-1.5 font-mono text-amber-300">
                                      <InlineMath math={v.symbol} />
                                    </td>
                                    <td className="p-1.5">{v.meaning}</td>
                                    <td className="p-1.5 font-mono text-white/60">{v.unit}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Validity & Constraints */}
                        <div className="space-y-1">
                          <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider">
                            Domain of Validity & Assumptions:
                          </span>
                          <ul className="list-disc list-inside text-[11px] text-white/70 space-y-0.5 font-sans">
                            {card.validity.map((val, idx) => (
                              <li key={idx}>{val}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Sign Convention */}
                        {card.signConvention && (
                          <div className="p-2 rounded-lg bg-white/5 text-[11px] text-white/70 font-sans leading-relaxed">
                            <strong className="text-amber-400 font-mono">Sign Convention:</strong>{' '}
                            {card.signConvention}
                          </div>
                        )}

                        {/* When to Use Guidance */}
                        <div className="p-2 rounded-lg bg-blue-950/20 border border-blue-500/20 text-[11px] text-blue-200 font-sans leading-relaxed">
                          <strong className="font-mono text-blue-400">When to Use:</strong>{' '}
                          {card.whenToUse}
                        </div>

                        {/* Exam Insight Callout */}
                        <div className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/30 text-[11px] text-amber-200 font-sans leading-relaxed">
                          <strong className="font-mono text-amber-400">IISER Exam Tip:</strong>{' '}
                          {card.examInsight}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer Row */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-[10px] text-white/40">
                      Dim: <strong className="text-white/60">{card.dimensions || '[M L T I]'}</strong>
                    </span>

                    <button
                      onClick={() => setExpandedCardId(isExpanded ? null : card.id)}
                      className="flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 font-semibold cursor-pointer transition"
                    >
                      <span>{isExpanded ? 'Collapse' : 'Deep Dive'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
