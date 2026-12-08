import React, { useState } from 'react';
import {
  computeSymmetricMargulesPoint,
  findSymmetricMargulesAzeotrope,
  SOLVENT_DATABASE,
  computeRelativeVapourPressureLowering,
  computeBoilingPointElevation,
  computeFreezingPointDepression,
  computeOsmoticPressure,
  evaluateOsmoticFlow,
  computeVantHoffDissociation,
  computeVantHoffAssociation,
  computeApparentMolarMass,
} from '../../../chemSolutionsEngine';
import { useCh10LabStyles } from './labTheme';

export const AzeotropeMargulesLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [margulesA, setMargulesA] = useState<number>(1.5);
  const [p1Deg, setP1Deg] = useState<number>(80);
  const [p2Deg, setP2Deg] = useState<number>(40);
  const [x1Cur, setX1Cur] = useState<number>(0.5);

  const pt = computeSymmetricMargulesPoint(p1Deg, p2Deg, x1Cur, margulesA);
  const az = findSymmetricMargulesAzeotrope(p1Deg, p2Deg, margulesA);

  const pts: { x1: number; P: number; P_ideal: number }[] = [];
  for (let i = 0; i <= 32; i++) {
    const x1 = i / 32;
    const m = computeSymmetricMargulesPoint(p1Deg, p2Deg, x1, margulesA);
    pts.push({ x1, P: m.P_total, P_ideal: x1 * p1Deg + (1 - x1) * p2Deg });
  }
  const maxP = Math.max(...pts.map((p) => Math.max(p.P, p.P_ideal)), 60) * 1.1;
  const mapX = (x1: number) => 42 + x1 * 270;
  const mapY = (p: number) => 148 - (p / maxP) * 120;
  const curveNonIdeal = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x1).toFixed(1)} ${mapY(p.P).toFixed(1)}`).join(' ');

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 4 · Topic 5</span>
          <h4 className="text-sm sm:text-base font-bold">Non-Ideal Deviations &amp; Azeotrope Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            ['+ve Dev (+1.5)', 1.5],
            ['Ideal (0)', 0],
            ['−ve Dev (−1.5)', -1.5],
          ].map(([lbl, val]) => (
            <button
              key={String(lbl)}
              type="button"
              onClick={() => setMargulesA(Number(val))}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                margulesA === Number(val) ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-xs">
        <div className={`lg:col-span-6 ${s.inset} p-3`}>
          <svg viewBox="0 0 340 168" className="w-full h-auto block" role="img" aria-label="Non-ideal vapour pressure deviation and azeotrope curve">
            <rect width="340" height="168" rx="8" fill={s.svgBg} />
            <line x1="42" y1="20" x2="42" y2="148" stroke={s.textMuted} strokeWidth="1.2" />
            <line x1="312" y1="20" x2="312" y2="148" stroke={s.textMuted} strokeWidth="1.2" />
            <line x1="42" y1="148" x2="312" y2="148" stroke={s.textMuted} strokeWidth="1.2" />
            <line x1={mapX(0)} y1={mapY(p2Deg)} x2={mapX(1)} y2={mapY(p1Deg)} stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 3" />
            <path d={curveNonIdeal} fill="none" stroke={margulesA >= 0 ? '#f59e0b' : '#38bdf8'} strokeWidth="2.6" />
            {az.exists && az.x1 !== undefined && az.P_az !== undefined && (
              <>
                <circle cx={mapX(az.x1)} cy={mapY(az.P_az)} r="5" fill="#10b981" />
                <text x={mapX(az.x1)} y={Math.max(18, mapY(az.P_az) - 8)} textAnchor="middle" fill="#10b981" fontSize="9.5" fontWeight="700">
                  Azeotrope x₁={az.x1.toFixed(2)}
                </text>
              </>
            )}
            <circle cx={mapX(x1Cur)} cy={mapY(pt.P_total)} r="4" fill="#f43f5e" />
            <text x="150" y="162" fill={s.textMuted} fontSize="10">x₁ = {x1Cur.toFixed(2)}</text>
          </svg>
        </div>

        <div className="lg:col-span-6 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <label className={`${s.inset} p-2.5 space-y-1`}>
              <span className="font-semibold text-amber-400">Margules A = {margulesA.toFixed(2)}</span>
              <input type="range" min={-1.8} max={1.8} step={0.1} value={margulesA} onChange={(e) => setMargulesA(Number(e.target.value))} className="w-full accent-amber-500" />
            </label>
            <label className={`${s.inset} p-2.5 space-y-1`}>
              <span className="font-semibold">x₁ = {x1Cur.toFixed(2)}</span>
              <input type="range" min={0} max={1} step={0.02} value={x1Cur} onChange={(e) => setX1Cur(Number(e.target.value))} className="w-full accent-cyan-500" />
            </label>
            <label className={`${s.inset} p-2.5 space-y-1`}>
              <span className="font-semibold">p₁° = {p1Deg} kPa</span>
              <input type="range" min={20} max={120} step={2} value={p1Deg} onChange={(e) => setP1Deg(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className={`${s.inset} p-2.5 space-y-1`}>
              <span className="font-semibold">p₂° = {p2Deg} kPa</span>
              <input type="range" min={20} max={120} step={2} value={p2Deg} onChange={(e) => setP2Deg(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
          </div>
          <div className={`${s.inset} p-3 space-y-1 font-mono`}>
            <div className="text-xs font-bold">
              P_obs = {pt.P_total.toFixed(1)} kPa (γ₁ = {pt.gamma1.toFixed(2)}, γ₂ = {pt.gamma2.toFixed(2)}, y₁ = {pt.y1.toFixed(3)})
            </div>
            <div className="text-[11px] text-emerald-400">
              {az.exists
                ? `${az.type === 'minimum_boiling' ? 'Minimum-Boiling Azeotrope (P_max)' : 'Maximum-Boiling Azeotrope (P_min)'} at x₁ = y₁ = ${az.x1?.toFixed(3)}`
                : Math.abs(margulesA) < 0.05
                  ? 'Ideal Raoult Solution: ΔH_mix = 0, ΔV_mix = 0, no azeotrope'
                  : 'No azeotrope at these p° / A values'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ColligativeMolarMassLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [solventId, setSolventId] = useState<string>('water');
  const [w2, setW2] = useState<number>(18);
  const [w1, setW1] = useState<number>(500);
  const [m2, setM2] = useState<number>(180);
  const [iVal, setIVal] = useState<number>(1.0);
  const [tempK, setTempK] = useState<number>(300);

  const solv = SOLVENT_DATABASE.find((x) => x.id === solventId) ?? SOLVENT_DATABASE[0];
  const n2 = w2 / m2;
  const n1 = w1 / solv.molarMass_g_mol;
  const molality = (n2 * 1000) / w1;

  const rlvp = computeRelativeVapourPressureLowering({ p1Deg: 100, n1_mol: n1, n2_mol: n2, i: iVal });
  const dTb = computeBoilingPointElevation(solv.Kb_K_kg_mol, molality, iVal);
  const dTf = computeFreezingPointDepression(solv.Kf_K_kg_mol, molality, iVal);
  const molarApprox = (n2 / (w1 / 1000));
  const piAtm = computeOsmoticPressure(molarApprox, tempK, iVal);

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-500">Interactive Lab 5 · Topic 6</span>
          <h4 className="text-sm sm:text-base font-bold">Unified 4-Colligative Suite &amp; Molar Mass Laboratory</h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SOLVENT_DATABASE.map((db) => (
            <button
              key={db.id}
              type="button"
              onClick={() => setSolventId(db.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                solventId === db.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {db.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Solute w₂ = {w2} g</span>
          <input type="range" min={1} max={100} step={1} value={w2} onChange={(e) => setW2(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">Solvent w₁ = {w1} g</span>
          <input type="range" min={100} max={1000} step={25} value={w1} onChange={(e) => setW1(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold">M₂ = {m2} g/mol</span>
          <input type="range" min={20} max={500} step={2} value={m2} onChange={(e) => setM2(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-rose-400">van ’t Hoff i = {iVal.toFixed(1)}</span>
          <input type="range" min={0.5} max={4.0} step={0.1} value={iVal} onChange={(e) => setIVal(Number(e.target.value))} className="w-full accent-rose-500" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">RLVP (Δp/p₁° exact vs dilute)</div>
          <div className="text-sm font-bold text-amber-400">{(rlvp.r_exact * 100).toFixed(3)}%</div>
          <div className="text-[10px] opacity-60">dilute {(rlvp.r_dilute * 100).toFixed(3)}%</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Boiling Elev ΔT_b (T_b)</div>
          <div className="text-sm font-bold text-rose-400">+{dTb.toFixed(3)} K</div>
          <div className="text-[10px] opacity-60">{(solv.Tb_K + dTb).toFixed(2)} K</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Freezing Depr ΔT_f (T_f)</div>
          <div className="text-sm font-bold text-cyan-400">−{dTf.toFixed(3)} K</div>
          <div className="text-[10px] opacity-60">{(solv.Tf_K - dTf).toFixed(2)} K</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Osmotic Pressure Π ({tempK} K)</div>
          <div className="text-sm font-bold text-emerald-400">{piAtm.toFixed(2)} atm</div>
          <input type="range" min={260} max={340} step={5} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full mt-1 accent-emerald-500" />
        </div>
      </div>
    </div>
  );
};

export const OsmoticReverseOsmosisLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [cRight, setCRight] = useState<number>(0.5);
  const [iRight, setIRight] = useState<number>(1.85);
  const [pApplied, setPApplied] = useState<number>(10);

  const flow = evaluateOsmoticFlow({
    iL: 1,
    CL: 0,
    iR: iRight,
    CR: cRight,
    T_K: 298,
    P_L_atm: 1,
    P_R_atm: pApplied + 1,
  });

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-500">Interactive Lab 6 · Topic 6</span>
          <h4 className="text-sm sm:text-base font-bold">Osmosis ↔ Reverse Osmosis Desalination Cell</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setCRight(0.6);
            setIRight(1.9);
            setPApplied(Math.ceil(0.6 * 1.9 * 0.0821 * 298) + 8);
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${s.btnNeutral}`}
        >
          Seawater RO Preset (~35 atm)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Solution Molarity C_R = {cRight.toFixed(2)} M</span>
          <input type="range" min={0.05} max={1.0} step={0.05} value={cRight} onChange={(e) => setCRight(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold">Solute i = {iRight.toFixed(2)}</span>
          <input type="range" min={1.0} max={3.0} step={0.05} value={iRight} onChange={(e) => setIRight(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-emerald-400">Excess Pressure ΔP = {pApplied} atm</span>
          <input type="range" min={0} max={60} step={1} value={pApplied} onChange={(e) => setPApplied(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Osmotic Pressure Π_R (298 K)</div>
          <div className="text-base font-bold text-amber-400">{flow.piR_atm.toFixed(2)} atm</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Applied Gauge ΔP_ext</div>
          <div className="text-base font-bold text-cyan-400">{flow.deltaP_atm.toFixed(1)} atm</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">SPM Net Water Direction</div>
          <div className="text-sm font-bold text-emerald-400">
            {flow.netFlowDirection === 'to_left'
              ? 'REVERSE OSMOSIS (Pure H₂O out)'
              : flow.netFlowDirection === 'to_right'
                ? 'NORMAL OSMOSIS (Into solution)'
                : 'OSMOTIC EQUILIBRIUM (Net = 0)'}
          </div>
        </div>
      </div>
    </div>
  );
};

export const VantHoffAbnormalLab: React.FC = () => {
  const s = useCh10LabStyles();
  const [mode, setMode] = useState<'dissociation' | 'association'>('association');
  const [nuOrN, setNuOrN] = useState<number>(2);
  const [alpha, setAlpha] = useState<number>(0.8);
  const [mNormal, setMNormal] = useState<number>(122);

  const i =
    mode === 'dissociation'
      ? computeVantHoffDissociation(nuOrN, alpha)
      : computeVantHoffAssociation(nuOrN, alpha);
  const mApparent = computeApparentMolarMass(mNormal, i);

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">Interactive Lab 7 · Topic 7</span>
          <h4 className="text-sm sm:text-base font-bold">van ’t Hoff Factor (i), Degree α &amp; Abnormal Molar Mass Lab</h4>
        </div>
        <div className="flex gap-1.5">
          {[
            ['Dissociation (K₂SO₄ / NaCl)', 'dissociation'],
            ['Association (Benzoic / Acetic)', 'association'],
          ].map(([lbl, m]) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m as 'dissociation' | 'association');
                if (m === 'dissociation') {
                  setNuOrN(3);
                  setMNormal(174.26);
                } else {
                  setNuOrN(2);
                  setMNormal(122);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                mode === m ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-cyan-400">
            {mode === 'dissociation' ? `Ions ν = ${nuOrN}` : `Cluster n = ${nuOrN}`}
          </span>
          <input type="range" min={2} max={5} step={1} value={nuOrN} onChange={(e) => setNuOrN(Number(e.target.value))} className="w-full accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold text-amber-400">Degree α = {(alpha * 100).toFixed(0)}%</span>
          <input type="range" min={0} max={1} step={0.02} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2.5 space-y-1`}>
          <span className="font-semibold">Normal Molar Mass M_norm (g/mol)</span>
          <input type="number" min={10} max={1000} step={1} value={mNormal} onChange={(e) => setMNormal(Math.max(10, Number(e.target.value) || 60))} className={s.input} />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">van ’t Hoff Factor i</div>
          <div className="text-lg font-bold text-amber-400">{i.toFixed(3)}</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Observed Apparent Mass M_obs = M_norm / i</div>
          <div className="text-lg font-bold text-emerald-400">{mApparent.toFixed(1)} g/mol</div>
        </div>
        <div className={`${s.inset} p-3`}>
          <div className="text-[11px] opacity-70">Colligative Scaling Shift</div>
          <div className="text-sm font-bold text-cyan-400">
            {i > 1 ? `${i.toFixed(2)}× LARGER effect (M_obs < M_norm)` : i < 1 ? `${i.toFixed(2)}× SMALLER effect (M_obs > M_norm)` : 'Ideal (1.00×)'}
          </div>
        </div>
      </div>
    </div>
  );
};
