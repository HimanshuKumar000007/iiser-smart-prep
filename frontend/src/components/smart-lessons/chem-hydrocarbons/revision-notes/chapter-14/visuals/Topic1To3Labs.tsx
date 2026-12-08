import React, { useState } from 'react';
import {
  computeHalogenationProductDistribution,
  computeEthaneTorsionalEnergy_kJ,
  computeButaneConformationalEnergy_kJ,
  OZONOLYSIS_PRESETS,
} from '../../../chemHydrocarbonsEngine';
import { useCh14LabStyles } from './labTheme';

export const HalogenationSelectivityLab: React.FC = () => {
  const s = useCh14LabStyles();
  const [halogen, setHalogen] = useState<'Cl2' | 'Br2'>('Br2');
  const [n1, setN1] = useState(9);
  const [n2, setN2] = useState(0);
  const [n3, setN3] = useState(1);

  const dist = computeHalogenationProductDistribution({
    nPrimaryH: n1,
    nSecondaryH: n2,
    nTertiaryH: n3,
    halogen,
  });

  const presets = [
    { label: 'Isobutane (9×1°, 1×3°)', p: 9, sec: 0, t: 1 },
    { label: 'Propane (6×1°, 2×2°)', p: 6, sec: 2, t: 0 },
    { label: '2-Methylbutane (9×1°, 2×2°, 1×3°)', p: 9, sec: 2, t: 1 },
  ];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-amber-400">
          Alkane Radical Halogenation Selectivity (Cl₂ vs Br₂)
        </span>
        <div className="flex gap-1.5 text-xs">
          {(['Cl2', 'Br2'] as const).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHalogen(h)}
              className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                halogen === h ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {h === 'Cl2' ? 'Cl₂ / hν (1 : 3.8 : 5)' : 'Br₂ / hν (1 : 82 : 1600)'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {presets.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => {
              setN1(pr.p);
              setN2(pr.sec);
              setN3(pr.t);
            }}
            className={`px-2 py-1 rounded-md text-[11px] cursor-pointer ${s.btnNeutral}`}
          >
            {pr.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <label>1° H count: {n1}<input type="range" min={0} max={12} value={n1} onChange={(e) => setN1(Math.max(1, Number(e.target.value)))} className="w-full accent-amber-500" /></label>
        <label>2° H count: {n2}<input type="range" min={0} max={8} value={n2} onChange={(e) => setN2(Number(e.target.value))} className="w-full accent-cyan-400" /></label>
        <label>3° H count: {n3}<input type="range" min={0} max={4} value={n3} onChange={(e) => setN3(Number(e.target.value))} className="w-full accent-emerald-400" /></label>
      </div>

      <div className={`${s.inset} p-3 grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs`}>
        <div>1° Yield: <strong className="text-amber-400 font-mono">{dist.pctPrimary.toFixed(1)}%</strong></div>
        <div>2° Yield: <strong className="text-cyan-400 font-mono">{dist.pctSecondary.toFixed(1)}%</strong></div>
        <div>3° Yield: <strong className="text-emerald-400 font-mono">{dist.pctTertiary.toFixed(1)}%</strong></div>
        <div>Major: <strong className="text-rose-400">{dist.majorProduct}</strong></div>
      </div>
    </div>
  );
};

export const NewmanConformationExplorerLab: React.FC = () => {
  const s = useCh14LabStyles();
  const [angle, setAngle] = useState(180);

  const ethE = computeEthaneTorsionalEnergy_kJ(angle);
  const butRes = computeButaneConformationalEnergy_kJ(angle);
  const rad = ((angle - 90) * Math.PI) / 180;
  const rx = 60 + Math.cos(rad) * 34;
  const ry = 60 + Math.sin(rad) * 34;

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-cyan-400">
          Newman Projection Dihedral Energy Lab (0°–360°)
        </span>
        <div className="flex flex-wrap gap-1 text-[11px]">
          {[0, 60, 120, 180].map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAngle(a)}
              className={`px-2 py-1 rounded-md cursor-pointer ${
                angle === a ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>

      <label className="block text-xs space-y-1">
        <span>C2–C3 Dihedral Angle θ: <strong className="font-mono">{angle}°</strong></span>
        <input
          type="range"
          min={0}
          max={360}
          step={15}
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          className="w-full accent-cyan-400"
        />
      </label>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
          <circle cx="60" cy="60" r="26" fill="none" stroke={s.textMuted} strokeWidth="2" />
          <line x1="60" y1="60" x2="60" y2="20" stroke="#fbbf24" strokeWidth="2.5" />
          <line x1="60" y1="60" x2="28" y2="79" stroke={s.textMain} strokeWidth="2" />
          <line x1="60" y1="60" x2="92" y2="79" stroke={s.textMain} strokeWidth="2" />
          <line x1="60" y1="60" x2={rx} y2={ry} stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="60" cy="18" r="4" fill="#fbbf24" />
          <circle cx={rx} cy={ry} r="4.5" fill="#38bdf8" />
        </svg>

        <div className={`${s.inset} p-3 flex-1 w-full text-xs space-y-1.5`}>
          <div>
            n-Butane Conformer: <strong className="text-emerald-400">{butRes.conformerName}</strong>
          </div>
          <div>
            n-Butane Relative Strain E: <strong className="font-mono text-cyan-400">{butRes.energy_kJ_mol.toFixed(1)} kJ/mol</strong>
          </div>
          <div>
            Ethane Equivalent E(θ): <strong className="font-mono text-amber-400">{ethE.toFixed(2)} kJ/mol</strong> (Peak 12.5 kJ/mol)
          </div>
        </div>
      </div>
    </div>
  );
};

export const AlkeneOzonolysisMarkovnikovLab: React.FC = () => {
  const s = useCh14LabStyles();
  const [presetId, setPresetId] = useState(OZONOLYSIS_PRESETS[0].id);
  const [hx, setHx] = useState<'HCl' | 'HBr' | 'HI'>('HBr');
  const [peroxide, setPeroxide] = useState(true);

  const selected = OZONOLYSIS_PRESETS.find((o) => o.id === presetId) || OZONOLYSIS_PRESETS[0];
  const kharaschActive = peroxide && hx === 'HBr';

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-emerald-400">
        Alkene Markovnikov / Kharasch Peroxide &amp; Ozonolysis Predictor
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(['HCl', 'HBr', 'HI'] as const).map((acid) => (
          <button
            key={acid}
            type="button"
            onClick={() => setHx(acid)}
            className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
              hx === acid ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {acid}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPeroxide((v) => !v)}
          className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
            peroxide ? 'bg-rose-500 text-white font-bold' : s.btnNeutral
          }`}
        >
          {peroxide ? '✓ Benzoyl Peroxide Present' : 'No Peroxide (Ionic)'}
        </button>
      </div>

      <div className={`${s.inset} p-2.5 text-xs`}>
        <strong>Propene + {hx} Result:</strong>{' '}
        {kharaschActive ? (
          <span className="text-rose-400 font-semibold">
            Anti-Markovnikov 1-Bromopropane! (Radical chain propagation steps both exothermic ONLY for HBr.)
          </span>
        ) : peroxide && hx !== 'HBr' ? (
          <span className="text-amber-400 font-semibold">
            Still Markovnikov 2-Haloalkane! (Peroxide Kharasch reversal FAILS for {hx} due to endothermic propagation.)
          </span>
        ) : (
          <span className="text-cyan-400 font-semibold">
            Markovnikov 2-Haloalkane via 2° carbocation intermediate.
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {OZONOLYSIS_PRESETS.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setPresetId(o.id)}
            className={`px-2 py-1 rounded-md text-[11px] cursor-pointer ${
              presetId === o.id ? 'bg-emerald-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {o.alkeneStructure}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-2.5 text-xs`}>
        Reductive Ozonolysis (<strong>O₃ → Zn / H₂O</strong>) of <strong>{selected.alkeneName}</strong> →{' '}
        <strong className="text-emerald-400">{selected.products}</strong>
      </div>
    </div>
  );
};
