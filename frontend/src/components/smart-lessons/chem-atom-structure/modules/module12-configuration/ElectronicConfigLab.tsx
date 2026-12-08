import React, { useState } from 'react';
import { Grid3X3, RotateCcw } from 'lucide-react';
import {
  ATOMIC_ELEMENTS_1_TO_36,
  getElectronicConfiguration,
} from '../../atomEngine';

const HIGHLIGHT_Z = [1, 6, 7, 8, 10, 11, 20, 24, 26, 29, 30, 36];

const SANDBOX_SUBSHELLS = [
  { label: '1s', boxes: 1 },
  { label: '2s', boxes: 1 },
  { label: '2p', boxes: 3 },
  { label: '3s', boxes: 1 },
  { label: '3p', boxes: 3 },
  { label: '4s', boxes: 1 },
  { label: '3d', boxes: 5 },
];

export const ElectronicConfigLab: React.FC = () => {
  const [mode, setMode] = useState<'explorer' | 'builder' | 'ions'>('explorer');
  const [selectedZ, setSelectedZ] = useState(7); // Nitrogen default
  const [ionCharge, setIonCharge] = useState(0);

  // Mode B Interactive Sandbox state: array of spins per box ('empty' | 'up' | 'pair' | 'same_spin_violation')
  const [targetSandboxZ, setTargetSandboxZ] = useState(7);
  const [boxStates, setBoxStates] = useState<Record<string, ('empty' | 'up' | 'pair' | 'same_spin_violation')[]>>(() => ({
    '1s': ['pair'],
    '2s': ['pair'],
    '2p': ['up', 'up', 'up'],
    '3s': ['empty'],
    '3p': ['empty', 'empty', 'empty'],
    '4s': ['empty'],
    '3d': ['empty', 'empty', 'empty', 'empty', 'empty'],
  }));

  const cfg = getElectronicConfiguration({
    Z: selectedZ,
    charge: mode === 'ions' ? ionCharge : 0,
  });

  const cycleBox = (lbl: string, bIdx: number) => {
    setBoxStates((prev) => {
      const next = [...prev[lbl]];
      const order: ('empty' | 'up' | 'pair' | 'same_spin_violation')[] = [
        'empty',
        'up',
        'pair',
        'same_spin_violation',
      ];
      const curIdx = order.indexOf(next[bIdx]);
      next[bIdx] = order[(curIdx + 1) % order.length];
      return { ...prev, [lbl]: next };
    });
  };

  // Validate Sandbox Occupation
  const evaluateSandbox = () => {
    let totalPlaced = 0;
    let pauliViolations = 0;
    let hundNotes: string[] = [];
    const subCounts: Record<string, number> = {};

    for (const ss of SANDBOX_SUBSHELLS) {
      const arr = boxStates[ss.label];
      let sum = 0;
      let emptyCount = 0;
      let pairCount = 0;
      for (const st of arr) {
        if (st === 'up') sum += 1;
        else if (st === 'pair') {
          sum += 2;
          pairCount++;
        } else if (st === 'same_spin_violation') {
          sum += 2;
          pauliViolations++;
        } else emptyCount++;
      }
      if (pairCount > 0 && emptyCount > 0) {
        hundNotes.push(`${ss.label} pairs electrons while empty degenerate boxes remain (violates Hund's ground-state rule).`);
      }
      subCounts[ss.label] = sum;
      totalPlaced += sum;
    }

    const expected = getElectronicConfiguration({ Z: targetSandboxZ, charge: 0 });
    const exactMatch =
      pauliViolations === 0 &&
      hundNotes.length === 0 &&
      expected.valid &&
      expected.subshells.every((s) => (subCounts[s.label] ?? 0) === s.electrons) &&
      totalPlaced === targetSandboxZ;

    return { totalPlaced, pauliViolations, hundNotes, exactMatch };
  };

  const sbEval = evaluateSandbox();

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Grid3X3 className="w-4 h-4" />
            Interactive Lab 12 · Electronic Configuration &amp; Orbital Filling Builder
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect ground-state configurations (Z = 1–36), Cr/Cu exceptions, transition-metal 4s-first ion removal, and test Pauli/Hund rules directly.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedZ(7);
            setIonCharge(0);
            setTargetSandboxZ(7);
            setBoxStates({
              '1s': ['pair'],
              '2s': ['pair'],
              '2p': ['up', 'up', 'up'],
              '3s': ['empty'],
              '3p': ['empty', 'empty', 'empty'],
              '4s': ['empty'],
              '3d': ['empty', 'empty', 'empty', 'empty', 'empty'],
            });
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {[
          { id: 'explorer' as const, label: 'Mode A · Element Explorer (Z=1–36)' },
          { id: 'builder' as const, label: 'Mode B · Interactive Box Filling' },
          { id: 'ions' as const, label: 'Mode C · Ion & Isoelectronic Mode' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              if (m.id === 'ions' && selectedZ < 20) setSelectedZ(26); // showcase Fe2+/Fe3+ cleanly
            }}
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

      {mode !== 'builder' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedZ}
              onChange={(e) => setSelectedZ(Number(e.target.value))}
              className="rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white font-mono"
            >
              {ATOMIC_ELEMENTS_1_TO_36.map((el) => (
                <option key={el.z} value={el.z}>
                  Z = {el.z} · {el.symbol} ({el.name})
                </option>
              ))}
            </select>
            <div className="flex flex-wrap gap-1">
              {HIGHLIGHT_Z.map((zVal) => {
                const el = ATOMIC_ELEMENTS_1_TO_36[zVal - 1];
                return (
                  <button
                    key={zVal}
                    type="button"
                    onClick={() => setSelectedZ(zVal)}
                    className={`px-2 py-1 rounded text-[11px] font-mono cursor-pointer border ${
                      selectedZ === zVal
                        ? 'bg-amber-500 text-black border-amber-300 font-bold'
                        : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {el.symbol}
                  </button>
                );
              })}
            </div>
          </div>

          {mode === 'ions' && (
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 flex flex-wrap items-center gap-3 text-xs">
              <span className="text-slate-300">Ionic Charge:</span>
              {[-2, -1, 0, 1, 2, 3].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setIonCharge(q)}
                  className={`px-2.5 py-1 rounded-lg font-mono cursor-pointer border ${
                    ionCharge === q
                      ? 'bg-violet-500 text-white border-violet-300 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {q === 0 ? 'Neutral (0)' : q > 0 ? `+${q}` : q}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setSelectedZ(12);
                  setIonCharge(2);
                }}
                className="ml-auto px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 cursor-pointer"
              >
                10-e⁻ Isoelectronic Example (Mg²⁺)
              </button>
            </div>
          )}

          {cfg.valid ? (
            <div className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-slate-400">
                    Z = {cfg.element.z} · {cfg.element.name} ({cfg.element.category})
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white font-mono mt-0.5">
                    {cfg.element.symbol}
                    {cfg.charge !== 0 ? (cfg.charge > 0 ? `${cfg.charge === 1 ? '⁺' : `${cfg.charge}⁺`}` : `${cfg.charge === -1 ? '⁻' : `${Math.abs(cfg.charge)}⁻`}`) : ''}{' '}
                    : {cfg.shorthandConfig}
                  </div>
                  <div className="text-xs font-mono text-cyan-300 mt-0.5">Full: {cfg.fullConfig}</div>
                </div>

                <div className="flex gap-2 font-mono text-xs text-center">
                  <div className="px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    <div className="text-cyan-300 font-bold text-base">{cfg.electronCount}</div>
                    <div className="text-slate-400 text-[10px]">Total e⁻</div>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <div className="text-amber-300 font-bold text-base">{cfg.unpairedElectrons}</div>
                    <div className="text-slate-400 text-[10px]">Unpaired</div>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <div className="text-emerald-300 font-bold text-base">{cfg.pairedElectrons}</div>
                    <div className="text-slate-400 text-[10px]">Paired</div>
                  </div>
                </div>
              </div>

              {/* Orbital Box Diagram */}
              <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                {cfg.subshells.map((ss) => (
                  <div key={ss.label} className="space-y-1">
                    <div className="text-[11px] font-mono text-slate-400 text-center">{ss.label}</div>
                    <div className="flex gap-1">
                      {ss.boxes.map((bx, bIdx) => (
                        <div
                          key={bIdx}
                          className="w-8 h-8 rounded-md border border-white/20 bg-white/[0.04] flex items-center justify-center font-mono text-xs text-white"
                        >
                          {bx.up ? '↑' : ''}
                          {bx.down ? '↓' : ''}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-xs text-slate-300 flex flex-wrap justify-between gap-2">
                <span>Shells (K, L, M, N): {cfg.shellDistribution.filter((x) => x > 0).join(', ')}</span>
                <span className="text-emerald-300">{cfg.magneticHint}</span>
              </div>

              {cfg.exceptionNote && (
                <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200">
                  <strong>Known Ground-State Exception:</strong> {cfg.exceptionNote}
                </div>
              )}
              {cfg.ionizationNote && (
                <div className="rounded-lg bg-violet-500/10 border border-violet-500/30 p-3 text-xs text-violet-200">
                  <strong>Ionization Removal Rule:</strong> {cfg.ionizationNote}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-200">
              {cfg.error}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-300">Target Ground-State Atom:</span>
              <select
                value={targetSandboxZ}
                onChange={(e) => setTargetSandboxZ(Number(e.target.value))}
                className="rounded-md bg-[#050914] border border-white/15 px-2.5 py-1 text-white font-mono"
              >
                {[6, 7, 8, 11, 24, 29].map((z) => {
                  const el = ATOMIC_ELEMENTS_1_TO_36[z - 1];
                  return (
                    <option key={z} value={z}>
                      {el.symbol} ({el.name}, Z={z})
                    </option>
                  );
                })}
              </select>
            </div>
            <span className="text-slate-400">Click any orbital box to cycle: Empty → ↑ → ↑↓ → ↑↑ (Pauli test)</span>
          </div>

          <div className="flex flex-wrap gap-3 p-4 rounded-xl border border-white/10 bg-[#050914]">
            {SANDBOX_SUBSHELLS.map((ss) => (
              <div key={ss.label} className="space-y-1">
                <div className="text-[11px] font-mono text-slate-400 text-center">{ss.label}</div>
                <div className="flex gap-1">
                  {boxStates[ss.label].map((st, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => cycleBox(ss.label, idx)}
                      className={`w-9 h-9 rounded-md border font-mono text-xs cursor-pointer transition-colors ${
                        st === 'same_spin_violation'
                          ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                          : st === 'empty'
                          ? 'border-white/15 bg-white/[0.02] text-slate-500'
                          : 'border-cyan-400/50 bg-cyan-500/15 text-white'
                      }`}
                    >
                      {st === 'up' ? '↑' : st === 'pair' ? '↑↓' : st === 'same_spin_violation' ? '↑↑' : '·'}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            className={`rounded-xl border p-3.5 text-xs space-y-1 ${
              sbEval.pauliViolations > 0
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                : sbEval.exactMatch
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
            }`}
          >
            <div className="font-bold">
              Placed Electrons: {sbEval.totalPlaced} (Target Z = {targetSandboxZ})
            </div>
            {sbEval.pauliViolations > 0 ? (
              <div>Invalid Quantum State: Parallel spins (↑↑) inside the same orbital violate the Pauli exclusion principle!</div>
            ) : sbEval.exactMatch ? (
              <div>Ground-State Verified! Satisfies Pauli exclusion, Hund’s rule, and observed ground-state occupancies.</div>
            ) : (
              <div>
                Valid Pauli arrangement (possible excited/non-ground state), not the ground state of Z={targetSandboxZ}.{' '}
                {sbEval.hundNotes.join(' ')}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
