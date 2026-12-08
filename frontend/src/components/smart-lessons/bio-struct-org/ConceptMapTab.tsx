import React from 'react';
import { Network, ArrowLeft } from 'lucide-react';

interface PlaceholderProps {
  onBackToRead: () => void;
}

export const ConceptMapTab: React.FC<PlaceholderProps> = ({ onBackToRead }) => (
  <div className="rounded-2xl border border-white/10 bg-[#0B1122] p-8 sm:p-12 text-center space-y-4">
    <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-300">
      <Network className="w-6 h-6" />
    </div>
    <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs uppercase tracking-wider">
      Coming Soon
    </div>
    <h3 className="text-xl font-bold text-white font-heading">Concept Map</h3>
    <p className="text-sm text-slate-400 max-w-md mx-auto">
      The interactive chapter concept map connecting plant morphology, floral architecture, plant anatomy, and frog systems is coming soon.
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
