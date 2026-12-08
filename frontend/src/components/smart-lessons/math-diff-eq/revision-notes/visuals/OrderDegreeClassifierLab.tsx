import React, { useState } from 'react';
import { Sliders, RotateCcw, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { BlockMath, InlineMath } from '../../MathView';
import { classifyDiffEqTemplate, DiffEqClassification } from '../../diffEqEngine';

type ClassifierPresetId =
  | 'highest_power_trap'
  | 'sin_y1_undefined'
  | 'exp_y1_undefined'
  | 'radical_sqrt'
  | 'fractional_cube_root'
  | 'y1_plus_y_eq_x'
  | 'nonlinear_deg1'
  | 'custom_order_deg';

const PRESETS: { id: ClassifierPresetId; label: string; tag: string }[] = [
  { id: 'highest_power_trap', label: "(y'')³ + (y')⁵ + y = 0", tag: 'Power Trap' },
  { id: 'sin_y1_undefined', label: "sin(y') + y = 0", tag: 'Transcendental' },
  { id: 'exp_y1_undefined', label: 'e^(y′) = x + y', tag: 'Nonpolynomial' },
  { id: 'radical_sqrt', label: '√(1 + (y′)²) = x', tag: 'Radical' },
  { id: 'fractional_cube_root', label: "(y'')^(1/3) = y' + x", tag: 'Fractional Exp' },
  { id: 'y1_plus_y_eq_x', label: "y' + y = x", tag: 'Linear' },
  { id: 'nonlinear_deg1', label: "y' = y² + x", tag: 'Deg 1 Nonlinear' },
  { id: 'custom_order_deg', label: 'Custom Builder', tag: 'Sliders' },
];

export const OrderDegreeClassifierLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<ClassifierPresetId>('highest_power_trap');
  const [radicalCleared, setRadicalCleared] = useState<boolean>(false);
  const [customOrder, setCustomOrder] = useState<number>(2);
  const [customDegree, setCustomDegree] = useState<number>(3);

  const info: DiffEqClassification & { polyStatus: 'polynomial' | 'cleared' | 'nonpolynomial' } =
    selectedId === 'fractional_cube_root'
      ? {
          id: 'fractional_cube_root',
          equationTex: radicalCleared
            ? String.raw`\frac{d^2y}{dx^2} = \left(\frac{dy}{dx} + x\right)^3`
            : String.raw`\left(\frac{d^2y}{dx^2}\right)^{1/3} = \frac{dy}{dx} + x`,
          independentVar: 'x',
          dependentVar: 'y',
          highestDerivativeTex: String.raw`y''`,
          order: 2,
          degree: 1,
          degreeLabel: '1',
          isLinear: false,
          isFirstOrderSeparable: false,
          isFirstOrderHomogeneous: false,
          restrictions: 'Cubing both sides is a one-to-one algebraic clearance over ℝ; no spurious real roots are created.',
          steps: [
            'Highest derivative present is d²y/dx² ⇒ Order = 2.',
            'Exponent 1/3 is fractional, so clear fractional power by cubing both sides: y″ = (y′ + x)³.',
            'Now a polynomial in derivatives: exponent of y″ is 1 ⇒ Degree = 1 (Nonlinear due to (y′)³).',
          ],
          explanation: 'Order = 2, Degree = 1! Even though cubing creates (y′)³, degree depends solely on the highest derivative y″.',
          polyStatus: radicalCleared ? 'cleared' : 'polynomial',
        }
      : {
          ...classifyDiffEqTemplate(selectedId, {
            customOrder,
            customDegree,
            radicalRemoved: radicalCleared,
          }),
          polyStatus:
            selectedId === 'sin_y1_undefined' || selectedId === 'exp_y1_undefined'
              ? 'nonpolynomial'
              : (selectedId === 'radical_sqrt') && radicalCleared
              ? 'cleared'
              : 'polynomial',
        };

  const hasClearToggle = selectedId === 'radical_sqrt' || selectedId === 'fractional_cube_root';
  const isDegDefined = info.degree !== null;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 01 Lab: Order, Degree &amp; Linearity Classifier
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Polynomial-in-Derivatives Gate &amp; Disqualification Inspector
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedId('highest_power_trap');
            setRadicalCleared(false);
            setCustomOrder(2);
            setCustomDegree(3);
          }}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Preset Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {PRESETS.map((p) => {
          const active = selectedId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedId(p.id);
                setRadicalCleared(false);
              }}
              className={`p-2 rounded-xl text-left border transition cursor-pointer ${
                active
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-white shadow-sm'
                  : 'bg-[#090D22] border-white/10 text-slate-300 hover:border-white/25'
              }`}
            >
              <div className="text-[11px] font-mono font-bold truncate">{p.label}</div>
              <div className={`text-[9px] font-mono mt-0.5 ${active ? 'text-cyan-300' : 'text-white/40'}`}>
                {p.tag}
              </div>
            </button>
          );
        })}
      </div>

      {/* Context Controls */}
      {hasClearToggle && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30">
          <span className="text-xs text-amber-200">
            {selectedId === 'radical_sqrt'
              ? 'Radical wraps (dy/dx)²: square both sides (retaining x ≥ 1) to reveal polynomial form.'
              : 'Fractional power 1/3 on y″: cube both sides to reveal polynomial form.'}
          </span>
          <button
            type="button"
            onClick={() => setRadicalCleared((v) => !v)}
            className="px-3 py-1.5 rounded-lg bg-amber-500 text-black text-xs font-bold font-mono cursor-pointer hover:bg-amber-400 transition"
          >
            {radicalCleared ? 'Show Original Form' : selectedId === 'radical_sqrt' ? 'Square Both Sides' : 'Cube Both Sides'}
          </button>
        </div>
      )}

      {selectedId === 'custom_order_deg' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-xl bg-[#090D22] border border-white/10">
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span className="flex items-center gap-1"><Sliders className="w-3 h-3 text-cyan-400" /> Highest Derivative Order</span>
              <span className="font-mono text-cyan-300 font-bold">{customOrder}</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              step={1}
              value={customOrder}
              onChange={(e) => setCustomOrder(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-300 mb-1">
              <span>Exponent on Highest Derivative</span>
              <span className="font-mono text-amber-300 font-bold">{customDegree}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={customDegree}
              onChange={(e) => setCustomDegree(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>
        </div>
      )}

      {/* Live Equation Banner */}
      <div className="p-3 rounded-xl bg-black/50 border border-white/10">
        <BlockMath math={info.equationTex} className="!my-0" />
      </div>

      {/* Responsive SVG Structural Decision Diagram */}
      <div className="rounded-xl bg-[#050814] border border-white/10 p-2 overflow-hidden">
        <svg viewBox="0 0 460 124" className="w-full h-auto block select-none font-mono" role="img" aria-label="Order and degree diagnostic flow">
          <defs>
            <marker id="od-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
            </marker>
          </defs>

          {/* Connector arrows */}
          <line x1="104" y1="54" x2="128" y2="54" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#od-arrow)" />
          <line x1="216" y1="54" x2="240" y2="54" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#od-arrow)" />
          <line x1="336" y1="54" x2="360" y2="54" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#od-arrow)" />

          {/* Box 1: Highest Derivative */}
          <rect x="8" y="22" width="96" height="64" rx="10" fill="#0B1228" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.2" />
          <text x="56" y="39" textAnchor="middle" fill="#94a3b8" fontSize="8.5">1. HIGHEST DERIV</text>
          <text x="56" y="61" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="bold">
            {info.order === 1 ? (info.independentVar === 'y' ? 'dx/dy' : "y'") : info.order === 2 ? "y''" : "y'''"}
          </text>
          <text x="56" y="77" textAnchor="middle" fill="#cbd5e1" fontSize="8">
            Order = {info.order}
          </text>

          {/* Box 2: Polynomial Gate */}
          <rect
            x="130"
            y="22"
            width="86"
            height="64"
            rx="10"
            fill="#0B1228"
            stroke={isDegDefined ? '#34d399' : '#fb7185'}
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <text x="173" y="39" textAnchor="middle" fill="#94a3b8" fontSize="8.5">2. POLY CHECK</text>
          <text
            x="173"
            y="60"
            textAnchor="middle"
            fill={isDegDefined ? '#34d399' : '#fb7185'}
            fontSize="11"
            fontWeight="bold"
          >
            {isDegDefined ? 'POLY OK' : 'NON-POLY'}
          </text>
          <text x="173" y="77" textAnchor="middle" fill="#cbd5e1" fontSize="8">
            {info.polyStatus === 'cleared' ? 'Radicals cleared' : isDegDefined ? 'Finite integer exp' : 'Transcendental'}
          </text>

          {/* Box 3: Degree Readout */}
          <rect
            x="242"
            y="22"
            width="94"
            height="64"
            rx="10"
            fill="#0B1228"
            stroke={isDegDefined ? '#fbbf24' : '#fb7185'}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <text x="289" y="39" textAnchor="middle" fill="#94a3b8" fontSize="8.5">3. DEGREE</text>
          <text
            x="289"
            y="61"
            textAnchor="middle"
            fill={isDegDefined ? '#fbbf24' : '#fb7185'}
            fontSize={isDegDefined ? '15' : '10.5'}
            fontWeight="bold"
          >
            {isDegDefined ? String(info.degree) : 'UNDEFINED'}
          </text>
          <text x="289" y="77" textAnchor="middle" fill="#cbd5e1" fontSize="8">
            {isDegDefined ? 'Power of highest' : 'Not defined'}
          </text>

          {/* Box 4: Linearity */}
          <rect
            x="362"
            y="22"
            width="90"
            height="64"
            rx="10"
            fill="#0B1228"
            stroke={info.isLinear ? '#34d399' : '#f59e0b'}
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <text x="407" y="39" textAnchor="middle" fill="#94a3b8" fontSize="8.5">4. LINEARITY</text>
          <text
            x="407"
            y="60"
            textAnchor="middle"
            fill={info.isLinear ? '#34d399' : '#f59e0b'}
            fontSize="11.5"
            fontWeight="bold"
          >
            {info.isLinear ? 'LINEAR' : 'NONLINEAR'}
          </text>
          <text x="407" y="77" textAnchor="middle" fill="#cbd5e1" fontSize="8">
            {info.isLinear ? 'Deg 1 in y & derivs' : 'Product / power > 1'}
          </text>

          <text x="230" y="108" textAnchor="middle" fill="#94a3b8" fontSize="8.5">
            Rule: Order is ALWAYS defined whenever a derivative appears; Degree requires polynomial form in ALL derivatives.
          </text>
        </svg>
      </div>

      {/* Diagnostic Steps + Restrictions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
          <div className="font-bold text-cyan-300 font-mono text-[11px] uppercase flex items-center gap-1.5">
            {isDegDefined ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <XCircle className="w-3.5 h-3.5 text-rose-400" />
            )}
            Classification Trace
          </div>
          <ul className="space-y-1 text-slate-300">
            {info.steps.map((s, idx) => (
              <li key={idx} className="leading-relaxed">• {s}</li>
            ))}
          </ul>
        </div>

        <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1.5">
          <div className="font-bold text-amber-300 font-mono text-[11px] uppercase flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            Domain &amp; Key Insight
          </div>
          <p className="text-slate-300 leading-relaxed">{info.explanation}</p>
          <p className="text-[11px] text-emerald-300 font-mono pt-1">
            Constraint: {info.restrictions}
          </p>
          <div className="text-[11px] text-white/60 pt-0.5">
            Highest derivative: <InlineMath math={info.highestDerivativeTex} /> · Independent var: <InlineMath math={info.independentVar} />
          </div>
        </div>
      </div>
    </div>
  );
};
