import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { BlockMath, InlineMath } from './MathView';
import { evaluateIronCorrosionDriving } from './chemElectrochemistryEngine';

export const Module12Corrosion: React.FC = () => {
  const [pH, setPH] = useState<number>(6.0);
  const [protection, setProtection] = useState<'none' | 'Zn' | 'Mg' | 'Sn'>('none');

  const res = evaluateIronCorrosionDriving({
    pH,
    pO2_bar: 0.21,
    fe2Activity: 1e-6,
    protectionMetal: protection,
  });

  return (
    <div className="space-y-6">
      {/* Mechanism */}
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          12.1 Corrosion as a Localised Short-Circuited Galvanic Cell
        </h3>
        <p className="text-[14.5px] leading-relaxed text-[#D8E1F0]">
          Corrosion is spontaneous electrochemical oxidation of a metal into unwanted surface oxides/hydroxides. On moist iron exposed to dissolved <InlineMath math={String.raw`\text{CO}_2`} /> and <InlineMath math={String.raw`\text{O}_2`} />, strained or oxygen-depleted spots act as micro-anodes while oxygen-rich zones act as micro-cathodes:
        </p>

        <div className="rounded-xl bg-[#040711] border border-white/10 p-4 space-y-2">
          <BlockMath math={String.raw`\text{Anode: } 2\text{Fe}(s) \longrightarrow 2\text{Fe}^{2+}(aq) + 4e^- \qquad (E^\circ_{\text{Fe}^{2+}/\text{Fe}} = -0.44\ \text{V})`} />
          <BlockMath math={String.raw`\text{Cathode: } \text{O}_2(g) + 4\text{H}^+(aq) + 4e^- \longrightarrow 2\text{H}_2\text{O}(l) \qquad (E^\circ = +1.23\ \text{V})`} />
          <p className="text-xs text-slate-300 text-center">
            Dissolved <InlineMath math={String.raw`\text{Fe}^{2+}`} /> is then oxidised by atmospheric <InlineMath math={String.raw`\text{O}_2`} /> into flaky hydrated ferric oxide (rust), <InlineMath math={String.raw`\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}`} />, regenerating <InlineMath math={String.raw`\text{H}^+`} /> so rusting continues autocatalytically!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-emerald-300">
              Sacrificial Protection (Zn / Mg)
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Attaching or galvanising with a metal having a <strong className="text-white">more negative</strong> reduction potential (<InlineMath math={String.raw`\text{Zn} = -0.76\ \text{V}`} />, <InlineMath math={String.raw`\text{Mg} = -2.36\ \text{V}`} />) forces the active metal to act as the sacrificial anode, protecting iron even where the coating is scratched!
            </p>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-rose-300">
              Why Tin Coating Fails When Scratched
            </div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Tin has <InlineMath math={String.raw`E^\circ(\text{Sn}^{2+}/\text{Sn}) = -0.14\ \text{V} > -0.44\ \text{V}`} /> (less active than Fe). While intact it acts as a physical barrier, but once scratched, iron becomes the anode and corrodes <strong className="text-white">faster</strong> than uncoated iron!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 12: Electrochemical Corrosion Simulator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 12
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            Electrochemical Corrosion &amp; Cathodic Protection Simulator
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Water Film pH (Dissolved CO₂ / Acid Rain vs Alkaline)</span>
              <span className="font-mono font-bold text-amber-300">pH = {pH.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={2}
              max={11}
              step={0.5}
              value={pH}
              onChange={(e) => setPH(parseFloat(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
            <p className="text-slate-400">
              Lower pH increases <InlineMath math={String.raw`E(\text{O}_2/\text{H}_2\text{O})`} />, driving faster corrosion; alkaline pH (<InlineMath math=">9" />) passivates iron.
            </p>
          </div>

          <div className="rounded-xl bg-[#050916] border border-white/10 p-4 space-y-2">
            <span className="text-slate-300 block">Protection / Coating Strategy</span>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'none' as const, label: 'Bare Iron' },
                { id: 'Zn' as const, label: 'Galvanised (Zn)' },
                { id: 'Mg' as const, label: 'Mg Sacrificial' },
                { id: 'Sn' as const, label: 'Scratched Tin (Sn)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setProtection(opt.id)}
                  className={`py-1.5 px-2.5 rounded-lg font-semibold border cursor-pointer ${
                    protection === opt.id
                      ? 'bg-amber-500 text-black border-amber-400 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <div className="text-slate-400 font-mono">O₂ Cathode Potential</div>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-0.5">
              +{res.E_O2_cathode_V.toFixed(3)} V
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-white/10 p-3.5">
            <div className="text-slate-400 font-mono">Corrosion Cell Driving EMF</div>
            <div className="text-lg font-bold font-mono text-amber-300 mt-0.5">
              +{res.E_cell_corrosion_V.toFixed(3)} V
            </div>
          </div>

          <div className="rounded-xl bg-[#040711] border border-emerald-500/25 p-3.5 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <div>
              <div className="text-white font-semibold">Active Anode:</div>
              <div className="text-slate-300 mt-0.5">{res.metalChosen}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
