'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

/* ── KaTeX Math Expression Component (Larger, Readable Math & Generous Room) ── */
export function MathExpression({ latex }: { latex: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: true,
        throwOnError: false,
        trust: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return null;
    }
  }, [latex]);

  if (!html) return <code className="font-mono text-sky-200 text-xs sm:text-sm">{latex}</code>;
  return (
    <div
      className="text-white text-xs sm:text-base py-1.5 max-w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] text-center sm:text-left leading-relaxed block w-full"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/* ── Inline KaTeX Math Renderer ─────────────────────────────────────────── */
export function InlineMath({ latex }: { latex: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: false,
        throwOnError: false,
        output: 'htmlAndMathml'
      });
    } catch {
      return null;
    }
  }, [latex]);

  if (!html) return <span className="font-mono text-sky-200 text-xs sm:text-sm">{latex}</span>;
  return <span dangerouslySetInnerHTML={{ __html: html }} className="inline-block text-xs sm:text-sm" />;
}

/* ── 1. Seven Base Units Reference Table ─────────────────────────────────── */
export function BaseUnitsTable() {
  const units = [
    { qty: 'Length', unit: 'metre', sym: 'm', constant: 'Speed of light c' },
    { qty: 'Mass', unit: 'kilogram', sym: 'kg', constant: 'Planck constant h (has prefix)' },
    { qty: 'Time', unit: 'second', sym: 's', constant: 'Cs-133 hyperfine transition' },
    { qty: 'Current', unit: 'ampere', sym: 'A', constant: 'Elementary charge e' },
    { qty: 'Temperature', unit: 'kelvin', sym: 'K', constant: 'Boltzmann constant k_B' },
    { qty: 'Amount', unit: 'mole', sym: 'mol', constant: 'Avogadro constant N_A' },
    { qty: 'Luminous int.', unit: 'candela', sym: 'cd', constant: 'Luminous efficacy K_cd' }
  ];

  return (
    <div className="my-3 p-3 sm:p-4 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2">
      <div className="font-medium text-xs sm:text-sm text-slate-200 flex items-center justify-between flex-wrap gap-1">
        <span>7 SI base standards reference</span>
        <span className="text-[10.5px] sm:text-[11px] text-amber-300 font-mono">kg = base unit of mass</span>
      </div>
      <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/[0.08] text-slate-400 text-xs font-medium">
              <th className="py-2 px-2">Quantity</th>
              <th className="py-2 px-2">Unit</th>
              <th className="py-2 px-2">Symbol</th>
              <th className="py-2 px-2 hidden sm:table-cell">Defining invariant</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04] text-slate-300 text-xs sm:text-[13px]">
            {units.map((u, i) => (
              <tr key={i} className={u.sym === 'kg' ? 'bg-amber-500/10 font-medium' : ''}>
                <td className="py-2 px-2 whitespace-nowrap">{u.qty}</td>
                <td className="py-2 px-2 whitespace-nowrap">{u.unit}</td>
                <td className="py-2 px-2 font-mono text-sky-300 font-semibold">{u.sym}</td>
                <td className="py-2 px-2 text-slate-400 text-xs hidden sm:table-cell">{u.constant}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── 2. Significant Figures Comparison ───────────────────────────────────── */
export function SigFigComparisonCard() {
  return (
    <div className="my-3 p-3 sm:p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-[13px]">
      <div className="p-3 rounded-lg bg-[#141824] border border-amber-500/20 space-y-1">
        <p className="font-semibold text-amber-300 text-xs sm:text-sm">Multiplication and division (count law)</p>
        <p className="text-slate-300 leading-relaxed">Governed by <strong>fewest significant figures</strong>.</p>
        <p className="font-mono text-xs sm:text-[12.5px] text-slate-200 pt-0.5">
          2.4 (2 SF) × 3.12 (3 SF) = 7.488 ⟹ <strong className="text-white font-semibold">7.5 (2 SF)</strong>
        </p>
      </div>

      <div className="p-3 rounded-lg bg-[#141824] border border-emerald-500/20 space-y-1">
        <p className="font-semibold text-emerald-300 text-xs sm:text-sm">Addition and subtraction (decimal position)</p>
        <p className="text-slate-300 leading-relaxed">Governed by <strong>least precise decimal place</strong>.</p>
        <p className="font-mono text-xs sm:text-[12.5px] text-slate-200 pt-0.5">
          12.1 (1 dec) + 0.004 (3 dec) = 12.104 ⟹ <strong className="text-white font-semibold">12.1 (1 dec)</strong>
        </p>
      </div>
    </div>
  );
}

/* ── 3. Work vs Torque Comparison ────────────────────────────────────────── */
export function WorkTorqueComparisonCard() {
  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2 text-xs sm:text-[13px]">
      <div className="flex items-center justify-between text-slate-200 font-medium text-xs sm:text-sm">
        <span>Cross-concept insight: Dimensional degeneracy</span>
        <span className="font-mono text-[10.5px] bg-emerald-500/15 text-emerald-300 px-2 py-0.5 rounded font-medium">[ML²T⁻²]</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-200">
        <div className="p-2.5 bg-[#141824] rounded-lg border border-white/[0.06] space-y-0.5">
          <p className="font-medium text-sky-300 text-xs sm:text-sm">Work and energy (W)</p>
          <p className="text-slate-300 text-xs">Scalar dot product: <span className="font-mono text-sky-200">W = F · d</span> (Joules)</p>
        </div>
        <div className="p-2.5 bg-[#141824] rounded-lg border border-white/[0.06] space-y-0.5">
          <p className="font-medium text-amber-300 text-xs sm:text-sm">Torque (τ)</p>
          <p className="text-slate-300 text-xs">Vector cross product: <span className="font-mono text-amber-200">τ = r × F</span> (N·m)</p>
        </div>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed pt-0.5">
        Core takeaway: Identical dimensions do not imply physical identity or interchangeability.
      </p>
    </div>
  );
}

/* ── 4. Equation Checking Comparison ─────────────────────────────────────── */
export function EquationCheckingCard() {
  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2 text-xs sm:text-[13px]">
      <p className="font-medium text-slate-200 text-xs sm:text-sm">
        Side-by-side dimensional homogeneity test
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs sm:text-[12.5px]">
        <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-200">
          <span className="font-semibold text-emerald-400">✓ Valid: </span>
          <span>v² = u² + 2as ([L²T⁻²])</span>
        </div>
        <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200">
          <span className="font-semibold text-rose-400">✗ Invalid: </span>
          <span>v = u + at² ([LT⁻¹] ≠ [L])</span>
        </div>
      </div>
    </div>
  );
}

/* ── 5. Simple Pendulum SVG Vector ───────────────────────────────────────── */
export function SimplePendulumSvg() {
  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-[13px]">
      <svg viewBox="0 0 160 135" className="w-28 h-24 flex-shrink-0" aria-label="Simple pendulum diagram">
        <line x1="20" y1="12" x2="140" y2="12" stroke="#475569" strokeWidth="2" strokeDasharray="3 3" />
        <rect x="76" y="10" width="8" height="4" fill="#38BDF8" rx="1" />
        <line x1="80" y1="12" x2="80" y2="120" stroke="#334155" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M 80,45 A 33 33 0 0 1 95,43" fill="none" stroke="#F59E0B" strokeWidth="1.5" />
        <text x="86" y="38" fill="#F59E0B" fontSize="9" fontFamily="monospace">θ</text>
        <line x1="80" y1="12" x2="115" y2="95" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="104" y="52" fill="#38BDF8" fontSize="10" fontFamily="sans-serif">ℓ</text>
        <line x1="115" y1="95" x2="94" y2="86" stroke="#FB7185" strokeWidth="1.5" />
        <text x="64" y="80" fill="#FB7185" fontSize="8" fontFamily="sans-serif">mg sin θ</text>
        <line x1="115" y1="95" x2="115" y2="122" stroke="#34D399" strokeWidth="1.5" />
        <text x="120" y="118" fill="#34D399" fontSize="8" fontFamily="sans-serif">mg</text>
        <circle cx="115" cy="95" r="8" fill="#0284C7" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="111" y="98" fill="#FFFFFF" fontSize="8" fontWeight="600">m</text>
      </svg>
      <div className="space-y-1.5 flex-1 text-slate-200">
        <p className="font-semibold text-white text-xs sm:text-sm">
          Pendulum dimensional derivation: <span className="font-mono text-sky-300 font-semibold">T ∝ √(ℓ/g)</span>
        </p>
        <p className="text-slate-300 leading-relaxed text-xs">
          Mass drops out ([M⁰]). Dimensional analysis cannot independently deduce the dimensionless factor <span className="font-mono text-white font-medium">2π</span>.
        </p>
      </div>
    </div>
  );
}

/* ── 6. Interactive Scaling Laws Calculator ──────────────────────────────── */
export function ScalingLawsInteractive() {
  const [multiplier, setMultiplier] = useState<number>(4);
  const factor = Math.sqrt(multiplier);

  return (
    <div className="my-3 p-3.5 bg-[#121622] rounded-xl border border-white/[0.08] space-y-2 text-xs sm:text-[13px]">
      <div className="flex items-center justify-between">
        <span className="font-medium text-slate-200 text-xs sm:text-sm">Scaling law: T ∝ √ℓ</span>
        <span className="font-mono text-slate-400 text-xs">g = const</span>
      </div>
      <div className="flex gap-2 flex-wrap py-1">
        {[2, 4, 9, 16].map((m) => (
          <button
            key={m}
            onClick={() => setMultiplier(m)}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg font-mono text-xs font-medium transition-colors ${
              multiplier === m
                ? 'bg-[#1E2536] text-white border border-white/20 font-semibold'
                : 'bg-[#141824] text-slate-300 hover:text-white border border-white/[0.08]'
            }`}
          >
            {m}× length
          </button>
        ))}
      </div>
      <div className="p-2.5 rounded-lg bg-[#141824] border border-white/[0.06] flex items-center justify-between text-xs sm:text-[13px]">
        <span className="text-slate-300">
          Length × <strong className="text-white font-semibold">{multiplier}</strong>:
        </span>
        <span className="font-mono font-semibold text-sky-300">
          Period × {factor} (T_new = {factor} T_old)
        </span>
      </div>
    </div>
  );
}
