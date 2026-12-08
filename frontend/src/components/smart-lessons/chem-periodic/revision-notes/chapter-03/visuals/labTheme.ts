import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh3LabStyles() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    shell: isLight
      ? 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-sm text-slate-900'
      : 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-500/25 bg-[#080d22] p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-lg text-slate-100',
    inset: isLight
      ? 'rounded-xl border border-slate-200 bg-slate-50/90'
      : 'rounded-xl border border-white/10 bg-[#050814]',
    btnNeutral: isLight
      ? 'min-h-[38px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800'
      : 'min-h-[38px] bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200',
    input: isLight
      ? 'w-full min-h-[38px] rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:outline-none'
      : 'w-full min-h-[38px] rounded-lg border border-white/15 bg-[#050814] px-2.5 py-1.5 text-sm text-white focus:outline-none',
    svgBg: isLight ? '#f8fafc' : '#050814',
    gridLine: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
    textMain: isLight ? '#0f172a' : '#f1f5f9',
    textMuted: isLight ? '#475569' : '#94a3b8',
  };
}
