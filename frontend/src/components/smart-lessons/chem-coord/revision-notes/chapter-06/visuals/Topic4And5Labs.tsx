import React, { useMemo, useState } from 'react';
import { GitBranch, Box, Zap, Sparkles } from 'lucide-react';
import { Coordination3DViewport, CoordSiteVisual, ChelateBridgeVisual } from '../../../Coordination3DViewport';
import { CrystalFieldDiagram } from '../../../CrystalFieldDiagram';
import {
  OCTAHEDRAL_SITES,
  SQUARE_PLANAR_SITES,
  isOctahedralStructureChiral,
  SPECTROCHEMICAL_SERIES_ORDER,
  solveOctahedralCFT,
  solveTetrahedralCFT,
} from '../../../coordinationEngine';
import { useCh6LabStyles } from './labTheme';

// 4. Structural & Ambidentate Isomer Lab
interface StructPair {
  id: string;
  type: string;
  isoA: string;
  isoB: string;
  testDiff: string;
}

const STRUCTURAL_PAIRS: StructPair[] = [
  {
    id: 'ionization',
    type: 'Ionization Isomers',
    isoA: '[Co(NH₃)₅(SO₄)]Br (Red-violet)',
    isoB: '[Co(NH₃)₅Br]SO₄ (Red)',
    testDiff: 'A precipitates AgBr↓ with AgNO₃ (zero BaSO₄); B precipitates white BaSO₄↓ with BaCl₂ (zero AgBr)!',
  },
  {
    id: 'hydrate',
    type: 'Hydrate / Solvate Isomers (CrCl₃·6H₂O)',
    isoA: '[Cr(H₂O)₆]Cl₃ (Violet, 3 mol AgCl)',
    isoB: '[Cr(H₂O)₅Cl]Cl₂·H₂O (Blue-green, 2 mol AgCl) & [Cr(H₂O)₄Cl₂]Cl·2H₂O (Dark green, 1 mol AgCl)',
    testDiff: 'Dehydrating agent (conc. H₂SO₄) strips ONLY external uncoordinated H₂O molecules cleanly (0 : 1 : 2 moles lost).',
  },
  {
    id: 'linkage',
    type: 'Linkage Isomers (Ambidentate)',
    isoA: '[Co(NH₃)₅(NO₂)]Cl₂ (Yellow, Co–NO₂ κN)',
    isoB: '[Co(NH₃)₅(ONO)]Cl₂ (Red, Co–ONO κO)',
    testDiff: 'UV/sunlight or acid transforms kinetic red nitrito-κO isomer slowly back into thermodynamic yellow nitrito-κN.',
  },
  {
    id: 'coord',
    type: 'Coordination Isomers',
    isoA: '[Co(NH₃)₆][Cr(CN)₆]',
    isoB: '[Cr(NH₃)₆][Co(CN)₆]',
    testDiff: 'Complete ligand swap between both anionic and cationic complex coordination spheres.',
  },
];

export const StructuralAmbidentateLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [selectedId, setSelectedId] = useState<string>('ionization');
  const active = STRUCTURAL_PAIRS.find((x) => x.id === selectedId) ?? STRUCTURAL_PAIRS[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center gap-2">
        <GitBranch className="w-4 h-4 text-cyan-500" />
        <h4 className="font-bold text-sm sm:text-base">
          Structural Isomerism &amp; Wet-Lab Diagnostic Switcher
        </h4>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {STRUCTURAL_PAIRS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              p.id === selectedId ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {p.type.split(' (')[0]}
          </button>
        ))}
      </div>
      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="font-bold text-sm text-amber-500">{active.type}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
          <div className="p-2 rounded-lg border border-current/10"><strong>Form A:</strong> {active.isoA}</div>
          <div className="p-2 rounded-lg border border-current/10"><strong>Form B:</strong> {active.isoB}</div>
        </div>
        <div className="opacity-85"><strong>Laboratory Distinction:</strong> {active.testDiff}</div>
      </div>
    </div>
  );
};

// 5. 3D Stereoisomer & Optical Chirality Studio (Reusing Coordination3DViewport + SO(3) math)
type StereoPresetId = 'cis_pt' | 'trans_pt' | 'fac_co' | 'mer_co' | 'tris_en' | 'trans_en2cl2';

interface StereoPreset {
  id: StereoPresetId;
  title: string;
  metal: string;
  geometryType: string;
  note: string;
  sites: CoordSiteVisual[];
  chelates: ChelateBridgeVisual[];
  chiralChecked: boolean;
  isChiral: boolean;
}

const STEREO_PRESETS: StereoPreset[] = [
  {
    id: 'cis_pt',
    title: 'cis-[Pt(NH₃)₂Cl₂]',
    metal: 'Pt',
    geometryType: 'Square Planar (90°)',
    note: 'Polar (μ > 0); clinical anticancer drug Cisplatin.',
    sites: [
      { label: 'Cl', color: '#34d399', pos: SQUARE_PLANAR_SITES[0], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: SQUARE_PLANAR_SITES[1] },
      { label: 'Cl', color: '#34d399', pos: SQUARE_PLANAR_SITES[2], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: SQUARE_PLANAR_SITES[3] },
    ],
    chelates: [],
    chiralChecked: false,
    isChiral: false,
  },
  {
    id: 'trans_pt',
    title: 'trans-[Pt(NH₃)₂Cl₂]',
    metal: 'Pt',
    geometryType: 'Square Planar (180°)',
    note: 'Non-polar (μ = 0); centrosymmetric and clinically inactive.',
    sites: [
      { label: 'Cl', color: '#34d399', pos: SQUARE_PLANAR_SITES[0], highlight: true },
      { label: 'Cl', color: '#34d399', pos: SQUARE_PLANAR_SITES[1], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: SQUARE_PLANAR_SITES[2] },
      { label: 'NH₃', color: '#38bdf8', pos: SQUARE_PLANAR_SITES[3] },
    ],
    chelates: [],
    chiralChecked: false,
    isChiral: false,
  },
  {
    id: 'fac_co',
    title: 'fac-[Co(NH₃)₃Cl₃]',
    metal: 'Co',
    geometryType: 'Octahedral Facial (Ma₃b₃)',
    note: 'Three Cl sit mutually cis (90°) on one octahedral triangular face (Achiral).',
    sites: [
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[0], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: OCTAHEDRAL_SITES[1] },
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[2], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: OCTAHEDRAL_SITES[3] },
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[4], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: OCTAHEDRAL_SITES[5] },
    ],
    chelates: [],
    chiralChecked: true,
    isChiral: isOctahedralStructureChiral(['Cl', 'NH3', 'Cl', 'NH3', 'Cl', 'NH3'], []),
  },
  {
    id: 'mer_co',
    title: 'mer-[Co(NH₃)₃Cl₃]',
    metal: 'Co',
    geometryType: 'Octahedral Meridional (Ma₃b₃)',
    note: 'Two Cl sit trans (180°) with the 3rd at 90° around one meridian (Achiral).',
    sites: [
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[0], highlight: true },
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[1], highlight: true },
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[2], highlight: true },
      { label: 'NH₃', color: '#38bdf8', pos: OCTAHEDRAL_SITES[3] },
      { label: 'NH₃', color: '#38bdf8', pos: OCTAHEDRAL_SITES[4] },
      { label: 'NH₃', color: '#38bdf8', pos: OCTAHEDRAL_SITES[5] },
    ],
    chelates: [],
    chiralChecked: true,
    isChiral: isOctahedralStructureChiral(['Cl', 'Cl', 'Cl', 'NH3', 'NH3', 'NH3'], []),
  },
  {
    id: 'tris_en',
    title: '[Co(en)₃]³⁺ (Chiral Propeller)',
    metal: 'Co',
    geometryType: 'Octahedral Tris-Chelate',
    note: 'Exists as non-superimposable d (Δ) and l (Λ) mirror enantiomers!',
    sites: [0, 1, 2, 3, 4, 5].map((i) => ({ label: 'N(en)', color: '#a78bfa', pos: OCTAHEDRAL_SITES[i] })),
    chelates: [
      { fromSite: 0, toSite: 2, color: '#22d3ee' },
      { fromSite: 1, toSite: 5, color: '#34d399' },
      { fromSite: 3, toSite: 4, color: '#fbbf24' },
    ],
    chiralChecked: true,
    isChiral: isOctahedralStructureChiral(['N', 'N', 'N', 'N', 'N', 'N'], [[0, 2], [1, 5], [3, 4]]),
  },
  {
    id: 'trans_en2cl2',
    title: 'trans-[Co(en)₂Cl₂]⁺ (Achiral)',
    metal: 'Co',
    geometryType: 'Octahedral Bis-Chelate Trans',
    note: 'Symmetry plane σ & inversion center i make trans-[Co(en)₂Cl₂]⁺ optically inactive (unlike chiral cis!).',
    sites: [
      { label: 'N(en)', color: '#a78bfa', pos: OCTAHEDRAL_SITES[0] },
      { label: 'N(en)', color: '#a78bfa', pos: OCTAHEDRAL_SITES[1] },
      { label: 'N(en)', color: '#a78bfa', pos: OCTAHEDRAL_SITES[2] },
      { label: 'N(en)', color: '#a78bfa', pos: OCTAHEDRAL_SITES[3] },
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[4], highlight: true },
      { label: 'Cl', color: '#34d399', pos: OCTAHEDRAL_SITES[5], highlight: true },
    ],
    chelates: [
      { fromSite: 0, toSite: 2, color: '#22d3ee' },
      { fromSite: 1, toSite: 3, color: '#fbbf24' },
    ],
    chiralChecked: true,
    isChiral: isOctahedralStructureChiral(['N', 'N', 'N', 'N', 'Cl', 'Cl'], [[0, 2], [1, 3]]),
  },
];

export const Stereo3DIsomerLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [presetId, setPresetId] = useState<StereoPresetId>('tris_en');
  const active = STEREO_PRESETS.find((x) => x.id === presetId) ?? STEREO_PRESETS[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Box className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Interactive 3D Stereoisomer &amp; SO(3) Chirality Inspector
          </h4>
        </div>
        <span
          className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
            active.isChiral ? 'bg-violet-500/20 text-violet-500' : 'bg-slate-500/20 opacity-80'
          }`}
        >
          {active.isChiral ? 'Chiral (Optically Active d/l Pair)' : 'Achiral (Meso / σ-symmetric)'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {STEREO_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
              p.id === presetId ? 'bg-violet-600 text-white font-bold' : s.btnNeutral
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-[#060916] p-2.5 text-white border border-slate-700/60">
        <Coordination3DViewport
          title={`${active.title} — ${active.geometryType}`}
          metalSymbol={active.metal}
          sites={active.sites}
          chelates={active.chelates}
          showOctahedralFaces={active.sites.length === 6}
          heightClass="h-[250px] sm:h-[280px]"
        />
      </div>
      <div className="text-xs opacity-90">{active.note}</div>
    </div>
  );
};

// 6. Spectrochemical Series & VBT Hybridization Comparator
export const SpectrochemicalVbtLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [selectedLig, setSelectedLig] = useState<string>('CN⁻');
  const entry =
    SPECTROCHEMICAL_SERIES_ORDER.find((x) => x.ligand === selectedLig) ?? SPECTROCHEMICAL_SERIES_ORDER[13];

  return (
    <div className={s.shell}>
      <div className="flex items-center gap-2">
        <Zap className="w-4 h-4 text-amber-500" />
        <h4 className="font-bold text-sm sm:text-base">
          Spectrochemical Series Gradient (I⁻ → CO) &amp; VBT Benchmarks
        </h4>
      </div>

      <div className="flex flex-wrap gap-1 items-center">
        {SPECTROCHEMICAL_SERIES_ORDER.map((item, idx) => (
          <React.Fragment key={item.ligand}>
            <button
              type="button"
              onClick={() => setSelectedLig(item.ligand)}
              className={`px-2 py-1 rounded-lg text-xs font-mono font-bold ${
                item.ligand === selectedLig
                  ? 'bg-amber-500 text-slate-950'
                  : item.tier.startsWith('Strong')
                    ? 'border border-emerald-500/40 text-emerald-500'
                    : item.tier.startsWith('Weak')
                      ? 'border border-rose-500/40 text-rose-500'
                      : s.btnNeutral
              }`}
            >
              {item.ligand}
            </button>
            {idx < SPECTROCHEMICAL_SERIES_ORDER.length - 1 && <span className="text-xs opacity-50">&lt;</span>}
          </React.Fragment>
        ))}
      </div>

      <div className={`${s.inset} p-3 text-xs space-y-1.5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">{entry.ligand} (Donor: {entry.donor})</span>
          <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-semibold">{entry.tier}</span>
        </div>
        <p className="opacity-85">{entry.spinBiasNote}</p>
      </div>
    </div>
  );
};

// 7. Crystal Field Splitting (Oh/Td/D4h) & CFSE Calculator Lab
export const CftSplittingCfseLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [geom, setGeom] = useState<'octahedral' | 'tetrahedral' | 'square-planar'>('octahedral');
  const [dCount, setDCount] = useState<number>(6);
  const [spin, setSpin] = useState<'high' | 'low'>('low');

  const cftResult = useMemo(
    () => (geom === 'tetrahedral' ? solveTetrahedralCFT(dCount) : solveOctahedralCFT(dCount, spin)),
    [geom, dCount, spin]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Crystal Field Splitting &amp; CFSE Calculator (Δₒ, Δₜ = 4/9 Δₒ, μ_so)
          </h4>
        </div>
        <div className="flex gap-1.5">
          {(['octahedral', 'tetrahedral', 'square-planar'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGeom(g)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                geom === g ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDCount(d)}
              className={`px-2 py-1 rounded-lg text-xs font-mono font-bold ${
                dCount === d ? 'bg-amber-500 text-slate-950' : s.btnNeutral
              }`}
            >
              d{d}
            </button>
          ))}
        </div>
        {geom === 'octahedral' && dCount >= 4 && dCount <= 7 && (
          <div className="flex gap-1.5">
            {(['high', 'low'] as const).map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpin(sp)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                  spin === sp ? 'bg-violet-600 text-white font-bold' : s.btnNeutral
                }`}
              >
                {sp} Spin ({sp === 'high' ? 'Δₒ < P' : 'Δₒ > P'})
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-xl bg-[#060916] text-white border border-slate-700/60">
        <CrystalFieldDiagram
          geometry={geom}
          dElectrons={dCount}
          spinState={spin}
          deltaLabel={geom !== 'square-planar' ? `CFSE = ${cftResult.cfseString}` : `Sq. Planar d^${dCount}`}
        />
      </div>

      {geom !== 'square-planar' && (
        <div className={`${s.inset} p-2.5 flex flex-wrap justify-between gap-2 text-xs font-mono`}>
          <span>Config: <strong>{cftResult.occupationFormula}</strong></span>
          <span>CFSE: <strong className="text-emerald-500">{cftResult.cfseString}</strong></span>
          <span>n = <strong>{cftResult.unpairedElectrons}</strong> → μ_so = <strong className="text-amber-500">{cftResult.muSpinOnlyBM.toFixed(2)} BM</strong></span>
        </div>
      )}
    </div>
  );
};
