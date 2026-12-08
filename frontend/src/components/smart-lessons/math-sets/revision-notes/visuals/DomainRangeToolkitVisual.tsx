import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

const DOMAIN_RULES = [
  {
    id: 'poly',
    label: 'Polynomial',
    expr: 'P(x) = a_n x^n + \\dots + a_0',
    cond: '\\text{No denominator, root, or log}',
    domain: '\\mathbb{R} = (-\\infty, \\infty)',
    example: 'x^3 - 4x + 7 \\implies \\text{Dom} = \\mathbb{R}',
  },
  {
    id: 'rational',
    label: 'Rational',
    expr: '\\frac{N(x)}{D(x)}',
    cond: 'D(x) \\neq 0',
    domain: '\\mathbb{R} \\setminus \\{x : D(x) = 0\\}',
    example: '\\frac{1}{x^2 - 4} \\implies x \\neq \\pm 2',
  },
  {
    id: 'even-root',
    label: 'Even Root',
    expr: '\\sqrt[2k]{g(x)}',
    cond: 'g(x) \\ge 0',
    domain: '\\{x : g(x) \\ge 0\\}',
    example: '\\sqrt{9 - x^2} \\implies [-3, 3]',
  },
  {
    id: 'odd-root',
    label: 'Odd Root',
    expr: '\\sqrt[2k+1]{g(x)}',
    cond: 'g(x) \\in \\text{Dom}(g)',
    domain: '\\mathbb{R} \\text{ (if } g \\text{ is polynomial)}',
    example: '\\sqrt[3]{x - 5} \\implies (-\\infty, \\infty)',
  },
  {
    id: 'log',
    label: 'Logarithmic',
    expr: '\\log_{b(x)}(g(x))',
    cond: 'g(x) > 0,\\; b(x) > 0,\\; b(x) \\neq 1',
    domain: '\\text{Intersection of all 3 conditions}',
    example: '\\log(x^2 - 1) \\implies (-\\infty, -1) \\cup (1, \\infty)',
  },
  {
    id: 'combo',
    label: 'Composite Stack',
    expr: '\\frac{\\sqrt{x + 2}}{\\log(5 - x)}',
    cond: 'x+2 \\ge 0 \\;\\land\\; 5-x > 0 \\;\\land\\; 5-x \\neq 1',
    domain: '[-2, 4) \\cup (4, 5)',
    example: 'Solve each layer, then take intersection!',
  },
];

export const DomainRangeToolkitVisual: React.FC = () => {
  const [activeRule, setActiveRule] = useState<string>('even-root');
  const [vLineMode, setVLineMode] = useState<'valid' | 'invalid'>('valid');
  const selected = DOMAIN_RULES.find((r) => r.id === activeRule) || DOMAIN_RULES[0];

  return (
    <div className="space-y-4">
      {/* Domain Detection Toolkit */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
          Domain Detection Toolkit — Click Expression Structure
        </span>
        <div className="flex flex-wrap gap-1.5">
          {DOMAIN_RULES.map((rule) => (
            <button
              key={rule.id}
              onClick={() => setActiveRule(rule.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
                activeRule === rule.id
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {rule.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-white/45 block mb-1">Form</span>
            <InlineMath math={selected.expr} />
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-amber-300 block mb-1">Must Satisfy</span>
            <InlineMath math={selected.cond} />
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-cyan-300 block mb-1">Resulting Domain</span>
            <InlineMath math={selected.domain} />
          </div>
          <div className="p-3 rounded-lg bg-[#090D22] border border-white/10">
            <span className="text-[10px] font-mono uppercase text-emerald-300 block mb-1">Quick Case</span>
            <InlineMath math={selected.example} />
          </div>
        </div>
      </div>

      {/* Vertical Line Test & Codomain vs Range */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold">
              Vertical Line Test
            </span>
            <div className="flex gap-1">
              <button
                onClick={() => setVLineMode('valid')}
                className={`px-2 py-0.5 rounded text-[10.5px] font-mono cursor-pointer ${
                  vLineMode === 'valid' ? 'bg-emerald-500 text-black font-bold' : 'bg-white/5 text-white/60'
                }`}
              >
                y = x² (Function)
              </button>
              <button
                onClick={() => setVLineMode('invalid')}
                className={`px-2 py-0.5 rounded text-[10.5px] font-mono cursor-pointer ${
                  vLineMode === 'invalid' ? 'bg-rose-500 text-black font-bold' : 'bg-white/5 text-white/60'
                }`}
              >
                x = y² (Not a Function)
              </button>
            </div>
          </div>

          <svg viewBox="0 0 260 140" role="img" aria-label="Vertical line test graph" className="w-full h-36 rounded-lg bg-[#03050d] border border-white/10">
            <line x1="20" y1="70" x2="240" y2="70" stroke="rgba(148,163,184,0.35)" />
            <line x1="130" y1="12" x2="130" y2="128" stroke="rgba(148,163,184,0.35)" />
            <line x1="175" y1="12" x2="175" y2="128" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
            {vLineMode === 'valid' ? (
              <>
                <path d="M 65 20 Q 130 120 195 20" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
                <circle cx="175" cy="48" r="4.5" fill="#10b981" />
                <text x="16" y="130" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  1 intersection → Valid Function
                </text>
              </>
            ) : (
              <>
                <path d="M 210 22 Q 80 70 210 118" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
                <circle cx="175" cy="40" r="4.5" fill="#fb7185" />
                <circle cx="175" cy="100" r="4.5" fill="#fb7185" />
                <text x="16" y="130" fill="#fda4af" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  2 intersections → Fails Vertical Line Test
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-2.5">
          <span className="text-[11px] font-mono uppercase text-emerald-300 font-bold block">
            Codomain vs Range (<InlineMath math="\text{Range}(f) \subseteq \text{Codomain}(f)" />)
          </span>
          <svg viewBox="0 0 260 140" role="img" aria-label="Domain mapping into Range subset of Codomain" className="w-full h-36 rounded-lg bg-[#03050d] border border-white/10">
            <ellipse cx="62" cy="72" rx="34" ry="50" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" strokeWidth="1.5" />
            <ellipse cx="192" cy="72" rx="46" ry="56" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" strokeWidth="1.5" />
            <ellipse cx="192" cy="60" rx="28" ry="28" fill="rgba(16,185,129,0.22)" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3 2" />
            <text x="62" y="16" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="JetBrains Mono, monospace">Domain A</text>
            <text x="192" y="12" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="JetBrains Mono, monospace">Codomain B</text>
            <text x="192" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Range f(A)</text>
            <line x1="68" y1="52" x2="180" y2="54" stroke="#f59e0b" strokeWidth="1.4" />
            <line x1="68" y1="74" x2="180" y2="66" stroke="#f59e0b" strokeWidth="1.4" />
            <line x1="68" y1="96" x2="180" y2="74" stroke="#f59e0b" strokeWidth="1.4" />
            <circle cx="66" cy="52" r="3" fill="#fde68a" />
            <circle cx="66" cy="74" r="3" fill="#fde68a" />
            <circle cx="66" cy="96" r="3" fill="#fde68a" />
            <circle cx="184" cy="54" r="3" fill="#6ee7b7" />
            <circle cx="184" cy="66" r="3" fill="#6ee7b7" />
            <circle cx="184" cy="74" r="3" fill="#6ee7b7" />
            <circle cx="192" cy="108" r="3" fill="#64748b" />
            <text x="200" y="111" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">unused</text>
          </svg>
        </div>
      </div>
    </div>
  );
};
