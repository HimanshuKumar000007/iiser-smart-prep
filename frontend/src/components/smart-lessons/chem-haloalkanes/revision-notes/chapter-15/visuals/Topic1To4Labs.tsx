import React, { useState } from 'react';
import { CX_BOND_SERIES } from '../../../chemHaloalkanesEngine';
import { useCh15LabStyles } from './labTheme';

export const CxBondDipoleMetricsLab: React.FC = () => {
  const s = useCh15LabStyles();
  const [halogen, setHalogen] = useState<'F' | 'Cl' | 'Br' | 'I'>('Cl');
  const spec = CX_BOND_SERIES.find((b) => b.halogen === halogen) || CX_BOND_SERIES[1];

  return (
    <div className={s.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-bold text-amber-400">
          C–X Bond Length, Enthalpy &amp; Dipole Moment Explorer
        </span>
        <div className="flex gap-1.5 text-xs">
          {CX_BOND_SERIES.map((b) => (
            <button
              key={b.halogen}
              type="button"
              onClick={() => setHalogen(b.halogen)}
              className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                halogen === b.halogen ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
              }`}
            >
              {b.formula}
            </button>
          ))}
        </div>
      </div>

      <div className={`${s.inset} p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs`}>
        <div>
          <div className="text-[10px] opacity-60">Bond Length</div>
          <div className="font-mono font-bold text-cyan-400">{spec.bondLength_pm} pm</div>
        </div>
        <div>
          <div className="text-[10px] opacity-60">Bond Enthalpy</div>
          <div className="font-mono font-bold text-emerald-400">{spec.bondEnthalpy_kJ_mol} kJ/mol</div>
        </div>
        <div>
          <div className="text-[10px] opacity-60">Dipole Moment (μ)</div>
          <div className="font-mono font-bold text-amber-400">{spec.dipoleMoment_D.toFixed(3)} D</div>
        </div>
        <div>
          <div className="text-[10px] opacity-60">Leaving Ease</div>
          <div className="font-semibold">{spec.halogen === 'I' ? 'Fastest' : spec.halogen === 'F' ? 'Poorest' : 'Intermediate'}</div>
        </div>
      </div>

      <div className={`${s.inset} p-2.5 text-xs opacity-90`}>
        <strong>Analysis:</strong> {spec.leavingGroupAbility}
      </div>
    </div>
  );
};

const SYNTH_ROUTES = [
  {
    id: 'darzens',
    title: 'R–OH + SOCl₂ (Darzens)',
    product: 'Pure R–Cl + SO₂(g)↑ + HCl(g)↑',
    highlight: 'Preferred lab synthesis because both gaseous by-products escape cleanly. Gives retention w/o base (SNi), inversion w/ pyridine!',
  },
  {
    id: 'finkelstein',
    title: 'Finkelstein (R–Cl/Br + NaI / dry acetone)',
    product: 'R–I + NaCl/NaBr↓',
    highlight: 'Insoluble NaCl/NaBr precipitates in dry acetone, driving equilibrium quantitatively forward by Le Chatelier!',
  },
  {
    id: 'swarts',
    title: 'Swarts (R–Br + AgF / Hg₂F₂ / SbF₃)',
    product: 'R–F + AgBr↓',
    highlight: 'Best route to alkyl fluorides & Freon-12 (CCl₄ + SbF₃ → CCl₂F₂). Direct F₂ on alkanes is violently explosive!',
  },
  {
    id: 'sandmeyer',
    title: 'Sandmeyer / KI / Balz–Schiemann',
    product: 'ArN₂⁺X⁻ → Ar–Cl, Ar–Br, Ar–I, Ar–F',
    highlight: 'Cu₂Cl₂/HCl or Cu₂Br₂/HBr gives ArCl/ArBr; warm aq. KI gives Ar–I cleanly; HBF₄ + Δ (Balz–Schiemann) yields Ar–F!',
  },
];

export const HaloSynthesisRouterLab: React.FC = () => {
  const s = useCh15LabStyles();
  const [routeId, setRouteId] = useState(SYNTH_ROUTES[0].id);
  const route = SYNTH_ROUTES.find((r) => r.id === routeId) || SYNTH_ROUTES[0];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-cyan-400">
        Haloalkane &amp; Haloarene Synthetic Route Selector
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {SYNTH_ROUTES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRouteId(r.id)}
            className={`px-2 py-1 rounded-lg font-semibold cursor-pointer ${
              routeId === r.id ? 'bg-cyan-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1 text-xs`}>
        <div><strong>Outcome:</strong> <span className="text-emerald-400 font-bold">{route.product}</span></div>
        <div className="opacity-85">{route.highlight}</div>
      </div>
    </div>
  );
};
