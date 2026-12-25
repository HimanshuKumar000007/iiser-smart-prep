import React from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import { COMPLETION_LABELS } from './completionLabels';

interface ModuleCompletionButtonProps {
  isCompleted: boolean;
  onToggle: () => void;
  size?: 'sm' | 'md';
  variant?: 'pill' | 'solid' | 'banner';
  className?: string;
}

/**
 * Unified accessible module completion control used across Smart Lesson modules.
 * Standardizes button copy to `Mark Module Complete` / `Module Completed`.
 */
export const ModuleCompletionButton: React.FC<ModuleCompletionButtonProps> = ({
  isCompleted,
  onToggle,
  size = 'md',
  variant = 'solid',
  className = '',
}) => {
  const label = isCompleted
    ? COMPLETION_LABELS.moduleCompleted
    : COMPLETION_LABELS.markModuleComplete;

  const baseStyles =
    variant === 'pill'
      ? isCompleted
        ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-500/50 shadow-sm shadow-emerald-500/20'
        : 'bg-white/5 border border-white/15 text-white/80 hover:bg-white/10 hover:border-cyan-500/40'
      : variant === 'banner'
      ? isCompleted
        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 shadow-md'
        : 'bg-emerald-500 text-black hover:bg-emerald-400 font-bold shadow-md'
      : isCompleted
      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 shadow-md shadow-emerald-500/10'
      : 'bg-white/5 hover:bg-white/10 text-white/85 border border-white/15 hover:border-cyan-500/40 shadow-sm';

  const sizeStyles =
    size === 'sm'
      ? 'px-3 py-1.5 rounded-lg text-[11.5px] sm:text-[12px]'
      : 'px-4 sm:px-5 py-2.5 rounded-xl text-[12.5px] sm:text-[13px]';

  const Icon = isCompleted ? CheckCircle2 : Check;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isCompleted}
      className={`inline-flex items-center justify-center gap-2 font-bold font-heading transition-all cursor-pointer active:scale-95 whitespace-nowrap ${sizeStyles} ${baseStyles} ${className}`.trim()}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
};
