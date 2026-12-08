import { useState, useMemo } from 'react';
import { Layers, Search, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import katex from 'katex';
import { DERIVED_UNITS, DIMENSIONLESS_NAMED_UNITS } from './siDetailedReadData';

export function SiDerivedUnitExpander() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeUnitSymbol, setActiveUnitSymbol] = useState<string>('N');

  const filtered = useMemo(() => {
    if (!searchTerm.trim()) return DERIVED_UNITS;
    const q = searchTerm.toLowerCase();
    return DERIVED_UNITS.filter(
      (u) =>
        u.quantity.toLowerCase().includes(q) ||
        u.unitName.toLowerCase().includes(q) ||
        u.symbol.toLowerCase().includes(q) ||
        u.baseUnitExpression.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const activeUnit = useMemo(() => {
    return DERIVED_UNITS.find((u) => u.symbol === activeUnitSymbol) || DERIVED_UNITS[4]; // Default Newton
  }, [activeUnitSymbol]);

  const renderMath = (latex: string, isBlock = false) => {
    try {
      return katex.renderToString(latex, { displayMode: isBlock, throwOnError: false });
    } catch {
      return latex;
    }
  };

  return (
    <div className="space-y-5 my-4">
      {/* Unit Selector Ribbon */}
      <div className="space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-white/50 block font-heading">
          Select Derived Unit to Inspect Base Unit Breakdown:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {DERIVED_UNITS.map((u) => (
            <button
              key={u.symbol}
              onClick={() => setActiveUnitSymbol(u.symbol)}
              className={`px-2.5 py-1 rounded-lg text-[12px] font-mono transition-all cursor-pointer border ${
                activeUnitSymbol === u.symbol
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 font-bold'
                  : 'bg-white/5 text-white/70 border-white/5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {u.symbol} ({u.unitName})
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Deconstruction Showcase */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#0F162D] border border-white/10 space-y-4 shadow-lg">
        <div className="flex items-center justify-between pb-3 border-b border-white/10 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <h4 className="text-[14px] sm:text-[15px] font-bold text-white font-heading">
              Deconstructing: <span className="text-cyan-300 font-mono">{activeUnit.unitName} ({activeUnit.symbol})</span>
            </h4>
          </div>
          <span className="text-[11px] font-mono text-white/50 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
            Physical Quantity: {activeUnit.quantity}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-[#080C1E] border border-white/5">
            <span className="text-[10.5px] uppercase text-white/40 block mb-1">Defining Equation</span>
            <div
              className="text-[14px] text-cyan-300 font-mono"
              dangerouslySetInnerHTML={{ __html: renderMath(activeUnit.relationLatex, true) }}
            />
            <span className="text-[11px] text-white/50 mt-1 block font-sans">{activeUnit.definingRelation}</span>
          </div>

          <div className="p-3 rounded-xl bg-[#080C1E] border border-cyan-500/30">
            <span className="text-[10.5px] uppercase text-cyan-400 block mb-1 font-bold">Base Unit Expression</span>
            <div
              className="text-[15px] text-white font-mono font-bold"
              dangerouslySetInnerHTML={{ __html: renderMath(activeUnit.baseLatex, true) }}
            />
            <span className="text-[11px] text-cyan-300/70 mt-1 block font-mono">{activeUnit.baseUnitExpression}</span>
          </div>

          <div className="p-3 rounded-xl bg-[#080C1E] border border-white/5 text-left">
            <span className="text-[10.5px] uppercase text-white/40 block mb-1 text-center">Physical Meaning</span>
            <p className="text-[12.5px] text-white/80 leading-snug">
              {activeUnit.physicalSignificance}
            </p>
          </div>
        </div>
      </div>

      {/* Comprehensive Derived Units Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            <h4 className="text-[13.5px] font-bold text-white font-heading">
              Complete Reference Table: 15 Core SI Derived Units
            </h4>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-white/40 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter derived units..."
              className="bg-[#0A0E20] border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-[12px] text-white placeholder:text-white/30 outline-none focus:border-cyan-400 w-44 sm:w-56"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0F22]">
          <table className="w-full text-left text-[12.5px] sm:text-[13px] border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-[11px] uppercase font-heading bg-white/[0.02]">
                <th className="py-3 px-3.5">Physical Quantity</th>
                <th className="py-3 px-3">Unit Name</th>
                <th className="py-3 px-3">Symbol</th>
                <th className="py-3 px-3">Defining Formula</th>
                <th className="py-3 px-3.5 text-cyan-300 font-mono">Expression in SI Base Units</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80 font-sans">
              {filtered.map((item) => (
                <tr
                  key={item.symbol}
                  onClick={() => setActiveUnitSymbol(item.symbol)}
                  className={`hover:bg-white/[0.04] cursor-pointer transition-colors ${
                    activeUnitSymbol === item.symbol ? 'bg-cyan-500/10' : ''
                  }`}
                >
                  <td className="py-2.5 px-3.5 font-medium text-white">{item.quantity}</td>
                  <td className="py-2.5 px-3">{item.unitName}</td>
                  <td className="py-2.5 px-3">
                    <span className="font-mono font-bold text-cyan-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {item.symbol}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-[11.5px] text-white/60">
                    {item.definingRelation}
                  </td>
                  <td className="py-2.5 px-3.5 font-mono font-bold text-cyan-200">
                    <div
                      dangerouslySetInnerHTML={{ __html: renderMath(item.baseLatex) }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Special Dimensionless Derived Units Card (Radian & Steradian) */}
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-violet-950/30 to-[#0C1226] border border-violet-500/20 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <h4 className="text-[13.5px] font-bold text-violet-300 font-heading">
            Special Named Dimensionless Derived Units: Radian (rad) and Steradian (sr)
          </h4>
        </div>
        <p className="text-[13px] text-white/75 leading-relaxed">
          In 1995, the 20th CGPM formally eliminated the old separate category of "supplementary units" and reclassified the <strong>radian (rad)</strong> and <strong>steradian (sr)</strong> as named dimensionless derived units. Because they are defined as geometric ratios (arc length divided by radius: s/r [m/m = 1], and surface area divided by radius squared: A/r² [m²/m² = 1]), their physical dimensions are strictly [M⁰ L⁰ T⁰] = 1.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {DIMENSIONLESS_NAMED_UNITS.map((u) => (
            <div key={u.symbol} className="p-3 rounded-xl bg-[#060A1A] border border-white/5 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-white font-bold text-[13px]">{u.quantity} ({u.unit})</span>
                <span className="font-mono text-cyan-400 font-bold bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">{u.symbol}</span>
              </div>
              <div className="text-[11.5px] text-white/50 font-mono">Ratio: {u.ratio} ({u.baseUnit})</div>
              <p className="text-[12px] text-white/70">{u.notes}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Same Base Units, Different Physical Quantities Card */}
      <div className="p-4 rounded-xl bg-[#090D1E] border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-300 font-bold text-[13px] font-heading">
          <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Why Can Different Physical Quantities Share the Same Base-Unit Expression?</span>
        </div>
        <p className="text-[12.5px] text-white/75 leading-relaxed">
          Base-unit deconstruction only reveals dimensional ingredients, not physical directionality or character. For example:
        </p>
        <ul className="text-[12.5px] text-white/80 space-y-1.5 pl-4 list-disc">
          <li>
            <strong>Work and Torque:</strong> Both reduce to <span className="font-mono text-cyan-300">kg · m² · s⁻²</span>. However, work is a scalar energy (force parallel to displacement) measured in <strong>joules (J)</strong>, whereas torque is a rotational vector moment (force perpendicular to lever arm) measured in <strong>newton-metres (N·m)</strong>. By strict SI convention, torque is NEVER written in joules!
          </li>
          <li>
            <strong>Frequency and Angular Velocity:</strong> Both reduce to <span className="font-mono text-cyan-300">s⁻¹</span>. Hertz (Hz) is reserved exclusively for periodic phenomena (cycles per second), while angular velocity uses <strong>rad/s</strong> and radioactive activity uses the <strong>becquerel (Bq)</strong>.
          </li>
        </ul>
      </div>
    </div>
  );
}
