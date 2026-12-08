import React, { useState } from 'react';
import { Flame, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ELECTROLYSIS_SCENARIOS } from './chemElectrochemistryEngine';
import { InlineMath } from './MathView';

export const Module09Electrolysis: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('aq_nacl_conc');
  const scenario =
    ELECTROLYSIS_SCENARIOS.find((s) => s.id === selectedId) || ELECTROLYSIS_SCENARIOS[1];

  return (
    <div className="space-y-6">
      {/* Product Prediction Rules */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          9.1 Electrolytic Product Selection: Competing Ions, Water &amp; Overpotential
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          In an electrolytic cell, an external DC source drives non-spontaneous redox changes: the <strong className="text-rose-300">negative cathode</strong> supplies electrons for reduction, while the <strong className="text-emerald-300">positive anode</strong> extracts electrons for oxidation. When multiple aqueous species compete at an electrode:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-cyan-300">
              At the Cathode (Reduction Competition)
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              The species with the <strong className="text-white">higher (more positive) reduction potential</strong> reduces first. Active alkali/alkaline-earth cations (<InlineMath math={String.raw`\text{Na}^+, \text{K}^+, \text{Ca}^{2+}, \text{Al}^{3+}`} />) have far lower <InlineMath math={String.raw`E^\circ`} /> than water, so water reduces to{' '}
              <InlineMath math={String.raw`\text{H}_2(g)`} /> in aqueous solution; noble/moderate ions (<InlineMath math={String.raw`\text{Cu}^{2+}, \text{Ag}^+, \text{Au}^{3+}`} />) plate out ahead of water.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="text-xs font-mono font-bold uppercase text-amber-300">
              At the Anode (Oxidation &amp; Overpotential)
            </div>
            <p className="text-[13.5px] text-[#CBD5E1] leading-relaxed">
              The species with the <strong className="text-white">lower reduction potential</strong> (easier to oxidise) reacts first. However, kinetic <strong className="text-amber-300">overpotential</strong> makes{' '}
              <InlineMath math={String.raw`\text{O}_2(g)`} /> evolution sluggish on carbon/Pt, so in concentrated brine (<InlineMath math={String.raw`\text{NaCl}(aq)`} />), <InlineMath math={String.raw`\text{Cl}^-`} /> oxidises to{' '}
              <InlineMath math={String.raw`\text{Cl}_2(g)`} /> instead of <InlineMath math={String.raw`\text{O}_2`} />! With an active copper anode, Cu itself dissolves before water or sulfate reacts.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 09: Electrolytic Cell Simulator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 09
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Flame className="w-5 h-5 text-amber-400" />
            Electrolytic Cell Product Prediction Studio
          </h3>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {ELECTROLYSIS_SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-all ${
                selectedId === item.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-[#050916] text-slate-300 border-white/10 hover:bg-white/5'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Live Cell Visualization + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-xl bg-[#040711] border border-white/10 p-4">
            <svg viewBox="0 0 460 220" className="w-full h-auto">
              {/* DC Battery Symbol Top */}
              <rect x="165" y="10" width="130" height="32" rx="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
              <text x="230" y="30" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="bold">
                DC Supply (+ Anode | − Cathode)
              </text>

              <path d="M 110 75 L 110 26 L 165 26" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
              <path d="M 350 75 L 350 26 L 295 26" fill="none" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Shared Cell Tank */}
              <rect x="45" y="75" width="370" height="125" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <rect x="49" y="105" width="362" height="91" rx="7" fill="rgba(6, 182, 212, 0.14)" />

              {/* Left Anode (+) */}
              <rect x="98" y="65" width="24" height="108" rx="4" fill="#059669" stroke="#34d399" strokeWidth="1.5" />
              <text x="110" y="191" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="bold">
                ANODE (+) · Oxidation
              </text>

              {/* Right Cathode (-) */}
              <rect x="338" y="65" width="24" height="108" rx="4" fill="#be123c" stroke="#fb7185" strokeWidth="1.5" />
              <text x="350" y="191" textAnchor="middle" fill="#fda4af" fontSize="10.5" fontWeight="bold">
                CATHODE (−) · Reduction
              </text>

              <text x="230" y="145" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="bold">
                {scenario.title}
              </text>
              <text x="230" y="162" textAnchor="middle" fill="#94a3b8" fontSize="9.5">
                {scenario.electrodeType}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs">
            <div className="rounded-xl bg-[#050916] border border-emerald-500/25 p-3.5 space-y-1">
              <div className="font-mono uppercase text-emerald-300 font-bold">
                Anode (+) Product: {scenario.anodeProduct}
              </div>
              <div className="font-mono text-white text-sm">{scenario.anodeReaction}</div>
            </div>

            <div className="rounded-xl bg-[#050916] border border-rose-500/25 p-3.5 space-y-1">
              <div className="font-mono uppercase text-rose-300 font-bold">
                Cathode (−) Product: {scenario.cathodeProduct}
              </div>
              <div className="font-mono text-white text-sm">{scenario.cathodeReaction}</div>
            </div>

            <div className="rounded-xl bg-[#050916] border border-white/10 p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-amber-300">
                <CheckCircle2 className="w-4 h-4" />
                Bath Change: {scenario.solutionTrend}
              </div>
              <p className="text-slate-300 leading-relaxed">{scenario.mechanismReason}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-3 flex items-start gap-2.5 text-xs text-slate-300">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            Compare <strong className="text-white">aqueous CuSO₄ on Pt</strong> (O₂ gas + acidic solution) vs <strong className="text-white">aqueous CuSO₄ on Cu</strong> (copper transfers from anode to cathode with constant [Cu²⁺]) — changing the electrode material changes the anode chemistry completely!
          </span>
        </div>
      </section>
    </div>
  );
};
