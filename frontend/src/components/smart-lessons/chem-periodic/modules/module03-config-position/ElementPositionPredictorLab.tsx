import React, { useState } from 'react';
import { Crosshair, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  ELEMENT_BY_Z,
  ELEMENTS_118,
  getElectronicConfiguration,
  parseConfigurationToPosition,
} from '../../periodicityEngine';

export const ElementPositionPredictorLab: React.FC = () => {
  const [mode, setMode] = useState<'elem_to_pos' | 'config_to_elem' | 'boxes'>('config_to_elem');
  const [selectedZ, setSelectedZ] = useState(16); // Sulfur default matching worked example
  const [configInput, setConfigInput] = useState('[Ne] 3s² 3p⁴');

  const el = ELEMENT_BY_Z[selectedZ] ?? ELEMENT_BY_Z[16];
  const parsed = parseConfigurationToPosition(configInput);
  const ch2Cfg = getElectronicConfiguration({ Z: Math.min(36, Math.max(1, selectedZ)), charge: 0 });

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Crosshair className="w-4 h-4" />
            Interactive Lab 03 · Electronic Configuration &amp; Periodic Position Predictor
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Translate neutral ground-state configurations to Period, Group, and Block—including special cases such as He (1s²) and Pd ([Kr] 4d¹⁰).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedZ(16);
            setConfigInput('[Ne] 3s² 3p⁴');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: 'config_to_elem' as const, label: 'Configuration → Element & Position' },
          { id: 'elem_to_pos' as const, label: 'Element → Configuration & Position' },
          { id: 'boxes' as const, label: 'Orbital Boxes & Period Position (Z=1–36)' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              mode === m.id
                ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === 'config_to_elem' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs text-slate-300">Enter neutral ground-state electronic configuration:</label>
            <input
              type="text"
              value={configInput}
              onChange={(e) => setConfigInput(e.target.value)}
              placeholder="e.g. [Ne] 3s2 3p4 or [Kr] 4d10 or 1s2 2s2 2p6"
              className="w-full rounded-xl bg-[#050914] border border-white/15 px-3.5 py-2 text-sm font-mono text-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {[
                '1s²',
                '[He] 2s¹',
                '[Ne] 3s² 3p⁴',
                '[Ar] 3d⁵ 4s¹',
                '[Ar] 3d¹⁰ 4s¹',
                '[Kr] 4d¹⁰',
                '[Xe] 6s²',
                '[Ne] 2d³ (Invalid)',
              ].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setConfigInput(preset.replace(' (Invalid)', ''))}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-[11px] font-mono text-slate-200 cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {parsed.valid && parsed.element ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Neutral Element Identified: {parsed.element.name} ({parsed.element.symbol}, Z = {parsed.totalElectrons})
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center pt-1">
                <div className="p-2.5 rounded-lg bg-[#050914] border border-white/10">
                  <div className="text-slate-400">Period</div>
                  <div className="text-white font-bold text-base">{parsed.period}</div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#050914] border border-white/10">
                  <div className="text-slate-400">Group</div>
                  <div className="text-amber-300 font-bold text-base">
                    {parsed.group !== null ? parsed.group : 'f-block strip'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-[#050914] border border-white/10">
                  <div className="text-slate-400">Block</div>
                  <div className="text-cyan-300 font-bold text-base">{parsed.block}-block</div>
                </div>
              </div>
              <p className="text-xs text-slate-200 pt-1">{parsed.reasoning}</p>
            </div>
          ) : (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 flex items-center gap-2 text-xs text-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{parsed.error}</span>
            </div>
          )}
        </div>
      )}

      {mode === 'elem_to_pos' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedZ}
              onChange={(e) => setSelectedZ(Number(e.target.value))}
              className="rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white font-mono"
            >
              {ELEMENTS_118.map((e) => (
                <option key={e.z} value={e.z}>
                  {e.z} · {e.symbol} ({e.name})
                </option>
              ))}
            </select>
            {[2, 16, 24, 29, 46, 57, 79, 118].map((zVal) => {
              const item = ELEMENT_BY_Z[zVal];
              return (
                <button
                  key={zVal}
                  type="button"
                  onClick={() => setSelectedZ(zVal)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    selectedZ === zVal
                      ? 'bg-amber-500 text-black border-amber-300 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {item.symbol} ({zVal})
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#050914] p-4 font-mono text-xs space-y-2">
            <div className="text-base font-bold text-white">
              {el.name} ({el.symbol}, Z = {el.z})
            </div>
            <div className="text-cyan-300">Observed Ground-State Config: {el.config}</div>
            <div className="text-amber-300">
              Location: Period {el.period} · {el.group !== null ? `Group ${el.group}` : 'Detached f-block series'} · {el.block}-block
            </div>
            {el.classificationNote && (
              <div className="text-slate-300 font-sans pt-1">{el.classificationNote}</div>
            )}
          </div>
        </div>
      )}

      {mode === 'boxes' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-300">Select element (Z = 1–36):</span>
            <select
              value={Math.min(36, selectedZ)}
              onChange={(e) => setSelectedZ(Number(e.target.value))}
              className="rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white font-mono"
            >
              {ELEMENTS_118.slice(0, 36).map((e) => (
                <option key={e.z} value={e.z}>
                  {e.z} · {e.symbol} ({e.name})
                </option>
              ))}
            </select>
          </div>
          {ch2Cfg.valid && (
            <div className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-3">
              <div className="text-xs font-mono text-cyan-300">
                {ch2Cfg.element.symbol} (Z={ch2Cfg.element.z}): Period {ELEMENT_BY_Z[ch2Cfg.element.z].period} · Group {ELEMENT_BY_Z[ch2Cfg.element.z].group} · {ELEMENT_BY_Z[ch2Cfg.element.z].block}-block · {ch2Cfg.shorthandConfig}
              </div>
              <div className="flex flex-wrap gap-3">
                {ch2Cfg.subshells.map((ss) => (
                  <div key={ss.label} className="space-y-1">
                    <div className="text-[11px] font-mono text-slate-400 text-center">{ss.label}</div>
                    <div className="flex gap-1">
                      {ss.boxes.map((bx, i) => (
                        <div key={i} className="w-7 h-7 rounded border border-white/20 bg-white/[0.04] flex items-center justify-center font-mono text-xs text-white">
                          {bx.up ? '↑' : ''}
                          {bx.down ? '↓' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
