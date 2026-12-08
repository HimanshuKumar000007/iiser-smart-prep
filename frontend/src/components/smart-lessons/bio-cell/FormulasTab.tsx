import React from 'react';
import { Sigma, ArrowLeft } from 'lucide-react';

interface PlaceholderProps {
  onBackToRead: () => void;
}

export const FormulasTab: React.FC<PlaceholderProps> = ({ onBackToRead }) => (
  <div className="rounded-2xl border border-white/10 bg-[#0B1122] p-8 sm:p-12 text-center space-y-4">
    <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center mx-auto text-cyan-300">
      <Sigma className="w-6 h-6" />
    </div>
    <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-mono text-xs uppercase tracking-wider">
      Coming Soon
    </div>
    <h3 className="text-xl font-bold text-white font-heading">Biochemical Equations &amp; Formulas</h3>
    <p className="text-sm text-slate-400 max-w-md mx-auto">
      The standalone Formula Vault for Chapter 03 is coming soon. Meanwhile, Michaelis–Menten equations, Chargaff rules, and chromosome stoichiometry live inside Detailed Read.
    </p>
    <button
      type="button"
      onClick={onBackToRead}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs cursor-pointer hover:brightness-110 transition-all"
    >
      <ArrowLeft className="w-3.5 h-3.5" />
      Back to Detailed Read
    </button>
  </div>
);
