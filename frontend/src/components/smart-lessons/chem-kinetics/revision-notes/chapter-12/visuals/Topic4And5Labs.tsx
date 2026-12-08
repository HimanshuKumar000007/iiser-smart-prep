import React, { useState } from 'react';
import {
  computeBoltzmannActivationFraction,
  computeArrheniusK2,
  solveArrheniusTwoTemperatures,
  computeCatalysisBoostFactor,
  computeReactionEnthalpyFromBarriers,
  computeCollisionTheoryRate,
} from '../../../chemKineticsEngine';
import { useCh12LabStyles } from './labTheme';

export const ArrheniusBoltzmannLab: React.FC = () => {
  const s = useCh12LabStyles();
  const [eaKj, setEaKj] = useState<number>(52);
  const [t1, setT1] = useState<number>(300);
  const [t2, setT2] = useState<number>(310);

  const f1 = computeBoltzmannActivationFraction(eaKj, t1);
  const f2 = computeBoltzmannActivationFraction(eaKj, t2);
  const k2OverK1 = computeArrheniusK2({ k1: 1, T1_K: t1, T2_K: t2, Ea_kJ_mol: eaKj });
  const verify = solveArrheniusTwoTemperatures({ k1: 1, T1_K: t1, k2: k2OverK1, T2_K: Math.max(t1 + 1, t2) });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 4 · Topic 4</span>
          <h4 className="text-sm sm:text-base font-bold">Arrhenius Rate Doubling &amp; Boltzmann Fraction Explorer</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setEaKj(52);
            setT1(300);
            setT2(310);
          }}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${s.btnNeutral}`}
        >
          Classic 10 K Doubling (52 kJ/mol)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Activation Energy E_a = {eaKj} kJ/mol</span>
          <input type="range" min={10} max={120} step={2} value={eaKj} onChange={(e) => setEaKj(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Temperature T₁ = {t1} K</span>
          <input type="range" min={260} max={340} step={5} value={t1} onChange={(e) => setT1(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Temperature T₂ = {t2} K</span>
          <input type="range" min={270} max={420} step={5} value={t2} onChange={(e) => setT2(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Active Tail Fraction at T₁ / T₂</div>
          <div className="text-xs font-bold text-cyan-400">{f1.toExponential(2)} → {f2.toExponential(2)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Arrhenius Rate Ratio k₂ / k₁</div>
          <div className="text-base font-bold text-amber-400">{k2OverK1.toFixed(2)}×</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">2-Point Inverse E_a Check</div>
          <div className="text-sm font-bold text-emerald-400">{verify.Ea_kJ_mol.toFixed(1)} kJ/mol</div>
        </div>
      </div>
    </div>
  );
};

export const CatalystProfileLab: React.FC = () => {
  const s = useCh12LabStyles();
  const [eaFwd, setEaFwd] = useState<number>(80);
  const [eaRev, setEaRev] = useState<number>(110);
  const [dropEa, setDropEa] = useState<number>(20);
  const [tempK, setTempK] = useState<number>(300);

  const clampedDrop = Math.min(dropEa, eaFwd - 5, eaRev - 5);
  const boost = computeCatalysisBoostFactor(clampedDrop, tempK);
  const enthUncat = computeReactionEnthalpyFromBarriers(eaFwd, eaRev);
  const enthCat = computeReactionEnthalpyFromBarriers(eaFwd - clampedDrop, eaRev - clampedDrop);

  return (
    <div className={s.shell}>
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Interactive Lab 5 · Topic 4</span>
        <h4 className="text-sm sm:text-base font-bold">Catalytic Barrier Reduction &amp; ΔH / Equilibrium Preservation Lab</h4>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-rose-400">Uncat E_a,f = {eaFwd} kJ</span>
          <input type="range" min={30} max={140} step={5} value={eaFwd} onChange={(e) => setEaFwd(Number(e.target.value))} className="w-full accent-rose-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Uncat E_a,b = {eaRev} kJ</span>
          <input type="range" min={30} max={160} step={5} value={eaRev} onChange={(e) => setEaRev(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Catalyst ΔE_a = {clampedDrop} kJ</span>
          <input type="range" min={5} max={45} step={5} value={dropEa} onChange={(e) => setDropEa(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">T = {tempK} K</span>
          <input type="range" min={250} max={600} step={25} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Forward &amp; Reverse Speedup</div>
          <div className="text-base font-bold text-emerald-400">{boost.speedupFactor > 1e6 ? boost.speedupFactor.toExponential(2) : Math.round(boost.speedupFactor).toLocaleString('en-IN')}×</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Δ_r H Uncatalysed = Catalysed</div>
          <div className="text-sm font-bold text-cyan-400">{enthUncat.deltaH_kJ_mol} kJ/mol ({enthCat.thermicity})</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Catalysed Barriers (E_a,f′ / E_a,b′)</div>
          <div className="text-sm font-bold text-amber-400">{eaFwd - clampedDrop} / {eaRev - clampedDrop} kJ/mol</div>
        </div>
      </div>
    </div>
  );
};

export const CollisionStericTheoryLab: React.FC = () => {
  const s = useCh12LabStyles();
  const [stericP, setStericP] = useState<number>(0.05);
  const [zLog, setZLog] = useState<number>(11);
  const [eaKj, setEaKj] = useState<number>(50);
  const [tempK, setTempK] = useState<number>(300);

  const coll = computeCollisionTheoryRate({
    stericP,
    Z_AB: Math.pow(10, zLog),
    Ea_kJ_mol: eaKj,
    T_K: tempK,
  });

  return (
    <div className={s.shell}>
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500">Interactive Lab 6 · Topic 5</span>
        <h4 className="text-sm sm:text-base font-bold">Collision Theory: Orientation Factor P, Z_AB &amp; Effective Rate</h4>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-rose-400">Steric Factor P = {stericP.toFixed(3)}</span>
          <input type="range" min={0.005} max={1.0} step={0.005} value={stericP} onChange={(e) => setStericP(Number(e.target.value))} className="w-full accent-rose-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Z_AB = 10^{zLog} M⁻¹ s⁻¹</span>
          <input type="range" min={9} max={12} step={1} value={zLog} onChange={(e) => setZLog(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">E_a = {eaKj} kJ/mol</span>
          <input type="range" min={10} max={100} step={5} value={eaKj} onChange={(e) => setEaKj(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">T = {tempK} K</span>
          <input type="range" min={250} max={500} step={25} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Effective Pre-Exponential A = P·Z_AB</div>
          <div className="text-sm font-bold text-cyan-400">{coll.A_effective.toExponential(2)} M⁻¹ s⁻¹</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Energy Fraction exp(−E_a/RT)</div>
          <div className="text-sm font-bold text-amber-400">{coll.boltzmannFraction.toExponential(2)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Predicted Rate Constant k</div>
          <div className="text-sm font-bold text-emerald-400">{coll.k.toExponential(2)} M⁻¹ s⁻¹</div>
        </div>
      </div>
    </div>
  );
};
