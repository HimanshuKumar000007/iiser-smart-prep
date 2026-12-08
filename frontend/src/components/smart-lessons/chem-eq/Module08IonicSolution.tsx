import React, { useState } from 'react';
import { Sliders, Zap, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from './MathView';
import { VALIDATED_KW_TABLE, computeWeakAcidPH } from './chemEqEngine';

type SoluteType = 'strong_hcl' | 'weak_ch3cooh' | 'nonelectrolyte_glucose' | 'pure_water';

export const Module08IonicSolution: React.FC = () => {
  const [solute, setSolute] = useState<SoluteType>('pure_water');
  const [tempIdx, setTempIdx] = useState<number>(2); // 25 °C index
  const [concLog, setConcLog] = useState<number>(-1); // 0.1 M

  const kwEntry = VALIDATED_KW_TABLE[tempIdx] ?? VALIDATED_KW_TABLE[2];
  const conc = Math.pow(10, concLog);
  let H = Math.sqrt(kwEntry.Kw);
  let alphaPct = 0;

  if (solute === 'strong_hcl') {
    H = 0.5 * (conc + Math.sqrt(conc * conc + 4 * kwEntry.Kw));
    alphaPct = 100;
  } else if (solute === 'weak_ch3cooh') {
    const res = computeWeakAcidPH(conc, 1.8e-5, kwEntry.Kw);
    H = res.exactWithWaterH;
    alphaPct = res.alphaPct;
  } else if (solute === 'nonelectrolyte_glucose') {
    H = Math.sqrt(kwEntry.Kw);
    alphaPct = 0;
  }

  const OH = kwEntry.Kw / H;
  const pH = -Math.log10(H);
  const pOH = -Math.log10(OH);

  return (
    <div className="space-y-6 text-[#CAD4E5]">
      <section className="rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
          <Zap className="w-4 h-4" />
          8.1 Electrolytes, Autoionization of Water (<InlineMath math="K_w" />) &amp; the <InlineMath math="\text{pH}" /> Scale
        </div>
        <p className="text-[14.5px] sm:text-[15px] leading-relaxed">
          Substances that produce mobile hydrated ions in water conduct electricity as{' '}
          <strong className="text-white">electrolytes</strong>: <strong className="text-cyan-300">strong</strong>{' '}
          electrolytes (<InlineMath math="\text{HCl}, \text{NaOH}, \text{NaCl}" />) ionize/dissociate essentially
          completely (<InlineMath math="\alpha \approx 1" />), <strong className="text-amber-300">weak</strong>{' '}
          electrolytes (<InlineMath math="\text{CH}_3\text{COOH}, \text{NH}_3" />) partially ionize (<InlineMath math="\alpha \ll 1" />),
          and <strong className="text-slate-300">nonelectrolytes</strong> (glucose, urea) stay molecular.
        </p>
        <BlockMath math={String.raw`2\,\text{H}_2\text{O}(l) \rightleftharpoons \text{H}_3\text{O}^+(aq) + \text{OH}^-(aq), \qquad K_w = [\text{H}_3\text{O}^+][\text{OH}^-]`} />
        <BlockMath math={String.raw`\text{pH} = -\log_{10} a_{\text{H}_3\text{O}^+}, \qquad \text{pOH} = -\log_{10} a_{\text{OH}^-}, \qquad \text{pH} + \text{pOH} = \text{p}K_w`} />
        <p className="text-[13.5px] text-slate-300 leading-relaxed">
          Because water autoionization is endothermic (<InlineMath math="\Delta H^\circ \approx +55.8\text{ kJ mol}^{-1}" />),
          heating water <strong className="text-white">increases <InlineMath math="K_w" /></strong> and shifts
          exact neutrality (<InlineMath math="[\text{H}_3\text{O}^+] = [\text{OH}^-] \implies \text{pH}_{\text{neutral}} = \frac{1}{2}\text{p}K_w" />)
          below <InlineMath math="7.00" />!
        </p>
      </section>

      {/* Lab 08: Electrolyte & Water Ionization Explorer */}
      <section className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-[#101325] to-[#080C1A] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 08 · Electrolyte and Water Ionization Explorer
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
              Test Validated Experimental <InlineMath math="K_w(T)" /> Data &amp; Logarithmic <InlineMath math="\text{pH}/\text{pOH}" />
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['pure_water', 'Pure Water'],
                ['strong_hcl', 'Strong (HCl)'],
                ['weak_ch3cooh', 'Weak (CH₃COOH)'],
                ['nonelectrolyte_glucose', 'Nonelectrolyte'],
              ] as [SoluteType, string][]
            ).map(([s, lbl]) => (
              <button
                key={s}
                type="button"
                onClick={() => setSolute(s)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  solute === s
                    ? 'bg-amber-500 text-black border-amber-400'
                    : 'bg-white/5 text-white/70 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span>Validated Water Temperature (IUPAC/CRC)</span>
                <span className="font-mono text-amber-300 font-bold">{kwEntry.tempC} °C ({kwEntry.source})</span>
              </div>
              <input type="range" min={0} max={VALIDATED_KW_TABLE.length - 1} step={1} value={tempIdx} onChange={(e) => setTempIdx(parseInt(e.target.value, 10))} className="w-full accent-amber-400 cursor-pointer" />
            </div>
            {solute !== 'pure_water' && (
              <div>
                <div className="flex justify-between mb-1">
                  <span>Analytical Concentration log₁₀ C</span>
                  <span className="font-mono text-cyan-300 font-bold">C = {conc.toExponential(1)} M</span>
                </div>
                <input type="range" min={-5} max={0} step={0.5} value={concLog} onChange={(e) => setConcLog(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916] p-4 font-mono space-y-1.5">
            <div className="flex justify-between">
              <span>K_w({kwEntry.tempC} °C) = {kwEntry.Kw.toExponential(2)}</span>
              <span>Neutral pH = {kwEntry.neutralPH.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>[H₃O⁺] = {H.toExponential(2)} M</span>
              <span>[OH⁻] = {OH.toExponential(2)} M</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold pt-1 border-t border-white/10">
              <span className="text-amber-300">pH = {pH.toFixed(2)}</span>
              <span className="text-cyan-300">pOH = {pOH.toFixed(2)}</span>
              <span className="text-emerald-300">α = {alphaPct.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Logarithmic pH Scale Bar */}
        <div className="rounded-xl border border-white/10 bg-[#060916] p-3.5 space-y-1.5 text-xs">
          <div className="flex justify-between font-mono text-[11px] text-slate-400">
            <span>Acidic (pH &lt; {kwEntry.neutralPH.toFixed(2)})</span>
            <span className="text-emerald-300 font-bold">Neutral ({kwEntry.neutralPH.toFixed(2)})</span>
            <span>Basic (pH &gt; {kwEntry.neutralPH.toFixed(2)})</span>
          </div>
          <div className="relative h-3 rounded-full bg-gradient-to-r from-rose-500 via-emerald-400 to-indigo-500">
            <div
              className="absolute -top-1 w-4 h-5 rounded-md bg-white border-2 border-black shadow"
              style={{ left: `calc(${Math.max(0, Math.min(100, (pH / 14) * 100))}% - 8px)` }}
            />
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-rose-500/20 bg-rose-500/[0.05] p-4 flex gap-3 items-start">
        <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-slate-300">
          <strong className="text-rose-300">Exam Trap · Neutral Does Not Always Mean pH = 7:</strong> At{' '}
          <InlineMath math="100\,^\circ\text{C}" />, pure water has <InlineMath math="K_w \approx 5.13 \times 10^{-13}" />{' '}
          so <InlineMath math="[\text{H}_3\text{O}^+] = [\text{OH}^-]" /> occurs at <InlineMath math="\text{pH} \approx 6.15" />!
          It is still completely neutral. Also, pH is not trapped inside <InlineMath math="0\text{–}14" /> (<InlineMath math="2\text{ M HCl}" /> can have negative pH).
        </p>
      </div>
    </div>
  );
};
