import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import {
  ATOM_CONSTANTS,
  computeBlackbodySpectrum,
  computeEMWaveFromWavelength,
  computeHydrogenicTransition,
  computePhotoelectricEffect,
  formatSci,
  visibleWavelengthToColor,
} from '../../../atomEngine';
import { BlockMath, InlineMath, useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useLabStyles() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    shell: isLight
      ? 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-sm text-slate-900'
      : 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-500/25 bg-[#080d22] p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-lg text-slate-100',
    inset: isLight
      ? 'rounded-xl border border-slate-200 bg-slate-50/90'
      : 'rounded-xl border border-white/10 bg-[#050814]',
    btnNeutral: isLight
      ? 'min-h-[38px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800'
      : 'min-h-[38px] bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200',
    svgBg: isLight ? '#f8fafc' : '#050814',
    gridLine: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
    textMain: isLight ? '#0f172a' : '#f1f5f9',
    textMuted: isLight ? '#475569' : '#94a3b8',
  };
}

// ============================================================================
// 5. ELECTROMAGNETIC WAVE EXPLORER (Topic 3 · Mod 3.1)
// ============================================================================
export const EmWaveExplorer: React.FC = () => {
  const st = useLabStyles();
  const rootRef = useRef<HTMLDivElement>(null);
  const [logLamM, setLogLamM] = useState(-6.3); // ~501 nm visible
  const [phase, setPhase] = useState(0);
  const [animating, setAnimating] = useState(true);
  const [visibleOnScreen, setVisibleOnScreen] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setVisibleOnScreen(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animating || !visibleOnScreen || prefersReduced) return;
    let raf = 0;
    const tick = () => {
      setPhase((p) => (p + 0.08) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animating, visibleOnScreen]);

  const lambdaM = Math.pow(10, logLamM);
  const em = useMemo(() => computeEMWaveFromWavelength(lambdaM), [lambdaM]);

  const waveCycles = Math.max(1.5, Math.min(7, 2.5 + (-logLamM - 6.3) * 0.8));
  const ePts: string[] = [];
  const bPts: string[] = [];
  for (let i = 0; i <= 70; i++) {
    const x = 18 + (i / 70) * 324;
    const th = (i / 70) * waveCycles * Math.PI * 2 - phase;
    ePts.push(`${x.toFixed(1)},${(74 - Math.sin(th) * 38).toFixed(1)}`);
    bPts.push(`${x.toFixed(1)},${(74 + Math.sin(th) * 20).toFixed(1)}`);
  }

  return (
    <div ref={rootRef} className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 05 · Transverse Wave Mechanics
          </span>
          <h4 className="text-base font-bold font-heading">Electromagnetic-Wave Explorer</h4>
        </div>
        <button
          type="button"
          onClick={() => setAnimating((a) => !a)}
          className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer ${st.btnNeutral}`}
        >
          {animating ? 'Pause Wave' : 'Play Wave'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 360 148" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Animated orthogonal electric and magnetic field wave">
            <rect x="0" y="0" width="360" height="148" fill={st.svgBg} />
            <line x1="16" y1="74" x2="346" y2="74" stroke={st.gridLine} strokeWidth="1.5" />
            <polyline points={bPts.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 2" />
            <polyline points={ePts.join(' ')} fill="none" stroke={em.valid && em.visibleColor.hex ? em.visibleColor.hex : '#22d3ee'} strokeWidth="2.5" />
            <text x="18" y="18" fontSize="9.5" fontWeight="bold" fill="#22d3ee">E (+y)</text>
            <text x="64" y="18" fontSize="9.5" fontWeight="bold" fill="#f59e0b">B (+z)</text>
            <text x="342" y="18" textAnchor="end" fontSize="9.5" fill={st.textMuted} fontFamily="monospace">c = νλ</text>
          </svg>

          {em.valid && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Region</div>
                <div className="font-bold text-amber-400">{em.region}</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Wavelength λ</div>
                <div className="font-bold text-cyan-400">{formatSci(em.wavelengthNm, 3)} nm</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Frequency ν</div>
                <div className="font-bold">{formatSci(em.frequencyHz, 3)} Hz</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Wave No. ν̃</div>
                <div className="font-bold text-emerald-400">{formatSci(em.waveNumberPerCm, 3)} cm⁻¹</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>log₁₀(λ in meters)</span>
              <span className="font-bold text-cyan-400">10^{logLamM.toFixed(2)} m</span>
            </div>
            <input
              type="range"
              min={-12}
              max={2}
              step={0.05}
              value={logLamM}
              onChange={(e) => setLogLamM(Number(e.target.value))}
              className="w-full accent-cyan-400"
              aria-label="Logarithm of wavelength in meters"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { lbl: 'Gamma (1 pm)', val: -12 },
              { lbl: 'X-ray (1 Å)', val: -10 },
              { lbl: 'UV (250 nm)', val: -6.6 },
              { lbl: 'Green (532 nm)', val: -6.27 },
              { lbl: 'IR (10 µm)', val: -5 },
              { lbl: 'Radio (10 m)', val: 1 },
            ].map((b) => (
              <button
                key={b.lbl}
                type="button"
                onClick={() => setLogLamM(b.val)}
                className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer ${st.btnNeutral}`}
              >
                {b.lbl}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. ELECTROMAGNETIC SPECTRUM NAVIGATOR (Topic 3 · Mod 3.2)
// ============================================================================
const SPECTRUM_BANDS = [
  { id: 'gamma', label: 'Gamma Rays', lamLabel: '< 0.01 nm', freqLabel: '> 3 × 10¹⁹ Hz', lamM: 1e-12, use: 'Nuclear transitions, medical sterilization' },
  { id: 'xray', label: 'X-rays', lamLabel: '0.01 – 10 nm', freqLabel: '3×10¹⁶ – 3×10¹⁹ Hz', lamM: 1e-10, use: 'Inner-shell atomic transitions, crystal diffraction' },
  { id: 'uv', label: 'Ultraviolet (UV)', lamLabel: '10 – 380 nm', freqLabel: '7.9×10¹⁴ – 3×10¹⁶ Hz', lamM: 250e-9, use: 'Lyman H-series, valence electronic ionization' },
  { id: 'vis', label: 'Visible Light', lamLabel: '~380 – 750 nm', freqLabel: '4×10¹⁴ – 7.9×10¹⁴ Hz', lamM: 550e-9, use: 'Balmer H-series, human vision window' },
  { id: 'ir', label: 'Infrared (IR)', lamLabel: '750 nm – 1 mm', freqLabel: '3×10¹¹ – 4×10¹⁴ Hz', lamM: 5e-6, use: 'Molecular vibrations, Paschen/Brackett/Pfund' },
  { id: 'micro', label: 'Microwaves', lamLabel: '1 mm – 1 m', freqLabel: '3×10⁸ – 3×10¹¹ Hz', lamM: 0.01, use: 'Molecular rotations, radar' },
  { id: 'radio', label: 'Radio Waves', lamLabel: '> 1 m', freqLabel: '< 3×10⁸ Hz', lamM: 10, use: 'NMR / MRI spin transitions, broadcast' },
] as const;

export const EmSpectrumNavigator: React.FC = () => {
  const st = useLabStyles();
  const [selectedBandId, setSelectedBandId] = useState<string>('vis');
  const [visibleNm, setVisibleNm] = useState(550);

  const band = SPECTRUM_BANDS.find((b) => b.id === selectedBandId) ?? SPECTRUM_BANDS[3];
  const lamM = selectedBandId === 'vis' ? visibleNm * 1e-9 : band.lamM;
  const em = useMemo(() => computeEMWaveFromWavelength(lamM), [lamM]);
  const visColor = visibleWavelengthToColor(visibleNm);

  return (
    <div className={st.shell}>
      <div className="space-y-1 border-b border-white/10 pb-2.5">
        <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
          Interactive Lab 06 · Logarithmic Spectral Navigator
        </span>
        <h4 className="text-base font-bold font-heading">Electromagnetic Spectrum Navigator</h4>
      </div>

      <div className="space-y-3 text-sm">
        {/* Interactive band strip */}
        <div className="grid grid-cols-2 min-[420px]:grid-cols-4 sm:grid-cols-7 gap-1.5">
          {SPECTRUM_BANDS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBandId(b.id)}
              className={`min-h-[40px] px-2 py-1.5 rounded-xl font-mono text-[11px] text-center cursor-pointer border transition ${
                selectedBandId === b.id
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : st.btnNeutral
              }`}
            >
              {b.label.replace(' (UV)', '').replace(' (IR)', '').replace(' Light', '').replace(' Waves', '').replace(' Rays', '')}
            </button>
          ))}
        </div>

        {/* Selected Band Diagnostic */}
        <div className={`p-3 space-y-2.5 ${st.inset}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-base text-cyan-400">{band.label}</span>
            <span className="font-mono text-xs opacity-75">Convention range: {band.lamLabel}</span>
          </div>

          {selectedBandId === 'vis' && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span>Tune Visible λ: <strong>{visibleNm} nm</strong></span>
                <span className="px-2 py-0.5 rounded font-bold text-black" style={{ backgroundColor: visColor.hex ?? '#22d3ee' }}>
                  {visColor.label}
                </span>
              </div>
              <input
                type="range"
                min={380}
                max={750}
                step={5}
                value={visibleNm}
                onChange={(e) => setVisibleNm(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
          )}

          {em.valid && (
            <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 font-mono text-xs">
              <div>
                <span className="opacity-65 block text-[10px]">FREQUENCY RANGE</span>
                <strong>{band.freqLabel}</strong>
              </div>
              <div>
                <span className="opacity-65 block text-[10px]">PHOTON ENERGY</span>
                <strong className="text-amber-400">{formatSci(em.photonEnergyEv, 3)} eV</strong>
              </div>
              <div>
                <span className="opacity-65 block text-[10px]">SPECTROSCOPIC CONTEXT</span>
                <span className="font-sans">{band.use}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 7. BLACKBODY RADIATION GRAPH (Topic 3 · Mod 3.3)
// ============================================================================
export const BlackbodyRadiationGraph: React.FC = () => {
  const st = useLabStyles();
  const [tempK, setTempK] = useState(5000);
  const [showClassical, setShowClassical] = useState(true);

  const cur = useMemo(() => computeBlackbodySpectrum({ tempKelvin: tempK, minNm: 150, maxNm: 2600, points: 85 }), [tempK]);
  const ref3000 = useMemo(() => computeBlackbodySpectrum({ tempKelvin: 3000, minNm: 150, maxNm: 2600, points: 85 }), []);
  const ref6000 = useMemo(() => computeBlackbodySpectrum({ tempKelvin: 6000, minNm: 150, maxNm: 2600, points: 85 }), []);

  const maxY = ref6000.valid ? Math.max(ref6000.peakRadianceW, cur.valid ? cur.peakRadianceW : 0) : 1;

  const toPoints = (samples: { nm: number; radianceW: number; classicalRayleighW: number }[], key: 'radianceW' | 'classicalRayleighW') =>
    samples
      .map((s) => {
        const x = 36 + ((s.nm - 150) / 2450) * 326;
        const val = Math.min(maxY * 1.15, s[key]);
        const y = 148 - (val / maxY) * 116;
        return `${x.toFixed(1)},${Math.max(12, y).toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 07 · Exact Planck Radiance + Wien Law
          </span>
          <h4 className="text-base font-bold font-heading">Blackbody Spectral Radiance Graph</h4>
        </div>
        <button
          type="button"
          onClick={() => setShowClassical((s) => !s)}
          className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer ${st.btnNeutral}`}
        >
          {showClassical ? 'Hide Classical UV Catastrophe' : 'Show Rayleigh–Jeans Failure'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 380 176" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Planck blackbody spectral radiance curves versus wavelength at selected temperature and reference temperatures">
            <rect x="0" y="0" width="380" height="176" fill={st.svgBg} />
            {/* Visible Highlight Strip */}
            <rect
              x={36 + ((380 - 150) / 2450) * 326}
              y="18"
              width={((750 - 380) / 2450) * 326}
              height="130"
              fill="#22d3ee"
              opacity="0.1"
            />
            <text x={36 + ((565 - 150) / 2450) * 326} y="27" textAnchor="middle" fontSize="8.5" fill="#22d3ee">Visible</text>
            <line x1="36" y1="148" x2="364" y2="148" stroke={st.textMuted} strokeWidth="1.5" />
            <line x1="36" y1="16" x2="36" y2="148" stroke={st.textMuted} strokeWidth="1.5" />

            {ref3000.valid && (
              <polyline points={toPoints(ref3000.samples, 'radianceW')} fill="none" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="3 3" />
            )}
            {ref6000.valid && (
              <polyline points={toPoints(ref6000.samples, 'radianceW')} fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.7" />
            )}
            {showClassical && cur.valid && (
              <polyline points={toPoints(cur.samples, 'classicalRayleighW')} fill="none" stroke="#fb7185" strokeWidth="1.6" strokeDasharray="5 3" />
            )}
            {cur.valid && (
              <polyline points={toPoints(cur.samples, 'radianceW')} fill="none" stroke="#f59e0b" strokeWidth="2.8" />
            )}
            <text x="200" y="166" textAnchor="middle" fontSize="9.5" fill={st.textMuted}>
              Wavelength λ (150 – 2600 nm)
            </text>
            <text x="14" y="88" transform="rotate(-90 14 88)" textAnchor="middle" fontSize="9" fill={st.textMuted}>
              B_λ (Planck)
            </text>
          </svg>

          {cur.valid && (
            <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-2 font-mono text-xs">
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Temperature T</div>
                <div className="font-bold text-amber-400">{tempK} K</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Wien Peak λ_max</div>
                <div className="font-bold text-cyan-400">{cur.lambdaPeakNm.toFixed(1)} nm</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Peak Region</div>
                <div className="font-bold text-emerald-400">{cur.peakRegion}</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Blackbody Temperature T</span>
              <span className="font-bold text-amber-400">{tempK} K</span>
            </div>
            <input type="range" min={1800} max={7500} step={100} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[2500, 3500, 4500, 5800, 7000].map((tk) => (
              <button key={tk} type="button" onClick={() => setTempK(tk)} className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer ${st.btnNeutral}`}>
                {tk} K
              </button>
            ))}
          </div>
          <BlockMath math={String.raw`\lambda_{\max} T = b \approx 2.898 \times 10^{-3}\text{ m}\cdot\text{K}`} bare />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. PHOTON ENERGY CONVERTER (Topic 3 · Mod 3.4 & 3.5)
// ============================================================================
export const PhotonEnergyConverter: React.FC = () => {
  const st = useLabStyles();
  const [wavelengthNm, setWavelengthNm] = useState(620);
  const [pulseTotalJ, setPulseTotalJ] = useState(1.0e-3);

  const em = useMemo(() => computeEMWaveFromWavelength(wavelengthNm * 1e-9), [wavelengthNm]);
  const approxEv = wavelengthNm > 0 ? 1240 / wavelengthNm : 0;
  const photonCount = em.valid && em.photonEnergyJ > 0 ? pulseTotalJ / em.photonEnergyJ : 0;

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 08 · E = hc/λ &amp; Molar Photons
          </span>
          <h4 className="text-base font-bold font-heading">Photon-Energy &amp; Unit Converter</h4>
        </div>
        <div className="flex flex-wrap gap-1">
          {[248, 400, 500, 620, 656.3].map((lam) => (
            <button key={lam} type="button" onClick={() => setWavelengthNm(lam)} className={`px-2 py-1 rounded text-xs font-mono cursor-pointer ${st.btnNeutral}`}>
              {lam} nm
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-1 min-[380px]:grid-cols-2 gap-2 font-mono text-xs">
          {em.valid && (
            <>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">Exact Energy (eV)</div>
                <div className="text-base font-extrabold text-amber-400">{em.photonEnergyEv.toFixed(4)} eV</div>
                <div className="text-[10.5px] opacity-75">Shortcut 1240/λ ≈ {approxEv.toFixed(3)} eV</div>
              </div>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">Energy per Photon (J)</div>
                <div className="text-base font-extrabold text-cyan-400">{formatSci(em.photonEnergyJ, 4)} J</div>
                <div className="text-[10.5px] opacity-75">ν = {formatSci(em.frequencyHz, 3)} Hz</div>
              </div>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">Molar Photon Energy</div>
                <div className="text-base font-extrabold text-emerald-400">{em.molarEnergyKJPerMol.toFixed(1)} kJ/mol</div>
              </div>
              <div className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-70 uppercase">Photons in {formatSci(pulseTotalJ, 2)} J Pulse</div>
                <div className="text-base font-extrabold text-purple-400">{formatSci(photonCount, 3)}</div>
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <label className={`p-2.5 block space-y-1 ${st.inset}`}>
            <span className="font-mono font-bold block">Wavelength λ (nm) · 1 nm = 10 Å</span>
            <input
              type="number"
              min={1}
              step={1}
              value={wavelengthNm}
              onChange={(e) => setWavelengthNm(Math.max(1, Number(e.target.value) || 1))}
              className={`w-full px-2.5 py-1.5 rounded-lg border font-mono ${st.isLight ? 'bg-white border-slate-300' : 'bg-[#080d22] border-white/15'}`}
            />
          </label>
          <label className={`p-2.5 block space-y-1 ${st.inset}`}>
            <span className="font-mono font-bold block">Total Beam Pulse Energy (J)</span>
            <input
              type="number"
              min={1e-18}
              step={0.0005}
              value={pulseTotalJ}
              onChange={(e) => setPulseTotalJ(Math.max(1e-18, Number(e.target.value) || 1e-3))}
              className={`w-full px-2.5 py-1.5 rounded-lg border font-mono ${st.isLight ? 'bg-white border-slate-300' : 'bg-[#080d22] border-white/15'}`}
            />
          </label>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 9. PHOTOELECTRIC EFFECT SIMULATOR (Topic 3 · Mod 3.6)
// ============================================================================
const METAL_TARGETS = [
  { name: 'Cesium (Cs)', phiEv: 2.14 },
  { name: 'Potassium (K)', phiEv: 2.30 },
  { name: 'Sodium (Na)', phiEv: 2.75 },
  { name: 'Zinc (Zn)', phiEv: 4.30 },
  { name: 'Platinum (Pt)', phiEv: 5.65 },
];

export const PhotoelectricEffectSimulator: React.FC = () => {
  const st = useLabStyles();
  const [phiEv, setPhiEv] = useState(2.30);
  const [wavelengthNm, setWavelengthNm] = useState(310);
  const [intensityPct, setIntensityPct] = useState(65);
  const [appliedVoltageV, setAppliedVoltageV] = useState(0);

  const pe = useMemo(() => computePhotoelectricEffect({ wavelengthNm, workFunctionEv: phiEv }), [wavelengthNm, phiEv]);

  // Saturation current proportional to intensity ONLY when emitted === true
  const satCurrent = pe.valid && pe.emitted ? (intensityPct / 100) * 1.0 : 0;
  const vs = pe.valid && pe.stoppingPotentialV !== null ? pe.stoppingPotentialV : 0;
  const currentAtV =
    !pe.valid || !pe.emitted || appliedVoltageV < -vs
      ? 0
      : satCurrent / (1 + Math.exp(-(appliedVoltageV + vs * 0.55) * 4));

  // Build I-V curve points
  const ivPts: string[] = [];
  for (let i = 0; i <= 50; i++) {
    const v = -5 + (i / 50) * 10; // -5V to +5V
    const curr =
      !pe.valid || !pe.emitted || v < -vs ? 0 : satCurrent / (1 + Math.exp(-(v + vs * 0.55) * 4));
    const px = 28 + ((v + 5) / 10) * 290;
    const py = 122 - curr * 86;
    ivPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 09 · Single-Photon Einstein Model
          </span>
          <h4 className="text-base font-bold font-heading">Photoelectric-Effect Simulator</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setPhiEv(2.30);
            setWavelengthNm(310);
            setIntensityPct(65);
            setAppliedVoltageV(0);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 340 148" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Photocurrent versus applied potential showing threshold stopping voltage and intensity saturation">
            <rect x="0" y="0" width="340" height="148" fill={st.svgBg} />
            <line x1="28" y1="122" x2="320" y2="122" stroke={st.textMuted} strokeWidth="1.5" />
            <line x1="173" y1="18" x2="173" y2="128" stroke={st.gridLine} strokeWidth="1.5" />
            <polyline points={ivPts.join(' ')} fill="none" stroke={pe.valid && pe.emitted ? '#10b981' : '#fb7185'} strokeWidth="2.6" />
            <circle cx={28 + ((appliedVoltageV + 5) / 10) * 290} cy={122 - currentAtV * 86} r="4.5" fill="#f59e0b" />
            <text x="173" y="139" textAnchor="middle" fontSize="9.5" fill={st.textMuted}>
              Collector Voltage V (−5 V to +5 V) · −V_s = {pe.valid && pe.emitted ? `−${vs.toFixed(2)} V` : 'No emission'}
            </text>
          </svg>

          {pe.valid && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Emission</div>
                <div className={`font-bold ${pe.emitted ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {pe.emitted ? 'YES (ν ≥ ν₀)' : 'NONE (ν < ν₀)'}
                </div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">K_max</div>
                <div className="font-bold text-cyan-400">{pe.kMaxEv.toFixed(3)} eV</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Threshold λ₀</div>
                <div className="font-bold text-amber-400">{pe.thresholdWavelengthNm.toFixed(1)} nm</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Stopping V_s</div>
                <div className="font-bold">{pe.stoppingPotentialV !== null ? `${pe.stoppingPotentialV.toFixed(3)} V` : '—'}</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2 text-xs">
          <div className="flex flex-wrap gap-1">
            {METAL_TARGETS.map((m) => (
              <button
                key={m.name}
                type="button"
                onClick={() => setPhiEv(m.phiEv)}
                className={`px-2 py-1 rounded-lg font-mono cursor-pointer border ${
                  Math.abs(phiEv - m.phiEv) < 0.05 ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
                }`}
              >
                {m.name.split(' ')[0]} ({m.phiEv})
              </button>
            ))}
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Wavelength λ</span>
              <span className="font-bold text-cyan-400">{wavelengthNm} nm ({(ATOM_CONSTANTS.HC_EV_NM / wavelengthNm).toFixed(2)} eV)</span>
            </div>
            <input type="range" min={180} max={700} step={5} value={wavelengthNm} onChange={(e) => setWavelengthNm(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Light Intensity</span>
              <span className="font-bold text-emerald-400">{intensityPct}%</span>
            </div>
            <input type="range" min={10} max={100} step={5} value={intensityPct} onChange={(e) => setIntensityPct(Number(e.target.value))} className="w-full accent-emerald-400" />
          </div>
          <div className={`p-2.5 space-y-1 ${st.inset}`}>
            <div className="flex justify-between font-mono">
              <span>Applied Collector V</span>
              <span className="font-bold text-amber-400">{appliedVoltageV.toFixed(1)} V</span>
            </div>
            <input type="range" min={-5} max={5} step={0.2} value={appliedVoltageV} onChange={(e) => setAppliedVoltageV(Number(e.target.value))} className="w-full accent-amber-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 10. HYDROGEN SPECTRUM EXPLORER (Topic 3 · Mod 3.8)
// ============================================================================
export const HydrogenSpectrumExplorer: React.FC = () => {
  const st = useLabStyles();
  const [nLower, setNLower] = useState(2);
  const [nUpper, setNUpper] = useState(3);
  const [seriesLimit, setSeriesLimit] = useState(false);

  const safeUpper = seriesLimit ? 999 : Math.max(nLower + 1, nUpper);
  const tr = useMemo(
    () =>
      computeHydrogenicTransition({
        Z: 1,
        ni: safeUpper,
        nf: nLower,
        isSeriesLimit: seriesLimit,
      }),
    [safeUpper, nLower, seriesLimit]
  );

  const levelY = (n: number) => 20 + (1 - (-13.6 / (n * n)) / -13.6) * 140; // n=inf->20, n=1->160

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 10 · Rydberg Formula Explorer
          </span>
          <h4 className="text-base font-bold font-heading">Hydrogen Spectrum Explorer</h4>
        </div>
        <button
          type="button"
          onClick={() => setSeriesLimit((s) => !s)}
          className={`min-h-[38px] px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer border ${
            seriesLimit ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
          }`}
        >
          {seriesLimit ? 'Series Limit Active (n_upper = ∞)' : 'Jump to Series Limit (∞)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <svg viewBox="0 0 360 176" className={`w-full h-auto block rounded-xl border ${st.isLight ? 'border-slate-200' : 'border-white/10'}`} role="img" aria-label="Dynamic hydrogen energy transition arrow">
            <rect x="0" y="0" width="360" height="176" fill={st.svgBg} />
            <line x1="46" y1={20} x2="310" y2={20} stroke="#10b981" strokeDasharray="3 3" strokeWidth="1.3" />
            <text x="42" y="24" textAnchor="end" fontSize="9" fill="#10b981">∞</text>
            {[1, 2, 3, 4, 5, 6].map((lv) => {
              const y = levelY(lv);
              const isAct = lv === nLower || (!seriesLimit && lv === safeUpper);
              return (
                <g key={lv}>
                  <line x1="46" y1={y} x2="310" y2={y} stroke={isAct ? '#f59e0b' : st.gridLine} strokeWidth={isAct ? 2 : 1.2} />
                  {lv <= 4 && (
                    <text x="42" y={y + 3.5} textAnchor="end" fontSize="9" fill={isAct ? '#f59e0b' : st.textMuted}>
                      n={lv}
                    </text>
                  )}
                </g>
              );
            })}
            {tr.valid && (
              <>
                <line
                  x1="175"
                  y1={seriesLimit ? 20 : levelY(safeUpper)}
                  x2="175"
                  y2={levelY(nLower) - 4}
                  stroke={tr.visibleColor.hex ?? '#22d3ee'}
                  strokeWidth="3"
                />
                <polygon
                  points={`170,${levelY(nLower) - 6} 180,${levelY(nLower) - 6} 175,${levelY(nLower)}`}
                  fill={tr.visibleColor.hex ?? '#22d3ee'}
                />
                <text x="190" y={((seriesLimit ? 20 : levelY(safeUpper)) + levelY(nLower)) / 2 + 4} fontSize="10" fontWeight="bold" fill={tr.visibleColor.hex ?? '#22d3ee'}>
                  λ = {tr.wavelengthNm.toFixed(1)} nm ({tr.series.name})
                </text>
              </>
            )}
          </svg>

          {tr.valid && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Series</div>
                <div className="font-bold text-amber-400">{tr.series.name}</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Wavelength λ</div>
                <div className="font-bold text-cyan-400">{tr.wavelengthNm.toFixed(2)} nm</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Photon Energy</div>
                <div className="font-bold text-emerald-400">{tr.photonEnergyEv.toFixed(3)} eV</div>
              </div>
              <div className={`p-2 ${st.inset}`}>
                <div className="text-[10px] opacity-70">Region / ν̃</div>
                <div className="font-bold">{tr.series.region}</div>
                <div className="text-[10px] opacity-75">{formatSci(tr.waveNumberPerM, 3)} m⁻¹</div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2.5 text-xs">
          <div className={`p-2.5 space-y-1.5 ${st.inset}`}>
            <span className="font-mono font-bold block">Lower Level n₁ (Series Family)</span>
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 4, 5, 6].map((nl) => (
                <button
                  key={nl}
                  type="button"
                  onClick={() => {
                    setNLower(nl);
                    if (nUpper <= nl) setNUpper(nl + 1);
                  }}
                  className={`min-h-[36px] px-2.5 rounded-lg font-mono cursor-pointer border ${
                    nLower === nl ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
                  }`}
                >
                  n₁={nl}
                </button>
              ))}
            </div>
          </div>

          {!seriesLimit && (
            <div className={`p-2.5 space-y-1 ${st.inset}`}>
              <div className="flex justify-between font-mono">
                <span>Upper Level n₂ (&gt; n₁)</span>
                <span className="font-bold text-cyan-400">n₂ = {safeUpper}</span>
              </div>
              <input
                type="range"
                min={nLower + 1}
                max={10}
                step={1}
                value={safeUpper}
                onChange={(e) => setNUpper(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>
          )}
          <InlineMath math={String.raw`\frac{1}{\lambda} = R_H\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)`} />
        </div>
      </div>
    </div>
  );
};
