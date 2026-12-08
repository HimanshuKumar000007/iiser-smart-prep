import React, { useState } from 'react';
import { Atom } from 'lucide-react';
import { FUNCTIONAL_GROUP_GEOMETRIES } from './chemAlcoholsEngine';
import { InlineMath } from './MathView';

export const Module01ClassNamingStructures: React.FC = () => {
  const [geomId, setGeomId] = useState<'methanol' | 'phenol' | 'ether'>('phenol');
  const geom =
    FUNCTIONAL_GROUP_GEOMETRIES.find((g) => g.id === geomId) || FUNCTIONAL_GROUP_GEOMETRIES[0];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white/10 bg-[#080C1F] p-5 sm:p-7 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1.1 Classification, Nomenclature &amp; Geometry of Alcohols, Phenols &amp; Ethers
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-amber-300">Alcohols (R–OH)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              –OH attached to <InlineMath math="sp^3" /> carbon (<InlineMath math={String.raw`1^\circ, 2^\circ, 3^\circ`} />, allylic, benzylic). Suffix <strong className="text-white">-ol</strong> (or prefix <em>hydroxy-</em>); dihydric glycols (<InlineMath math={String.raw`\text{ethane-1,2-diol}`} />) retain <em>-e</em> before <em>di-</em>.
            </p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-cyan-300">Phenols (Ar–OH)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              –OH directly attached to an aromatic <InlineMath math="sp^2" /> ring carbon: phenol, cresols (o/m/p-methylphenols), catechol (1,2), resorcinol (1,3), and quinol/hydroquinone (1,4-benzenediol).
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 space-y-1.5">
            <div className="font-mono font-bold uppercase text-emerald-300">Ethers (R–O–R′)</div>
            <p className="text-[#CBD5E1] leading-relaxed">
              Symmetrical (simple, <InlineMath math={String.raw`\text{R}=\text{R}'`} />) or unsymmetrical (mixed, <InlineMath math={String.raw`\text{R}\neq\text{R}'`} />). IUPAC names them as <strong className="text-white">alkoxyalkanes</strong> taking the longer carbon chain as the parent alkane (e.g. methoxyethane).
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Lab 01 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#0F162C] to-[#070B18] p-5 sm:p-7 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory 01
          </span>
          <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2 mt-0.5">
            <Atom className="w-5 h-5 text-amber-400" />
            Oxygen Functional Group Bond-Length &amp; Bond-Angle Explorer
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {FUNCTIONAL_GROUP_GEOMETRIES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGeomId(g.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                geomId === g.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#050916] text-slate-300 border-white/10'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#040711] border border-white/10 p-4">
            <span className="text-slate-400 font-mono">Formula</span>
            <div className="text-lg font-bold font-mono text-white mt-0.5">{geom.formula}</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-cyan-500/25 p-4">
            <span className="text-cyan-300 font-mono">C–O Bond Length</span>
            <div className="text-xl font-bold font-mono text-cyan-300 mt-0.5">{geom.coBondLength_pm} pm</div>
          </div>
          <div className="rounded-xl bg-[#040711] border border-amber-500/25 p-4">
            <span className="text-amber-300 font-mono">C–O–X Bond Angle</span>
            <div className="text-xl font-bold font-mono text-amber-300 mt-0.5">{geom.angleDeg}°</div>
          </div>
        </div>
        <p className="text-xs text-slate-300">{geom.explanation}</p>
      </section>
    </div>
  );
};
