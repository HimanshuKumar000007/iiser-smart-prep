import React, { useState } from 'react';
import { countAlphaHydrogensAlkeneOrCation } from '../../../chemOrgBasicsEngine';
import { useCh13LabStyles } from './labTheme';

const CIP_ATOMS = [
  { label: '–I (Z=53)', z: 53 },
  { label: '–Br (Z=35)', z: 35 },
  { label: '–Cl (Z=17)', z: 17 },
  { label: '–OH (O, Z=8)', z: 8 },
  { label: '–CH₃ (C, Z=6)', z: 6 },
  { label: '–H (Z=1)', z: 1 },
];

export const IsomerismCipClassifierLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [c1Top, setC1Top] = useState(17);
  const [c1Bot, setC1Bot] = useState(1);
  const [c2Top, setC2Top] = useState(35);
  const [c2Bot, setC2Bot] = useState(6);

  const c1Valid = c1Top !== c1Bot;
  const c2Valid = c2Top !== c2Bot;
  const hasGeo = c1Valid && c2Valid;
  const sameSideHigh = hasGeo && (c1Top > c1Bot) === (c2Top > c2Bot);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Alkene Geometrical &amp; CIP (E/Z) Priority Lab
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className={`${s.inset} p-2.5 space-y-2`}>
          <div className="font-semibold text-cyan-400">Left Carbon (C1) Substituents</div>
          <select value={c1Top} onChange={(e) => setC1Top(Number(e.target.value))} className={s.input}>
            {CIP_ATOMS.map((a) => (
              <option key={a.z} value={a.z}>Top C1: {a.label}</option>
            ))}
          </select>
          <select value={c1Bot} onChange={(e) => setC1Bot(Number(e.target.value))} className={s.input}>
            {CIP_ATOMS.map((a) => (
              <option key={a.z} value={a.z}>Bottom C1: {a.label}</option>
            ))}
          </select>
        </div>

        <div className={`${s.inset} p-2.5 space-y-2`}>
          <div className="font-semibold text-emerald-400">Right Carbon (C2) Substituents</div>
          <select value={c2Top} onChange={(e) => setC2Top(Number(e.target.value))} className={s.input}>
            {CIP_ATOMS.map((a) => (
              <option key={a.z} value={a.z}>Top C2: {a.label}</option>
            ))}
          </select>
          <select value={c2Bot} onChange={(e) => setC2Bot(Number(e.target.value))} className={s.input}>
            {CIP_ATOMS.map((a) => (
              <option key={a.z} value={a.z}>Bottom C2: {a.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={`${s.inset} p-3 text-xs`}>
        {!hasGeo ? (
          <div className="text-rose-400 font-semibold">
            No Geometrical Isomerism! Both groups on C1 or C2 are identical.
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              CIP Descriptor:{' '}
              <strong className="text-amber-400 text-sm">
                {sameSideHigh ? '(Z)-Isomer (Zusammen: Higher Z on same side)' : '(E)-Isomer (Entgegen: Higher Z opposite sides)'}
              </strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export const ElectronicHyperconjugationLab: React.FC = () => {
  const s = useCh13LabStyles();
  const [methyls, setMethyls] = useState(3);
  const [ch2s, setCh2s] = useState(0);
  const [chs, setChs] = useState(0);
  const [effect, setEffect] = useState<'NO2' | 'OCH3' | 'Cl'>('NO2');

  const hyp = countAlphaHydrogensAlkeneOrCation(methyls, ch2s, chs);
  const effectDesc: Record<'NO2' | 'OCH3' | 'Cl', string> = {
    NO2: '–NO₂ is strongly −R & −I: deactivates benzene heavily, directs meta, and sharply boosts benzoic/phenol acidity.',
    OCH3: '–OCH₃ has +R > −I: strongly activates benzene rings at ortho & para, though −I pulls σ electrons weakly nearby.',
    Cl: '–Cl is the classic IAT exception: −I > +R (deactivates ring overall via −I) YET +R still directs E⁺ to ortho/para!',
  };

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-cyan-400">
          Hyperconjugation (α-H) &amp; Ring Directive Lab
        </span>
        <div className="flex gap-1.5">
          {(['NO2', 'OCH3', 'Cl'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setEffect(g)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                effect === g ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              –{g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className="space-y-1">
          <span>α –CH₃ groups: {methyls}</span>
          <input type="range" min={0} max={4} value={methyls} onChange={(e) => setMethyls(Number(e.target.value))} className="w-full accent-amber-500" />
        </label>
        <label className="space-y-1">
          <span>α –CH₂R groups: {ch2s}</span>
          <input type="range" min={0} max={4} value={ch2s} onChange={(e) => setCh2s(Number(e.target.value))} className="w-full accent-cyan-400" />
        </label>
        <label className="space-y-1">
          <span>α –CHR₂ groups: {chs}</span>
          <input type="range" min={0} max={3} value={chs} onChange={(e) => setChs(Number(e.target.value))} className="w-full accent-emerald-400" />
        </label>
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div>
          Total α-Hydrogens = No-Bond Canonical Forms:{' '}
          <strong className="text-emerald-400 font-mono">{hyp.alphaHCount}</strong>
        </div>
        <div className="opacity-85">{effectDesc[effect]}</div>
      </div>
    </div>
  );
};
