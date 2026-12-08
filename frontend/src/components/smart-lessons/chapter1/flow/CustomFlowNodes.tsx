'use client';

import React from 'react';
import { Handle, Position } from '@xyflow/react';
import type { LucideIcon } from 'lucide-react';
import { Ruler, Hash, Boxes, Braces, FlaskConical, Atom, AlertTriangle } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Ruler,
  Hash,
  Boxes,
  Braces,
  FlaskConical,
  Atom
};

export interface ConceptNodeData {
  id: string;
  title: string;
  shortCue?: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield?: boolean;
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  isSelected: boolean;
  mode: 'explore' | 'quick' | 'recall';
  label?: string;
  [key: string]: unknown;
}

export function FlowConceptNode({ data }: { data: ConceptNodeData }) {
  const isSelected = data.isSelected;
  const isQuickHighlight = data.mode === 'quick' && data.isHighYield;

  return (
    <div
      className={`relative px-3 py-2 rounded-xl text-xs transition-colors duration-150 cursor-pointer min-w-[130px] max-w-[160px] text-center select-none ${
        isSelected
          ? 'bg-[#1C2230] text-white font-medium ring-1 ring-white/20 border border-white/20 shadow-lg'
          : isQuickHighlight
          ? 'bg-amber-500/10 text-amber-200 border border-amber-500/30'
          : 'bg-[#141824] text-slate-300 border border-white/[0.08] hover:border-white/20 hover:bg-[#1A2030]'
      }`}
      style={isSelected ? { borderColor: data.accentHex } : undefined}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !border !border-[#0B0D14] !rounded-full transition-colors"
        style={{ backgroundColor: isSelected ? data.accentHex : '#64748B' }}
      />

      <div className="flex flex-col items-center justify-center gap-1">
        <span className="font-medium text-xs leading-tight">
          {data.title}
        </span>
        {data.shortCue && (
          <span className="text-[10px] font-mono text-slate-400 truncate max-w-[145px]">
            {data.shortCue}
          </span>
        )}
        {(data.hasTrap || data.mode === 'recall') && (
          <div className="flex items-center gap-1 text-[10px] pt-0.5">
            {data.hasTrap && isSelected && (
              <span className="text-amber-400 inline-flex items-center gap-0.5" title="Exam trap note available">
                <AlertTriangle className="w-2.5 h-2.5" />
              </span>
            )}
            {data.mode === 'recall' && (
              <span className="font-mono text-emerald-400 font-bold px-1 rounded bg-emerald-500/15 border border-emerald-500/20 text-[9px]">
                ?
              </span>
            )}
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-slate-500 !border-none"
      />
    </div>
  );
}

export interface ModuleRootNodeData {
  title: string;
  moduleNumber: string;
  iconName: string;
  accentHex: string;
  conceptCue: string;
  [key: string]: unknown;
}

export function FlowModuleRootNode({ data }: { data: ModuleRootNodeData }) {
  const IconComponent = ICONS[data.iconName] || Ruler;

  return (
    <div
      className="px-3.5 py-2 rounded-xl bg-[#121622] border border-white/[0.1] shadow-md flex items-center gap-2.5 text-xs text-white cursor-default select-none"
      style={{ borderLeftColor: data.accentHex, borderLeftWidth: '3px' }}
    >
      <div
        className="w-6 h-6 rounded-md flex items-center justify-center font-bold text-[11px]"
        style={{ backgroundColor: `${data.accentHex}15`, color: data.accentHex }}
      >
        <IconComponent className="w-3.5 h-3.5" />
      </div>
      <div>
        <div className="font-semibold text-slate-100 flex items-center gap-1.5">
          <span>{data.title}</span>
          <span className="text-[10px] font-mono text-slate-400">
            (§{data.moduleNumber})
          </span>
        </div>
        <p className="text-[10px] text-slate-400">{data.conceptCue}</p>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !border !border-[#0B0D14] !rounded-full"
        style={{ backgroundColor: data.accentHex }}
      />
    </div>
  );
}
