import React from 'react';
import { Clock, Grid, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ProductQuotientStudioLab } from './ProductQuotientStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Grid className="w-3.5 h-3.5" />
            Module 04 • Product &amp; Quotient Rules
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Differentiating Products and Quotients
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Unlike addition, multiplying or dividing changing quantities couples each factor&apos;s slope with the other factor&apos;s instantaneous height — captured algebraically by inserting intermediate terms and geometrically by an expanding rectangle.
        </p>
      </div>

      {/* Section 01: Product Rule + Rectangle */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Product Rule &amp; Triple Product Derivation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For differentiable functions <InlineMath math="u(x)" /> and <InlineMath math="v(x)" /> (recall differentiability guarantees continuity <InlineMath math={String.raw`\lim_{h\to 0} u(x+h) = u(x)`} />), add and subtract <InlineMath math="u(x+h)v(x)" /> in the numerator:
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
(uv)'(x) &= \lim_{h\to 0}\frac{u(x+h)v(x+h) - u(x)v(x)}{h} \\
&= \lim_{h\to 0}\left[ u(x+h)\frac{v(x+h)-v(x)}{h} + v(x)\frac{u(x+h)-u(x)}{h} \right] = \boxed{u'(x)v(x) + u(x)v'(x)}.
\end{aligned}`}
          />
          <p>
            Geometrically, a rectangle of sides <InlineMath math="u, v" /> grows by <InlineMath math={String.raw`\Delta(uv) = u\Delta v + v\Delta u + \Delta u\,\Delta v`} />. Dividing by <InlineMath math="h" /> makes the corner sliver <InlineMath math={String.raw`\frac{\Delta u\,\Delta v}{h} = \frac{\Delta u}{h}\cdot \Delta v \to u'\cdot 0 = 0`} /> because differentiability implies <InlineMath math={String.raw`\Delta v \to 0`} />. Applying the product rule twice to <InlineMath math="u(vw)" /> gives the triple product rule:
          </p>
          <BlockMath math={String.raw`\boxed{(uvw)' = u'vw + uv'w + uvw'}`} />
        </div>
      </section>

      {/* Section 02: Quotient & Reciprocal Rules */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Quotient Rule &amp; Reciprocal Rule
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            At any point where <InlineMath math={String.raw`v(x) \neq 0`} /> (so <InlineMath math={String.raw`v(x+h) \neq 0`} /> nearby by continuity), combine the difference quotient fractions and insert <InlineMath math="-u(x)v(x) + u(x)v(x)" />:
          </p>
          <BlockMath
            math={String.raw`\left(\frac{u}{v}\right)' = \lim_{h\to 0} \frac{v(x)\frac{u(x+h)-u(x)}{h} - u(x)\frac{v(x+h)-v(x)}{h}}{v(x)v(x+h)} \implies \boxed{\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}}, \qquad v \neq 0.`}
          />
          <p>
            Setting <InlineMath math={String.raw`u(x) \equiv 1`} /> (<InlineMath math="u'=0" />) yields the <strong className="text-white">reciprocal rule</strong> <InlineMath math={String.raw`\boxed{\left(\frac{1}{u}\right)' = -\frac{u'}{u^2}}`} /> for <InlineMath math={String.raw`u \neq 0`} />. Notice the strict numerator order <InlineMath math="u'v - uv'" />: swapping the terms flips the sign!
          </p>
        </div>
      </section>

      <ProductQuotientStudioLab />

      <SolvedExampleCard
        title="Quotient Rule with Domain Preservation"
        principle={String.raw`Apply $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ at all points where $v(x) \neq 0$.`}
        problem={String.raw`Differentiate $f(x) = \frac{x+1}{x-1}$ and state its valid differentiability domain.`}
        steps={[
          { label: 'Identify u, v and derivatives', content: String.raw`Take $u(x) = x + 1 \implies u'(x) = 1$, and $v(x) = x - 1 \implies v'(x) = 1$.` },
          { label: 'Substitute into Quotient Rule', content: String.raw`$f'(x) = \frac{(1)(x-1) - (x+1)(1)}{(x-1)^2} = \frac{x - 1 - x - 1}{(x-1)^2} = \frac{-2}{(x-1)^2}$.` },
        ]}
        answer={String.raw`$f'(x) = \frac{-2}{(x-1)^2}$ for $x \in \mathbb{R} \setminus \{1\}$.`}
        insight={String.raw`Notice $f'(x) < 0$ everywhere away from $x = 1$, confirming both branches decrease strictly away from the vertical asymptote.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li><InlineMath math={String.raw`(uv)' \neq u'v'`} /> and <InlineMath math={String.raw`(u/v)' \neq u'/v'`} /> in general.</li>
          <li>Always retain original denominator exclusions (<InlineMath math={String.raw`v(x) \neq 0`} />) even if algebra simplifies a common factor later.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Product differentiation balances two cross-terms (u'v + uv'), while quotient differentiation subtracts them in strict order over v² ((u'v - uv')/v², v ≠ 0)."
      />
    </div>
  );
};
