import { useState } from 'react';
import { RotateCcw, AlertTriangle, ShieldCheck, Flame, Scale, TrendingUp } from 'lucide-react';
import { InlineMath } from '../MathView';

export function ReversibleIrreversibleLab() {
  const [scenario, setScenario] = useState<'reversible_isothermal' | 'free_expansion' | 'thermal_conduction'>('reversible_isothermal');
  const [expansionRatio, setExpansionRatio] = useState<number>(2.0); // V_f / V_i
  const [tempK, setTempK] = useState<number>(300); // K
  const [heatConductedJ, setHeatConductedJ] = useState<number>(1000); // J
  const [tHotK, setTHotK] = useState<number>(500); // K
  const [tColdK, setTColdK] = useState<number>(300); // K

  const R = 8.314462;
  const moles = 1.0;

  // Scenario 1: Reversible Isothermal Expansion
  const wRevJ = moles * R * tempK * Math.log(expansionRatio);
  const qRevJ = wRevJ;
  const deltaSRevSys = moles * R * Math.log(expansionRatio);
  const deltaSRevSurr = -qRevJ / tempK;
  const deltaSRevUniv = deltaSRevSys + deltaSRevSurr; // 0.00 J/K!

  // Scenario 2: Irreversible Free Expansion into vacuum
  const wFreeJ = 0;
  const qFreeJ = 0;
  const deltaSFreeSys = moles * R * Math.log(expansionRatio);
  const deltaSFreeSurr = 0; // insulated
  const deltaSFreeUniv = deltaSFreeSys + deltaSFreeSurr; // > 0!
  const wLostFreeJ = tempK * deltaSFreeUniv;

  // Scenario 3: Heat transfer across finite temperature difference
  const deltaSCondCold = heatConductedJ / tColdK;
  const deltaSCondHot = -heatConductedJ / tHotK;
  const deltaSCondUniv = deltaSCondCold + deltaSCondHot; // > 0!
  const wLostCondJ = tColdK * deltaSCondUniv;

  // Active metrics based on scenario:
  let curSysS = deltaSRevSys;
  let curSurrS = deltaSRevSurr;
  let curUnivS = deltaSRevUniv;
  let curWorkJ = wRevJ;
  let curLostWorkJ = 0;

  if (scenario === 'free_expansion') {
    curSysS = deltaSFreeSys;
    curSurrS = deltaSFreeSurr;
    curUnivS = deltaSFreeUniv;
    curWorkJ = wFreeJ;
    curLostWorkJ = wLostFreeJ;
  } else if (scenario === 'thermal_conduction') {
    curSysS = deltaSCondCold;
    curSurrS = deltaSCondHot;
    curUnivS = deltaSCondUniv;
    curWorkJ = 0;
    curLostWorkJ = wLostCondJ;
  }

  const handleReset = () => {
    setScenario('reversible_isothermal');
    setExpansionRatio(2.0);
    setTempK(300);
    setHeatConductedJ(1000);
    setTHotK(500);
    setTColdK(300);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#120F08] via-[#0D0B1C] to-[#070A18] border border-amber-500/30 shadow-2xl space-y-5 font-heading">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Scale className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Reversible vs Irreversible Process &amp; Entropy Laboratory
            </h4>
            <p className="text-[11.5px] text-white/50 flex flex-wrap items-center gap-1.5">
              Comparative demonstration of the Principle of Increase of Entropy (<InlineMath math="\Delta S_{\text{univ}} \ge 0" />) &amp; Gouy-Stodola lost work
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-wrap rounded-xl bg-white/5 p-1 border border-white/10 text-xs font-mono">
            <button
              onClick={() => setScenario('reversible_isothermal')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                scenario === 'reversible_isothermal'
                  ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Reversible Expansion
            </button>
            <button
              onClick={() => setScenario('free_expansion')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                scenario === 'free_expansion'
                  ? 'bg-purple-500 text-white font-bold shadow-md shadow-purple-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Free Expansion (Vacuum)
            </button>
            <button
              onClick={() => setScenario('thermal_conduction')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                scenario === 'thermal_conduction'
                  ? 'bg-cyan-500 text-black font-bold shadow-md shadow-cyan-500/20'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Heat Conduction (ΔT)
            </button>
          </div>
          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 transition-all cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Visual Scenario Card & Entropy Bar Chart */}
        <div className="lg:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold uppercase tracking-wider text-amber-400">
              Entropy Balance &amp; Universe Dissipation
            </span>
            <span className={`font-mono font-bold ${scenario === 'reversible_isothermal' ? 'text-emerald-400' : 'text-purple-300'}`}>
              {scenario === 'reversible_isothermal' ? 'ΔS_univ = 0.00 J/K (Reversible)' : `ΔS_univ = +${curUnivS.toFixed(2)} J/K (Irreversible)`}
            </span>
          </div>

          {/* Interactive Entropy Flow Diagram */}
          <div className="w-full h-44 rounded-xl border border-white/10 bg-black/60 p-4 flex flex-col justify-between select-none">
            {/* Visual Process Representation */}
            {scenario === 'reversible_isothermal' && (
              <div className="text-xs text-white/80 space-y-1 font-mono">
                <span className="text-amber-400 font-bold block">Quasi-Static Isothermal Expansion (Weights Removed Grain-by-Grain)</span>
                <p className="text-white/60 font-sans text-[11px]">
                  P_sys = P_ext at every moment. System absorbs Q_rev = {qRevJ.toFixed(0)} J from reservoir at {tempK} K, delivering maximum work W_max = {wRevJ.toFixed(0)} J.
                </p>
                <p className="text-emerald-300 font-bold">
                  ΔS_sys (+{deltaSRevSys.toFixed(2)} J/K) + ΔS_surr (-{deltaSRevSys.toFixed(2)} J/K) = 0.00 J/K!
                </p>
              </div>
            )}

            {scenario === 'free_expansion' && (
              <div className="text-xs text-white/80 space-y-1 font-mono">
                <span className="text-purple-400 font-bold block">Unrestrained Free Expansion into Vacuum (Joule / Gay-Lussac)</span>
                <p className="text-white/60 font-sans text-[11px]">
                  Rigid insulated container. Partition removed: gas rushes into vacuum against zero external pressure (P_ext = 0).
                </p>
                <p className="text-amber-300 font-bold">
                  Q = 0, W = 0, ΔU = 0, T_f = T_i = {tempK} K. Yet ΔS_univ = +{deltaSFreeUniv.toFixed(2)} J/K!
                </p>
                <p className="text-rose-400 text-[11px]">
                  Lost work opportunity: W_lost = T_0 · ΔS_univ = {wLostFreeJ.toFixed(0)} J.
                </p>
              </div>
            )}

            {scenario === 'thermal_conduction' && (
              <div className="text-xs text-white/80 space-y-1 font-mono">
                <span className="text-cyan-400 font-bold block">Heat Conduction Across Finite Temperature Difference</span>
                <p className="text-white/60 font-sans text-[11px]">
                  Heat Q = {heatConductedJ} J flows spontaneously from hot reservoir ({tHotK} K) to cold reservoir ({tColdK} K).
                </p>
                <p className="text-cyan-300 font-bold">
                  ΔS_hot = -{Math.abs(deltaSCondHot).toFixed(2)} J/K | ΔS_cold = +{deltaSCondCold.toFixed(2)} J/K
                </p>
                <p className="text-purple-300">
                  Net entropy generated: ΔS_univ = +{deltaSCondUniv.toFixed(2)} J/K &gt; 0.
                </p>
              </div>
            )}

            {/* Visual Entropy Balance Bars */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-[10px] font-mono text-white/50">
                <span>System: {curSysS.toFixed(2)} J/K</span>
                <span>Surroundings: {curSurrS.toFixed(2)} J/K</span>
                <span className="text-emerald-400 font-bold">Universe: {curUnivS.toFixed(2)} J/K</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/10 flex overflow-hidden">
                <div
                  className="bg-cyan-400 h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(5, (Math.abs(curSysS) / 15) * 50))}%` }}
                />
                <div
                  className="bg-purple-500 h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(0, (curUnivS / 15) * 50))}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Controls Column */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-sans text-xs">
          {scenario !== 'thermal_conduction' ? (
            <>
              {/* Expansion Ratio Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Expansion Volume Ratio (V_f / V_i):</span>
                  <span className="font-mono text-amber-300 font-bold">{expansionRatio.toFixed(1)}×</span>
                </div>
                <input
                  type="range"
                  min="1.2"
                  max="6.0"
                  step="0.2"
                  value={expansionRatio}
                  onChange={(e) => setExpansionRatio(parseFloat(e.target.value))}
                  className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              {/* Temperature Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Isothermal Temperature (T):</span>
                  <span className="font-mono text-cyan-300 font-bold">{tempK} K</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="500"
                  step="10"
                  value={tempK}
                  onChange={(e) => setTempK(parseInt(e.target.value, 10))}
                  className="w-full accent-cyan-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </>
          ) : (
            <>
              {/* Hot Reservoir Temp */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Hot Reservoir (T_H):</span>
                  <span className="font-mono text-red-400 font-bold">{tHotK} K</span>
                </div>
                <input
                  type="range"
                  min="350"
                  max="800"
                  step="25"
                  value={tHotK}
                  onChange={(e) => setTHotK(parseInt(e.target.value, 10))}
                  className="w-full accent-red-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              {/* Cold Reservoir Temp */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Cold Reservoir (T_C):</span>
                  <span className="font-mono text-blue-400 font-bold">{tColdK} K</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="350"
                  step="10"
                  value={tColdK}
                  onChange={(e) => setTColdK(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>

              {/* Heat Transferred */}
              <div className="space-y-1">
                <div className="flex justify-between text-white/80">
                  <span>Heat Conducted (Q):</span>
                  <span className="font-mono text-amber-300 font-bold">{heatConductedJ} J</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="3000"
                  step="100"
                  value={heatConductedJ}
                  onChange={(e) => setHeatConductedJ(parseInt(e.target.value, 10))}
                  className="w-full accent-amber-500 h-1.5 bg-white/10 rounded cursor-pointer"
                />
              </div>
            </>
          )}

          <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-[11px] text-white/70 font-sans space-y-1">
            <span className="font-bold text-amber-300 block font-heading">Second Law Axiom:</span>
            <p>
              In every spontaneous natural process, the total entropy of the universe strictly increases (<span className="font-mono text-cyan-300">ΔS_univ &gt; 0</span>). Reversibility is an ideal limit (<span className="font-mono text-emerald-300">ΔS_univ = 0</span>).
            </p>
          </div>
        </div>
      </div>

      {/* Results Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">ΔS_universe</span>
          <span className={`text-base sm:text-lg font-bold font-mono ${curUnivS === 0 ? 'text-emerald-400' : 'text-purple-300'}`}>
            {curUnivS === 0 ? '0.00 J/K' : `+${curUnivS.toFixed(2)} J/K`}
          </span>
          <span className="text-[10px] text-white/40 block">Total entropy shift</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Work Delivered W</span>
          <span className="text-base sm:text-lg font-bold font-mono text-cyan-300">
            {curWorkJ.toFixed(0)} J
          </span>
          <span className="text-[10px] text-white/40 block">{scenario === 'reversible_isothermal' ? 'Maximum possible' : '0 J (Wasted)'}</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] font-mono text-white/50 block">Lost Work (Exergy Loss)</span>
          <span className="text-base sm:text-lg font-bold font-mono text-rose-400">
            {curLostWorkJ.toFixed(0)} J
          </span>
          <span className="text-[10px] text-white/40 block">W_lost = T_0 · ΔS_univ</span>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-emerald-500/30 text-center">
          <span className="text-[10px] font-mono text-emerald-400/80 block flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            Process Classification
          </span>
          <span className="text-base sm:text-lg font-bold font-mono text-emerald-400">
            {scenario === 'reversible_isothermal' ? 'REVERSIBLE' : 'IRREVERSIBLE'}
          </span>
          <span className="text-[10px] text-white/40 block">Thermodynamic path</span>
        </div>
      </div>
    </div>
  );
}
