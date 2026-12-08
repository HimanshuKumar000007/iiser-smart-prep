import React from 'react';
import { HelpCircle, ArrowLeft } from 'lucide-react';

interface PlaceholderProps {
  onBackToRead: () => void;
}

export const PracticeTab: React.FC<PlaceholderProps> = ({ onBackToRead }) => (
  <div className="rounded-2xl border border-white/10 bg-[#0B1122] p-8 sm:p-12 text-center space-y-4">
    <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-300">
      <HelpCircle className="w-6 h-6" />
    </div>
    <div className="inline-block px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono text-xs uppercase tracking-wider">
      Coming Soon
    </div>
    <h3 className="text-xl font-bold text-white font-heading">IMP Questions</h3>
    <p className="text-sm text-slate-400 max-w-md mx-auto">
      IISER IAT practice and PYQ drills for Biology Chapter 04 (Plant Physiology) are scheduled for a future update. Master the interactive laboratories in Detailed Read now.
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
