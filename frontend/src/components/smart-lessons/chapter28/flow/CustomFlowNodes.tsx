import React from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { InlineMath } from '../ConceptMapVisuals';
import {
  Layers,
  Sparkles,
  AlertTriangle,
  Zap,
  HelpCircle,
  Eye,
  Atom,
  Sliders,
  Activity
} from 'lucide-react';

interface ConceptNodeData {
  id: string;
  title: string;
  shortCue: string;
  hasFormula: boolean;
  hasTrap: boolean;
  isHighYield: boolean;
  accentHex: string;
  accentBg: string;
  textColor: string;
  borderColor: string;
  isSelected?: boolean;
  mode?: 'explore' | 'quick' | 'recall';
}

interface ModuleRootNodeData {
  id: string;
  moduleNumber: string;
  title: string;
  streamTitle: string;
  iconName: string;
  accentHex: string;
  accentBg: string;
  borderColor: string;
  conceptCount: number;
  isSelected?: boolean;
}

export function FlowConceptNode({ data }: NodeProps<any>) {
  const nodeData = data as ConceptNodeData;
  const isSelected = !!nodeData.isSelected;
  const mode = nodeData.mode || 'explore';

  return (
    <div
      className={`relative w-64 rounded-xl backdrop-blur-md transition-all duration-200 select-none ${
        isSelected
          ? 'ring-2 shadow-xl scale-[1.02]'
          : 'hover:scale-[1.01] hover:shadow-lg'
      }`}
      style={{
        backgroundColor: '#0A0F24',
        borderWidth: 1,
        borderColor: isSelected ? nodeData.accentHex : 'rgba(255, 255, 255, 0.1)',
        boxShadow: isSelected
          ? `0 0 20px ${nodeData.accentHex}33`
          : '0 4px 12px rgba(0, 0, 0, 0.4)'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2 !h-2 !bg-cyan-400 !border-2 !border-[#050816]"
      />

      <div className="p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: nodeData.accentHex }}
            />
            <h4 className="text-xs font-bold text-white tracking-wide truncate">
              {nodeData.title}
            </h4>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {nodeData.isHighYield && (
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                HY
              </span>
            )}
            {nodeData.hasTrap && (
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
                TRAP
              </span>
            )}
          </div>
        </div>

        {mode !== 'quick' && (
          <p className="text-[11px] text-white/60 leading-relaxed line-clamp-2">
            {mode === 'recall' ? '🧠 Question: Can you recall the key principle & formula?' : nodeData.shortCue}
          </p>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2 !h-2 !bg-cyan-400 !border-2 !border-[#050816]"
      />
    </div>
  );
}

export function FlowModuleRootNode({ data }: NodeProps<any>) {
  const modData = data as ModuleRootNodeData;
  const isSelected = !!modData.isSelected;

  return (
    <div
      className={`relative w-64 rounded-2xl p-4 backdrop-blur-xl transition-all duration-300 select-none ${
        isSelected ? 'ring-2 scale-[1.03]' : 'hover:scale-[1.01]'
      }`}
      style={{
        backgroundColor: '#080C1F',
        borderWidth: 1.5,
        borderColor: isSelected ? modData.accentHex : modData.borderColor,
        boxShadow: isSelected
          ? `0 0 25px ${modData.accentHex}44`
          : '0 8px 24px rgba(0, 0, 0, 0.5)'
      }}
    >
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-white !border-2 !border-[#050816]"
      />

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span
            className="text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 rounded border"
            style={{
              color: modData.accentHex,
              backgroundColor: modData.accentBg,
              borderColor: modData.borderColor
            }}
          >
            MODULE {modData.moduleNumber}
          </span>
          <span className="text-[10px] font-mono text-white/40">
            {modData.conceptCount} Concepts
          </span>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white font-heading leading-tight">
            {modData.title}
          </h3>
          <p className="text-[10px] text-white/50 tracking-tight mt-0.5">
            {modData.streamTitle}
          </p>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-white !border-2 !border-[#050816]"
      />
    </div>
  );
}
