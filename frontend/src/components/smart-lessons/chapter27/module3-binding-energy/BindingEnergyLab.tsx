import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../MathView';
import { Layers, Info, CheckCircle, Zap, Flame, Split } from 'lucide-react';

interface NuclideData {
  id: string;
  name: string;
  symbol: string;
  z: number;
  n: number;
  a: number;
  massU: number; // actual atomic mass in u
  category: 'fusion' | 'stable' | 'fission';
}

const NUCLIDE_LIST: NuclideData[] = [
  { id: 'h2', name: 'Deuterium', symbol: '²H', z: 1, n: 1, a: 2, massU: 2.014102, category: 'fusion' },
  { id: 'h3', name: 'Tritium', symbol: '³H', z: 1, n: 2, a: 3, massU: 3.016049, category: 'fusion' },
  { id: 'he4', name: 'Helium-4', symbol: '⁴He', z: 2, n: 2, a: 4, massU: 4.002603, category: 'fusion' },
  { id: 'li6', name: 'Lithium-6', symbol: '⁶Li', z: 3, n: 3, a: 6, massU: 6.015122, category: 'fusion' },
  { id: 'c12', name: 'Carbon-12', symbol: '¹²C', z: 6, n: 6, a: 12, massU: 12.000000, category: 'fusion' },
  { id: 'n14', name: 'Nitrogen-14', symbol: '¹⁴N', z: 7, n: 7, a: 14, massU: 14.003074, category: 'fusion' },
  { id: 'o16', name: 'Oxygen-16', symbol: '¹⁶O', z: 8, n: 8, a: 16, massU: 15.994915, category: 'fusion' },
  { id: 'ca40', name: 'Calcium-40', symbol: '⁴⁰Ca', z: 20, n: 20, a: 40, massU: 39.962591, category: 'stable' },
  { id: 'fe56', name: 'Iron-56', symbol: '⁵⁶Fe', z: 26, n: 30, a: 56, massU: 55.934937, category: 'stable' },
  { id: 'ni62', name: 'Nickel-62', symbol: '⁶²Ni', z: 28, n: 34, a: 62, massU: 61.928345, category: 'stable' },
  { id: 'ag108', name: 'Silver-108', symbol: '¹⁰⁸Ag', z: 47, n: 61, a: 108, massU: 107.905956, category: 'stable' },
  { id: 'au197', name: 'Gold-197', symbol: '¹⁹⁷Au', z: 79, n: 118, a: 197, massU: 196.966569, category: 'fission' },
  { id: 'pb208', name: 'Lead-208', symbol: '²⁰⁸Pb', z: 82, n: 126, a: 208, massU: 207.976652, category: 'fission' },
  { id: 'u235', name: 'Uranium-235', symbol: '²³⁵U', z: 92, n: 143, a: 235, massU: 235.043930, category: 'fission' },
  { id: 'u238', name: 'Uranium-238', symbol: '²³⁸U', z: 92, n: 146, a: 238, massU: 238.050788, category: 'fission' },
];

export const BindingEnergyLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('fe56');

  const selectedNuclide = NUCLIDE_LIST.find((n) => n.id === selectedId) || NUCLIDE_LIST[8];

  // Rest masses in u
  const mH = 1.007825; // mass of neutral 1H atom (mp + me)
  const mn = 1.008665; // mass of neutron

  // Calculations:
  // Using neutral atomic mass method: delta_m = Z*m(1H) + N*mn - M_atom
  const theoreticalSumU = selectedNuclide.z * mH + selectedNuclide.n * mn;
  const massDefectU = theoreticalSumU - selectedNuclide.massU;
  const massDefectKg = massDefectU * 1.660539e-27;
  const totalEbMev = massDefectU * 931.494;
  const ebPerNucleonMev = totalEbMev / selectedNuclide.a;
  const totalEbJoules = totalEbMev * 1.602176634e-13;

  // Chart coordinates calculation (viewbox 0 0 600 240)
  // X: A from 0 to 240 mapped to [40, 560]
  // Y: B/A from 0 to 10 MeV mapped to [210, 30]
  const mapCoords = (a: number, bOverA: number) => {
    const x = 40 + (a / 240) * 520;
    const y = 210 - (bOverA / 9.5) * 180;
    return { x, y };
  };

  // Pre-calculate points for all nuclides to draw curve
  const points = NUCLIDE_LIST.map((nuc) => {
    const theo = nuc.z * mH + nuc.n * mn;
    const dm = theo - nuc.massU;
    const ba = (dm * 931.494) / nuc.a;
    return { ...nuc, ba, ...mapCoords(nuc.a, ba) };
  });

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#080C1F] p-5 sm:p-6 shadow-2xl space-y-6">
      {/* Simulation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-sky-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-400 uppercase">
              Simulation 27.03
            </span>
            <span className="text-xs font-semibold text-slate-300">
              Interactive Mass Defect &amp; Binding Energy Explorer
            </span>
          </div>
          <h3 className="text-lg font-bold text-white mt-1">
            The Binding Energy per Nucleon (<InlineMath math="B/A" />) Curve
          </h3>
        </div>

        {/* Selected Nuclide Metric Capsule */}
        <div className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-3 self-start sm:self-auto font-mono text-xs">
          <span className="text-slate-400">{selectedNuclide.name}</span>
          <span className="font-extrabold text-amber-300 text-sm">{ebPerNucleonMev.toFixed(3)} MeV/nucleon</span>
        </div>
      </div>

      {/* Preset Nuclide Selection Buttons */}
      <div className="space-y-1.5">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          Select Nuclide to Inspect Mass Defect &amp; Position on Curve:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {NUCLIDE_LIST.map((nuc) => {
            const isSelected = nuc.id === selectedId;
            return (
              <button
                key={nuc.id}
                onClick={() => setSelectedId(nuc.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/30 border border-amber-400'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                }`}
              >
                {nuc.symbol}
              </button>
            );
          })}
        </div>
      </div>

      {/* SVG Interactive B/A Curve Chart */}
      <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 overflow-x-auto">
        <div className="min-w-[540px]">
          <svg viewBox="0 0 600 240" className="w-full h-auto select-none">
            {/* Grid & Axis Lines */}
            <line x1="40" y1="210" x2="570" y2="210" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="25" x2="40" y2="210" stroke="#334155" strokeWidth="1.5" />

            {/* Horizontal Grid lines (2, 4, 6, 8 MeV) */}
            {[2, 4, 6, 8].map((val) => {
              const y = 210 - (val / 9.5) * 180;
              return (
                <g key={`grid-y-${val}`}>
                  <line x1="40" y1={y} x2="570" y2={y} stroke="#1e293b" strokeDasharray="3 3" />
                  <text x="32" y={y + 4} fill="#64748b" fontSize="10" fontFamily="monospace" textAnchor="end">
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Vertical Grid lines (A = 50, 100, 150, 200) */}
            {[50, 100, 150, 200].map((val) => {
              const x = 40 + (val / 240) * 520;
              return (
                <g key={`grid-x-${val}`}>
                  <line x1={x} y1="25" x2={x} y2="210" stroke="#1e293b" strokeDasharray="3 3" />
                  <text x={x} y="225" fill="#64748b" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Axis Titles */}
            <text x="575" y="225" fill="#94a3b8" fontSize="10" fontFamily="monospace">
              Mass Number A &rarr;
            </text>
            <text x="45" y="20" fill="#94a3b8" fontSize="10" fontFamily="monospace">
              &uarr; B/A (MeV/nucleon)
            </text>

            {/* Regime Shading */}
            {/* Fusion Zone (0 to 30) */}
            <rect x="40" y="25" width={(30 / 240) * 520} height="185" fill="#38bdf8" fillOpacity="0.05" />
            <text x="50" y="195" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">
              FUSION ZONE
            </text>

            {/* Fission Zone (170 to 240) */}
            <rect x={40 + (170 / 240) * 520} y="25" width={(70 / 240) * 520} height="185" fill="#f87171" fillOpacity="0.05" />
            <text x={40 + (180 / 240) * 520} y="195" fill="#f87171" fontSize="9" fontFamily="monospace" fontWeight="bold">
              FISSION ZONE
            </text>

            {/* Connecting curve line */}
            <path
              d={points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '')}
              fill="none"
              stroke="#0284c7"
              strokeWidth="2.5"
            />

            {/* Peak plateau line around 8.8 MeV */}
            <line
              x1={40 + (40 / 240) * 520}
              y1={210 - (8.79 / 9.5) * 180}
              x2={40 + (70 / 240) * 520}
              y2={210 - (8.79 / 9.5) * 180}
              stroke="#fbbf24"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text x={40 + (56 / 240) * 520} y={210 - (8.79 / 9.5) * 180 - 8} fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              Peak: ⁵⁶Fe / ⁶²Ni (~8.8 MeV)
            </text>

            {/* Plot Points */}
            {points.map((p) => {
              const isSelected = p.id === selectedId;
              return (
                <g key={`pt-${p.id}`} className="cursor-pointer" onClick={() => setSelectedId(p.id)}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isSelected ? 6.5 : 3.5}
                    fill={isSelected ? '#fbbf24' : p.a === 4 || p.a === 12 || p.a === 16 ? '#38bdf8' : '#e2e8f0'}
                    stroke={isSelected ? '#ffffff' : '#0f172a'}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                  {isSelected && (
                    <text
                      x={p.x}
                      y={p.y - 10}
                      fill="#fbbf24"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {p.symbol} ({p.ba.toFixed(2)})
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Mathematical Breakdown of Selected Nuclide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2.5">
          <span className="text-sky-400 font-bold uppercase tracking-wider block text-[11px]">
            1. Constituent Nucleon Mass Sum vs. Bound Mass
          </span>
          <div className="space-y-1.5 text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Proton Count (Z):</span>
              <span className="text-white font-bold">{selectedNuclide.z}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Neutron Count (N):</span>
              <span className="text-white font-bold">{selectedNuclide.n}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Unbound Mass (<InlineMath math="Z m_H + N m_n" />):</span>
              <span className="text-rose-400 font-bold">{theoreticalSumU.toFixed(6)} u</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Actual Bound Atomic Mass (M):</span>
              <span className="text-sky-400 font-bold">{selectedNuclide.massU.toFixed(6)} u</span>
            </div>
            <div className="flex justify-between py-1 bg-amber-950/30 p-2 rounded border border-amber-500/20 text-amber-300 font-bold">
              <span>Nuclear Mass Defect (<InlineMath math="\Delta m" />):</span>
              <span>{massDefectU.toFixed(6)} u ({massDefectKg.toExponential(4)} kg)</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-2.5">
          <span className="text-emerald-400 font-bold uppercase tracking-wider block text-[11px]">
            2. Energy Conversion &amp; Per-Nucleon Stability
          </span>
          <div className="space-y-1.5 text-slate-300">
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Total Binding Energy (<InlineMath math="E_b = \Delta m \cdot c^2" />):</span>
              <span className="text-white font-bold">{totalEbMev.toFixed(2)} MeV</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Energy in Joules:</span>
              <span className="text-slate-300 font-bold">{totalEbJoules.toExponential(4)} J</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-900">
              <span className="text-slate-400">Nucleon Count (A):</span>
              <span className="text-white font-bold">{selectedNuclide.a}</span>
            </div>
            <div className="flex justify-between py-1 bg-emerald-950/40 p-2 rounded border border-emerald-500/30 text-emerald-200 font-extrabold text-sm">
              <span>Binding Energy per Nucleon (<InlineMath math="B/A" />):</span>
              <span>{ebPerNucleonMev.toFixed(3)} MeV/nucleon</span>
            </div>
          </div>
        </div>
      </div>

      {/* Physics Takeaways */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="rounded-xl border border-sky-500/20 bg-sky-950/10 p-3.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-sky-400 font-bold uppercase tracking-wider">
            <Flame className="w-4 h-4" />
            <span>Why Nuclear Fusion Releases Energy</span>
          </div>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            For light nuclei (<InlineMath math="A < 30" />), the <InlineMath math="B/A" /> curve climbs steeply from <InlineMath math="1.11\text{ MeV}" /> (Deuterium) to <InlineMath math="7.07\text{ MeV}" /> (Helium-4). When light nuclei fuse, the resulting product has a substantially higher <InlineMath math="B/A" />, converting the positive mass difference directly into kinetic energy.
          </p>
        </div>

        <div className="rounded-xl border border-rose-500/20 bg-rose-950/10 p-3.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-rose-400 font-bold uppercase tracking-wider">
            <Split className="w-4 h-4" />
            <span>Why Nuclear Fission Releases Energy</span>
          </div>
          <p className="text-slate-300 leading-relaxed text-[11px]">
            For heavy nuclei (<InlineMath math="A > 200" />), increasing Coulomb repulsion forces <InlineMath math="B/A" /> down to <InlineMath math="\sim 7.6\text{ MeV}" />. When a heavy nucleus splits into two intermediate fragments (<InlineMath math="A \sim 100–140" /> where <InlineMath math="B/A \sim 8.5\text{ MeV}" />), the jump in binding energy of <InlineMath math="\sim 0.9\text{ MeV/nucleon}" /> yields <InlineMath math="235 \times 0.9 \approx 200\text{ MeV}" /> per fission!
          </p>
        </div>
      </div>
    </div>
  );
};
export default BindingEnergyLab;
