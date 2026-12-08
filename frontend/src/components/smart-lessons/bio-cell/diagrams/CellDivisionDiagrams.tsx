import React from 'react';
import type { DivisionStateSnapshot } from '../bioCellEngine';

export const CellDivisionStageSvg: React.FC<{
  mode: 'mitosis' | 'meiosis';
  snapshot: DivisionStateSnapshot;
  isPlant?: boolean;
}> = ({ mode, snapshot, isPlant = false }) => {
  const chrs = snapshot.chromosomes;
  const label = snapshot.stageLabel.toLowerCase();
  const isAnaphaseLike = label.includes('anaphase');
  const isMetaphaseLike = label.includes('metaphase');
  const isTelophaseLike = label.includes('telophase') || label.includes('completed');

  return (
    <svg viewBox="0 0 460 220" className="w-full h-auto block" role="img" aria-label={`${mode} ${snapshot.stageLabel}`}>
      <rect width="460" height="220" rx="14" fill="#050814" />
      {/* Outer cell wall (plant) or plasma membrane (animal) */}
      {isPlant ? (
        <rect x="40" y="16" width="380" height="188" rx="18" fill="#0f172a" fillOpacity="0.45" stroke="#22c55e" strokeWidth="4" />
      ) : (
        <ellipse cx="230" cy="110" rx="185" ry="92" fill="#0f172a" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="2.5" />
      )}

      {/* Nuclear envelope state */}
      {(snapshot.nuclearEnvelope === 'Intact' || snapshot.nuclearEnvelope === 'Breaking down') && (
        <circle
          cx="230"
          cy="110"
          r="66"
          fill="#1e1b4b"
          fillOpacity="0.3"
          stroke="#818cf8"
          strokeWidth="2"
          strokeDasharray={snapshot.nuclearEnvelope === 'Breaking down' ? '6 5' : undefined}
        />
      )}

      {/* Telophase reforming two nuclei + cytokinesis cleavage/cell plate */}
      {isTelophaseLike && (
        <>
          <circle cx="135" cy="110" r="46" fill="#1e1b4b" fillOpacity="0.3" stroke="#818cf8" strokeDasharray="5 3" strokeWidth="2" />
          <circle cx="325" cy="110" r="46" fill="#1e1b4b" fillOpacity="0.3" stroke="#818cf8" strokeDasharray="5 3" strokeWidth="2" />
          {isPlant ? (
            <line x1="230" y1="22" x2="230" y2="198" stroke="#4ade80" strokeDasharray="5 4" strokeWidth="4" />
          ) : (
            <>
              <path d="M210 18 Q230 56 250 18" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
              <path d="M210 202 Q230 164 250 202" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
            </>
          )}
        </>
      )}

      {/* Render exact chromosomes from engine state! */}
      {chrs.map((c, i) => {
        const color = c.parental === 'maternal' ? '#ec4899' : '#38bdf8';
        const tipColor = c.crossingOver ? (c.parental === 'maternal' ? '#38bdf8' : '#ec4899') : color;

        let cx = 195 + (i % 4) * 24;
        let cy = 85 + Math.floor(i / 4) * 44;

        if (isMetaphaseLike) {
          if (mode === 'meiosis' && !label.includes('ii')) {
            // Bivalents aligned left/right of equator
            const pairIdx = c.pairId - 1;
            cx = c.parental === 'maternal' ? 212 : 248;
            cy = 58 + pairIdx * 36;
          } else {
            cx = 230;
            cy = 48 + (i * 124) / Math.max(1, chrs.length);
          }
        } else if (isAnaphaseLike) {
          const half = chrs.length / 2;
          const isLeft = i < half;
          cx = isLeft ? 132 : 328;
          cy = 55 + ((i % Math.max(1, half)) * 105) / Math.max(1, half);
        } else if (isTelophaseLike) {
          cx = 135 + ((i % 2) * 18 - 9);
          cy = 88 + Math.floor(i / 2) * 28;
        }

        return (
          <g key={`${c.id}-${i}`}>
            {c.replicated ? (
              <>
                <line x1={cx - 7} y1={cy - 11} x2={cx + 7} y2={cy + 11} stroke={color} strokeWidth="3.5" strokeLinecap="round" />
                <line x1={cx + 7} y1={cy - 11} x2={cx - 7} y2={cy + 11} stroke={tipColor} strokeWidth="3.5" strokeLinecap="round" />
                <circle cx={cx} cy={cy} r="3" fill="#fde047" />
              </>
            ) : (
              <>
                <line x1={cx - 8} y1={cy} x2={cx + 8} y2={cy} stroke={tipColor} strokeWidth="3.8" strokeLinecap="round" />
                <circle cx={cx} cy={cy} r="2.8" fill="#fde047" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};
