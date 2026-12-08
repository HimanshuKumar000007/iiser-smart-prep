import React from 'react';
import {
  ResonanceContributor,
  LewisAtomDiagram,
  getAtomVisualColor,
} from './bondingEngine';

interface LewisDiagramSVGProps {
  contributor: ResonanceContributor;
  netCharge: number;
  showFormalCharges?: boolean;
  showLonePairs?: boolean;
}

export const LewisDiagramSVG: React.FC<LewisDiagramSVGProps> = ({
  contributor,
  netCharge,
  showFormalCharges = true,
  showLonePairs = true,
}) => {
  const atomMap: Record<string, LewisAtomDiagram> = {};
  for (const a of contributor.atoms) atomMap[a.id] = a;

  const cx =
    contributor.atoms.reduce((acc, a) => acc + a.x, 0) /
    Math.max(1, contributor.atoms.length);
  const cy =
    contributor.atoms.reduce((acc, a) => acc + a.y, 0) /
    Math.max(1, contributor.atoms.length);

  const chargeLabel =
    netCharge === 0
      ? null
      : `${Math.abs(netCharge) > 1 ? Math.abs(netCharge) : ''}${netCharge > 0 ? '+' : '−'}`;

  return (
    <svg viewBox="0 0 300 205" className="w-full max-w-[360px] mx-auto select-none">
      {/* Ion bracket when charged */}
      {chargeLabel && (
        <g stroke="#94a3b8" strokeWidth="1.5" fill="none" opacity="0.65">
          <path d="M 32 24 L 22 24 L 22 182 L 32 182" />
          <path d="M 262 24 L 272 24 L 272 182 L 262 182" />
          <text
            x="278"
            y="32"
            fill="#fbbf24"
            stroke="none"
            fontSize="12"
            fontWeight="700"
            fontFamily="ui-monospace, monospace"
          >
            {chargeLabel}
          </text>
        </g>
      )}

      {/* Bonds */}
      {contributor.bonds.map((bond, idx) => {
        const a1 = atomMap[bond.from];
        const a2 = atomMap[bond.to];
        if (!a1 || !a2) return null;
        const dx = a2.x - a1.x;
        const dy = a2.y - a1.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const offsets =
          bond.order === 1 ? [0] : bond.order === 2 ? [-3.4, 3.4] : [-5, 0, 5];

        return (
          <g key={`${bond.from}-${bond.to}-${idx}`}>
            {offsets.map((off, i) => (
              <line
                key={i}
                x1={a1.x + nx * off}
                y1={a1.y + ny * off}
                x2={a2.x + nx * off}
                y2={a2.y + ny * off}
                stroke={bond.order > 1 ? '#38bdf8' : '#cbd5e1'}
                strokeWidth={bond.order === 1 ? 2.4 : 2.0}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}

      {/* Atoms, lone-pair dots, and formal charge badges */}
      {contributor.atoms.map((atom) => {
        const color = getAtomVisualColor(atom.symbol);
        // Outward direction from molecule center
        let ux = atom.x - cx;
        let uy = atom.y - cy;
        const dist = Math.hypot(ux, uy);
        if (dist < 4) {
          ux = 0;
          uy = -1;
        } else {
          ux /= dist;
          uy /= dist;
        }

        const baseAngle = Math.atan2(uy, ux);
        const lpDots: { x: number; y: number; unpaired?: boolean }[] = [];
        if (showLonePairs) {
          const totalSlots = atom.lonePairs + (atom.unpairedDots ? 1 : 0);
          for (let p = 0; p < totalSlots; p++) {
            const ang =
              totalSlots === 1
                ? baseAngle
                : baseAngle + ((p - (totalSlots - 1) / 2) * 1.15);
            const rDot = 21;
            const px = atom.x + Math.cos(ang) * rDot;
            const py = atom.y + Math.sin(ang) * rDot;
            const tx = -Math.sin(ang);
            const ty = Math.cos(ang);
            if (p < atom.lonePairs) {
              lpDots.push({ x: px - tx * 3.1, y: py - ty * 3.1 });
              lpDots.push({ x: px + tx * 3.1, y: py + ty * 3.1 });
            } else {
              lpDots.push({ x: px, y: py, unpaired: true });
            }
          }
        }

        const fcStr =
          atom.formalCharge === 0
            ? '0'
            : atom.formalCharge > 0
              ? `+${atom.formalCharge}`
              : `${atom.formalCharge}`;

        return (
          <g key={atom.id}>
            <circle
              cx={atom.x}
              cy={atom.y}
              r={14.5}
              fill="#0b1124"
              stroke={color}
              strokeWidth="2"
            />
            <text
              x={atom.x}
              y={atom.y + 4.5}
              textAnchor="middle"
              fill={color}
              fontSize="13"
              fontWeight="700"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {atom.symbol}
            </text>

            {lpDots.map((dot, di) => (
              <circle
                key={di}
                cx={dot.x}
                cy={dot.y}
                r={dot.unpaired ? 3.2 : 2.3}
                fill={dot.unpaired ? '#f43f5e' : '#fbbf24'}
              />
            ))}

            {showFormalCharges && (
              <g transform={`translate(${atom.x + 12}, ${atom.y - 13})`}>
                <circle
                  r={7.5}
                  fill={
                    atom.formalCharge > 0
                      ? '#1e3a8a'
                      : atom.formalCharge < 0
                        ? '#7f1d1d'
                        : '#0f172a'
                  }
                  stroke={
                    atom.formalCharge > 0
                      ? '#60a5fa'
                      : atom.formalCharge < 0
                        ? '#f87171'
                        : '#475569'
                  }
                  strokeWidth="1"
                />
                <text
                  y={3}
                  textAnchor="middle"
                  fill={
                    atom.formalCharge > 0
                      ? '#bfdbfe'
                      : atom.formalCharge < 0
                        ? '#fecaca'
                        : '#94a3b8'
                  }
                  fontSize="8"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                >
                  {fcStr}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};
