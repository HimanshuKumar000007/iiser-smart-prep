import React, { useState } from 'react';
import {
  computeStoichiometricRates,
  solveInitialRatesOrders,
  evaluateFirstOrder,
  computeGasPhaseFirstOrderK,
  evaluateNthOrder,
  inferOrderFromHalfLives,
  computeParallelFirstOrder,
  formatRateConstantUnit,
} from '../../../chemKineticsEngine';
import { useCh12LabStyles } from './labTheme';

export const InitialRatesOrderLab: React.FC = () => {
  const s = useCh12LabStyles();
  const [rateNo2, setRateNo2] = useState<number>(0.04);
  const [a2Rate, setA2Rate] = useState<number>(0.08);
  const [b2Rate, setB2Rate] = useState<number>(0.04);

  const stoich = computeStoichiometricRates({
    a: 2,
    b: 1,
    c: 4,
    d: 1,
    knownRate: rateNo2,
    knownRole: 'C',
  });
  const orders = solveInitialRatesOrders(
    { A0: 0.1, B0: 0.1, rate0: 0.02 },
    { A0: 0.2, B0: 0.1, rate0: a2Rate },
    { A0: 0.1, B0: 0.2, rate0: b2Rate }
  );

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 1 · Topics 1 &amp; 2</span>
          <h4 className="text-sm sm:text-base font-bold">Stoichiometric Rate &amp; Initial-Rates Order Solver</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setRateNo2(0.04);
            setA2Rate(0.08);
            setB2Rate(0.04);
          }}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${s.btnNeutral}`}
        >
          Reset 2:1 Case
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">2 N₂O₅ → 4 NO₂ + O₂ | +d[NO₂]/dt = {rateNo2.toFixed(3)}</span>
          <input type="range" min={0.01} max={0.12} step={0.01} value={rateNo2} onChange={(e) => setRateNo2(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Trial 2 (2×[A], 1×[B]) Rate = {a2Rate.toFixed(3)}</span>
          <input type="range" min={0.02} max={0.16} step={0.02} value={a2Rate} onChange={(e) => setA2Rate(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Trial 3 (1×[A], 2×[B]) Rate = {b2Rate.toFixed(3)}</span>
          <input type="range" min={0.02} max={0.16} step={0.02} value={b2Rate} onChange={(e) => setB2Rate(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">−d[N₂O₅]/dt</div>
          <div className="text-sm font-bold text-rose-400">{stoich.disappearanceA.toFixed(3)} M/s</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Overall Rate r = +d[O₂]/dt</div>
          <div className="text-sm font-bold text-amber-400">{stoich.rateOverall.toFixed(3)} M/s</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Inferred Orders (x, y)</div>
          <div className="text-sm font-bold text-cyan-400">x = {orders.orderX.toFixed(1)}, y = {orders.orderY.toFixed(1)} (n={orders.overallOrder.toFixed(1)})</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">k &amp; Units</div>
          <div className="text-xs font-bold text-emerald-400">{orders.k.toFixed(2)} {orders.unitString}</div>
        </div>
      </div>
    </div>
  );
};

export const IntegratedFirstGasLab: React.FC = () => {
  const s = useCh12LabStyles();
  const [halfLife, setHalfLife] = useState<number>(20);
  const [timeElapsed, setTimeElapsed] = useState<number>(40);
  const [pTotal, setPTotal] = useState<number>(0.65);

  const kFirst = Math.LN2 / halfLife;
  const f = evaluateFirstOrder({ R0: 1.0, k: kFirst, t: timeElapsed });
  const gas = computeGasPhaseFirstOrderK({
    pInitial: 0.5,
    pTotalAtT: pTotal,
    t: 100,
    productGasCoeffSum: 2,
  });

  return (
    <div className={s.shell}>
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Interactive Lab 2 · Topic 3</span>
        <h4 className="text-sm sm:text-base font-bold">First-Order Exponential Decay &amp; Gas-Phase Pressure Manometer</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Half-Life t₁/₂ = {halfLife} s</span>
          <input type="range" min={5} max={60} step={5} value={halfLife} onChange={(e) => setHalfLife(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Elapsed Time t = {timeElapsed} s</span>
          <input type="range" min={0} max={120} step={5} value={timeElapsed} onChange={(e) => setTimeElapsed(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Gas A→B+C (p_i=0.5): p_t = {pTotal.toFixed(2)} atm</span>
          <input type="range" min={0.51} max={0.95} step={0.02} value={pTotal} onChange={(e) => setPTotal(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Fraction Remaining [R]/[R]₀</div>
          <div className="text-sm font-bold text-amber-400">{(f.fractionRemaining * 100).toFixed(2)}%</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">t_99.9% Benchmark</div>
          <div className="text-sm font-bold text-emerald-400">{f.timeForPercent(99.9).toFixed(1)} s (~{(f.timeForPercent(99.9) / f.halfLife).toFixed(2)}× t₁/₂)</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Gas p_A at 100 s</div>
          <div className="text-sm font-bold text-cyan-400">{gas.pA_at_t.toFixed(3)} atm</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Gas Rate Constant k</div>
          <div className="text-sm font-bold text-rose-400">{gas.k.toExponential(2)} s⁻¹</div>
        </div>
      </div>
    </div>
  );
};

export const NthOrderHalflifeLab: React.FC = () => {
  const s = useCh12LabStyles();
  const [orderN, setOrderN] = useState<number>(2);
  const [r0Conc, setR0Conc] = useState<number>(1.0);
  const [k1Par, setK1Par] = useState<number>(0.03);
  const [k2Par, setK2Par] = useState<number>(0.01);

  const resBase = evaluateNthOrder({ orderN, R0: r0Conc, k: 0.1, t: 5 });
  const resHalf = evaluateNthOrder({ orderN, R0: r0Conc * 0.5, k: 0.1, t: 5 });
  const inferred = inferOrderFromHalfLives({
    R0_1: r0Conc,
    tHalf_1: resBase.halfLife,
    R0_2: r0Conc * 0.5,
    tHalf_2: resHalf.halfLife,
  });
  const parallel = computeParallelFirstOrder(k1Par, k2Par, 10, 1.0);

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-500">Interactive Lab 3 · Topic 3</span>
          <h4 className="text-sm sm:text-base font-bold">General n-th Order Half-Life Scaling &amp; Parallel Kinetics Studio</h4>
        </div>
        <div className="flex gap-1.5">
          {[0, 0.5, 1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setOrderN(n)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                orderN === n ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              n = {n}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Initial [R]₀ = {r0Conc.toFixed(1)} M (vs 0.5×[R]₀)</span>
          <input type="range" min={0.4} max={2.0} step={0.2} value={r0Conc} onChange={(e) => setR0Conc(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Parallel Path B: k₁ = {k1Par.toFixed(3)} s⁻¹</span>
          <input type="range" min={0.01} max={0.1} step={0.01} value={k1Par} onChange={(e) => setK1Par(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Parallel Path C: k₂ = {k2Par.toFixed(3)} s⁻¹</span>
          <input type="range" min={0.01} max={0.1} step={0.01} value={k2Par} onChange={(e) => setK2Par(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Half-Life t₁/₂ ([R]₀={r0Conc.toFixed(1)})</div>
          <div className="text-sm font-bold text-amber-400">{resBase.halfLife.toFixed(2)} s (0.5× → {resHalf.halfLife.toFixed(2)} s)</div>
          <div className="text-[10px] opacity-65">k units: {formatRateConstantUnit(orderN)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">t₁/₂ Scaling Verification</div>
          <div className="text-sm font-bold text-cyan-400">Inferred n = {inferred.orderN.toFixed(2)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Parallel k_eff = k₁ + k₂</div>
          <div className="text-sm font-bold text-emerald-400">{parallel.kTotal.toFixed(3)} s⁻¹ · B Yield = {(parallel.yieldFractionB * 100).toFixed(0)}%</div>
        </div>
      </div>
    </div>
  );
};
