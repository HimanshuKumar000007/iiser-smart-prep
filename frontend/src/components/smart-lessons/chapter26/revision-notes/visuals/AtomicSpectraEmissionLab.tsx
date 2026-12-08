import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { Sparkles, Sun, Flame, Eye, Info } from 'lucide-react';

interface SpectralLine {
  id: string;
  name: string;
  series: 'Balmer' | 'Lyman' | 'Paschen';
  transition: string;
  wavelengthNm: number;
  colorHex: string;
  band: 'UV' | 'Visible' | 'Infrared';
  energyEv: number;
}

const HYDROGEN_LINES: SpectralLine[] = [
  {
    id: 'lyman-alpha',
    name: 'Lyman-α',
    series: 'Lyman',
    transition: 'n = 2 → n = 1',
    wavelengthNm: 121.6,
    colorHex: '#818CF8',
    band: 'UV',
    energyEv: 10.2,
  },
  {
    id: 'lyman-beta',
    name: 'Lyman-β',
    series: 'Lyman',
    transition: 'n = 3 → n = 1',
    wavelengthNm: 102.6,
    colorHex: '#6366F1',
    band: 'UV',
    energyEv: 12.09,
  },
  {
    id: 'balmer-delta',
    name: 'H_δ (Violet)',
    series: 'Balmer',
    transition: 'n = 6 → n = 2',
    wavelengthNm: 410.2,
    colorHex: '#8B5CF6',
    band: 'Visible',
    energyEv: 3.02,
  },
  {
    id: 'balmer-gamma',
    name: 'H_γ (Blue-Violet)',
    series: 'Balmer',
    transition: 'n = 5 → n = 2',
    wavelengthNm: 434.0,
    colorHex: '#3B82F6',
    band: 'Visible',
    energyEv: 2.86,
  },
  {
    id: 'balmer-beta',
    name: 'H_β (Aqua/Teal)',
    series: 'Balmer',
    transition: 'n = 4 → n = 2',
    wavelengthNm: 486.1,
    colorHex: '#06B6D4',
    band: 'Visible',
    energyEv: 2.55,
  },
  {
    id: 'balmer-alpha',
    name: 'H_α (Crimson Red)',
    series: 'Balmer',
    transition: 'n = 3 → n = 2',
    wavelengthNm: 656.3,
    colorHex: '#EF4444',
    band: 'Visible',
    energyEv: 1.89,
  },
  {
    id: 'paschen-alpha',
    name: 'Paschen-α',
    series: 'Paschen',
    transition: 'n = 4 → n = 3',
    wavelengthNm: 1875.1,
    colorHex: '#DC2626',
    band: 'Infrared',
    energyEv: 0.66,
  },
];

export const AtomicSpectraEmissionLab: React.FC = () => {
  const [spectrumMode, setSpectrumMode] = useState<'emission' | 'absorption' | 'continuous'>('emission');
  const [tempMode, setTempMode] = useState<'cold' | 'hot'>('cold');
  const [selectedLine, setSelectedLine] = useState<SpectralLine>(HYDROGEN_LINES[5]); // H_alpha by default

  // Visible spectrum range for display: 380nm to 750nm
  const minVisNm = 380;
  const maxVisNm = 750;
  const getVisiblePct = (nm: number) => {
    return Math.max(0, Math.min(100, ((nm - minVisNm) / (maxVisNm - minVisNm)) * 100));
  };

  const visibleLines = HYDROGEN_LINES.filter((l) => l.band === 'Visible');

  return (
    <div className="p-5 rounded-2xl bg-[#070B1E] border border-cyan-500/20 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5" />
            Interactive Optical Spectra &amp; Fraunhofer Lab
          </span>
          <h4 className="text-base font-bold text-white mt-0.5">
            Continuous vs. Line Emission vs. Line Absorption Spectra
          </h4>
        </div>
        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setSpectrumMode('emission')}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              spectrumMode === 'emission'
                ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Line Emission
          </button>
          <button
            onClick={() => setSpectrumMode('absorption')}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              spectrumMode === 'absorption'
                ? 'bg-indigo-500 text-white font-bold shadow-md shadow-indigo-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Line Absorption
          </button>
          <button
            onClick={() => setSpectrumMode('continuous')}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
              spectrumMode === 'continuous'
                ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Continuous
          </button>
        </div>
      </div>

      {/* Main Spectroscope Band Display */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
          <span>Violet (380 nm)</span>
          <span className="text-white font-bold">
            {spectrumMode === 'emission'
              ? 'Emission Spectrogram (Isolated Bright Quantized Frequencies)'
              : spectrumMode === 'absorption'
              ? 'Absorption Spectrogram (Dark Fraunhofer Resonance Gaps)'
              : 'Blackbody Continuous Spectrogram (Planck Distribution)'}
          </span>
          <span>Red (750 nm)</span>
        </div>

        {/* Visual Spectrograph Strip */}
        <div className="relative h-20 rounded-xl overflow-hidden border-2 border-white/20 shadow-inner bg-black">
          {/* Continuous Rainbow Base (visible in continuous or absorption mode) */}
          {(spectrumMode === 'continuous' || spectrumMode === 'absorption') && (
            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background:
                  'linear-gradient(to right, #4c1d95 0%, #3b82f6 15%, #06b6d4 30%, #10b981 48%, #eab308 65%, #f97316 80%, #ef4444 100%)',
              }}
            />
          )}

          {/* Dark Absorption Lines Notches (if in absorption mode) */}
          {spectrumMode === 'absorption' && (
            <>
              {tempMode === 'hot' ? (
                visibleLines.map((l) => {
                  const pct = getVisiblePct(l.wavelengthNm);
                  return (
                    <div
                      key={l.id}
                      className="absolute top-0 bottom-0 w-[4px] bg-black shadow-[0_0_8px_rgba(0,0,0,0.9)] cursor-pointer group hover:w-[6px] transition-all"
                      style={{ left: `${pct}%` }}
                      onClick={() => setSelectedLine(l)}
                    >
                      <div className="hidden group-hover:flex absolute -top-7 -left-8 bg-slate-900 border border-white/20 text-[10px] text-white px-2 py-0.5 rounded shadow font-mono whitespace-nowrap z-20">
                        Dark Gap: {l.name} ({l.wavelengthNm} nm)
                      </div>
                    </div>
                  );
                })
              ) : (
                /* Cold Gas Notice Overlay */
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex items-center justify-center p-3 text-center">
                  <span className="text-xs font-mono text-amber-300 font-semibold bg-black/80 px-4 py-1.5 rounded-lg border border-amber-400/40">
                    Cold Gas (T &lt; 300 K): No Visible Balmer Absorption! (All electrons in n = 1; absorbs ONLY UV Lyman!)
                  </span>
                </div>
              )}
            </>
          )}

          {/* Bright Emission Lines (if in emission mode) */}
          {spectrumMode === 'emission' && (
            <>
              {visibleLines.map((l) => {
                const pct = getVisiblePct(l.wavelengthNm);
                const isSelected = selectedLine.id === l.id;
                return (
                  <div
                    key={l.id}
                    className={`absolute top-0 bottom-0 w-[4px] cursor-pointer transition-all ${
                      isSelected ? 'w-[7px] z-10' : 'hover:w-[6px]'
                    }`}
                    style={{
                      left: `${pct}%`,
                      backgroundColor: l.colorHex,
                      boxShadow: `0 0 16px ${l.colorHex}, 0 0 4px #FFFFFF`,
                    }}
                    onClick={() => setSelectedLine(l)}
                  >
                    <div className="absolute -top-6 -left-6 bg-slate-900/90 border border-white/20 text-[10px] text-white px-1.5 py-0.5 rounded shadow font-mono whitespace-nowrap">
                      {l.name}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Wavelength Axis Scale */}
        <div className="flex justify-between px-1 text-[10px] text-slate-500 font-mono">
          <span>380nm</span>
          <span>450nm</span>
          <span>500nm</span>
          <span>550nm</span>
          <span>600nm</span>
          <span>650nm</span>
          <span>700nm</span>
          <span>750nm</span>
        </div>
      </div>

      {/* Selected Spectral Line Inspector Card */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-1">
          <div className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">Line Identity</div>
          <div className="text-base font-bold text-white flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: selectedLine.colorHex, boxShadow: `0 0 8px ${selectedLine.colorHex}` }}
            />
            {selectedLine.name}
          </div>
          <div className="text-xs text-slate-300 font-mono">
            Series: <span className="text-cyan-400 font-bold">{selectedLine.series} ({selectedLine.band})</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">Quantum Transition</div>
          <div className="text-base font-bold text-amber-300 font-mono">{selectedLine.transition}</div>
          <div className="text-xs text-slate-300 font-mono">
            Photon Energy: <span className="text-emerald-400 font-bold">ΔE = {selectedLine.energyEv} eV</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-[11px] text-slate-400 font-mono uppercase tracking-wider">Wavelength &amp; Frequency</div>
          <div className="text-base font-bold text-cyan-300 font-mono">λ = {selectedLine.wavelengthNm} nm</div>
          <div className="text-xs text-slate-300 font-mono">
            ν = {(3e8 / (selectedLine.wavelengthNm * 1e-9) / 1e12).toFixed(1)} THz (c / λ)
          </div>
        </div>
      </div>

      {/* Temperature Toggle for Absorption Insight */}
      <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-orange-400 shrink-0" />
          <span className="text-slate-300">
            Gas Temperature Condition (Boltzmann population of excited levels):
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTempMode('cold')}
            className={`px-3 py-1 rounded-lg font-mono transition cursor-pointer ${
              tempMode === 'cold'
                ? 'bg-sky-500 text-black font-bold shadow-md shadow-sky-500/20'
                : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            Cold Gas (Room Temp 300 K)
          </button>
          <button
            onClick={() => setTempMode('hot')}
            className={`px-3 py-1 rounded-lg font-mono transition cursor-pointer ${
              tempMode === 'hot'
                ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/20'
                : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            Hot Plasma (T &gt; 10,000 K)
          </button>
        </div>
      </div>

      {/* Educational Note */}
      <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-200/90 leading-relaxed flex items-start gap-2.5">
        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
        <div>
          <strong>IISER Exam Trap:</strong> Hydrogen absorption spectrum at room temperature shows <em>only Lyman series</em> dark lines in the ultraviolet, because virtually 100% of electrons are in the ground state (<InlineMath math="n=1" />). Photons of the visible Balmer series (<InlineMath math="h\nu = 1.89\text{ to }3.02\text{ eV}" />) pass through cold gas completely unabsorbed because no electrons reside in <InlineMath math="n=2" />!
        </div>
      </div>
    </div>
  );
};
