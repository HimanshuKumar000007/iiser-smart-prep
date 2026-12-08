import React from 'react';

interface CrystalFieldDiagramProps {
  geometry: 'octahedral' | 'tetrahedral' | 'square-planar';
  dElectrons: number;
  spinState?: 'high' | 'low';
  deltaLabel?: string;
}

function renderArrows(count: number) {
  if (count <= 0) return '—';
  if (count === 1) return '↑';
  return '↑↓';
}

function fillSet(numBoxes: number, electrons: number): number[] {
  const boxes = new Array(numBoxes).fill(0);
  let rem = electrons;
  for (let i = 0; i < numBoxes && rem > 0; i++) {
    boxes[i] = 1;
    rem--;
  }
  for (let i = 0; i < numBoxes && rem > 0; i++) {
    boxes[i] = 2;
    rem--;
  }
  return boxes;
}

export const CrystalFieldDiagram: React.FC<CrystalFieldDiagramProps> = ({
  geometry,
  dElectrons,
  spinState = 'high',
  deltaLabel,
}) => {
  // Compute orbital counts for octahedral and tetrahedral cleanly
  let lowerBoxes: number[] = [];
  let upperBoxes: number[] = [];

  if (geometry === 'octahedral') {
    if (spinState === 'low' && dElectrons >= 4 && dElectrons <= 7) {
      lowerBoxes = fillSet(3, Math.min(6, dElectrons));
      upperBoxes = fillSet(2, Math.max(0, dElectrons - 6));
    } else {
      // High spin: 1 in each of t2g (3), then eg (2), then pair
      lowerBoxes = [0, 0, 0];
      upperBoxes = [0, 0];
      let rem = dElectrons;
      for (let i = 0; i < 3 && rem > 0; i++) { lowerBoxes[i] += 1; rem--; }
      for (let i = 0; i < 2 && rem > 0; i++) { upperBoxes[i] += 1; rem--; }
      for (let i = 0; i < 3 && rem > 0; i++) { lowerBoxes[i] += 1; rem--; }
      for (let i = 0; i < 2 && rem > 0; i++) { upperBoxes[i] += 1; rem--; }
    }
  } else if (geometry === 'tetrahedral') {
    lowerBoxes = [0, 0];
    upperBoxes = [0, 0, 0];
    let rem = dElectrons;
    for (let i = 0; i < 2 && rem > 0; i++) { lowerBoxes[i] += 1; rem--; }
    for (let i = 0; i < 3 && rem > 0; i++) { upperBoxes[i] += 1; rem--; }
    for (let i = 0; i < 2 && rem > 0; i++) { lowerBoxes[i] += 1; rem--; }
    for (let i = 0; i < 3 && rem > 0; i++) { upperBoxes[i] += 1; rem--; }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#060916] p-4 space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-white/60">
        <span>
          {geometry === 'octahedral'
            ? 'Octahedral Splitting (Δₒ)'
            : geometry === 'tetrahedral'
              ? 'Tetrahedral Splitting (Δₜ ≈ 4/9 Δₒ, always HS)'
              : 'Representative Square-Planar Splitting'}
        </span>
        {deltaLabel && <span className="text-amber-300 font-bold">{deltaLabel}</span>}
      </div>

      {geometry === 'square-planar' ? (
        <div className="space-y-2 py-2 max-w-sm mx-auto">
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-400/35">
            <span className="font-mono text-rose-200 font-bold">d_x²−y² (Highest, along ligands)</span>
            <span className="font-mono text-amber-300">{dElectrons >= 9 ? '↑' : '—'}</span>
          </div>
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-400/25">
            <span className="font-mono text-amber-200">d_xy</span>
            <span className="font-mono text-amber-300">{dElectrons >= 8 ? '↑↓' : dElectrons === 7 ? '↑' : '—'}</span>
          </div>
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25">
            <span className="font-mono text-cyan-200">d_z²</span>
            <span className="font-mono text-amber-300">{dElectrons >= 6 ? '↑↓' : '↑'}</span>
          </div>
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/35">
            <span className="font-mono text-cyan-200">d_xz, d_yz (Lowest pair)</span>
            <span className="font-mono text-amber-300">{dElectrons >= 4 ? '↑↓ ↑↓' : '↑ ↑'}</span>
          </div>
          <p className="text-[11px] text-white/55 pt-1">
            Schematic square-planar ordering (e.g. d⁸ [Ni(CN)₄]²⁻ fills the bottom 4 orbitals completely → diamagnetic); relative order of the lower orbitals can vary with ligands.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-12 gap-2 items-center py-2">
          {/* Free Ion Baseline */}
          <div className="col-span-4 flex flex-col items-center space-y-1.5 border-r border-white/10 pr-2">
            <span className="text-[10px] font-mono text-slate-400">Free Ion / Sph. Field</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="w-4 h-6 rounded border border-white/25 bg-white/5" />
              ))}
            </div>
            <span className="text-[10px] font-mono text-slate-400">Barycentre (0)</span>
          </div>

          {/* Split Diagram */}
          <div className="col-span-8 space-y-3 pl-2">
            {/* Upper Set */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono font-bold text-rose-300">
                  {geometry === 'octahedral' ? 'eg (+0.6 Δₒ)' : 't₂ (+0.4 Δₜ)'}
                </div>
                <div className="text-[10px] font-mono text-white/50">
                  {geometry === 'octahedral' ? 'd_x²−y², d_z²' : 'd_xy, d_xz, d_yz'}
                </div>
              </div>
              <div className="flex gap-1.5">
                {upperBoxes.map((cnt, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-lg border border-rose-400/40 bg-rose-500/10 flex items-center justify-center font-mono text-sm font-bold text-amber-300"
                  >
                    {renderArrows(cnt)}
                  </div>
                ))}
              </div>
            </div>

            {/* Barycentre Dashed Line */}
            <div className="border-t border-dashed border-white/25 relative">
              <span className="absolute -top-2.5 right-0 text-[9.5px] font-mono text-white/45 bg-[#060916] px-1">
                Barycentre = 0
              </span>
            </div>

            {/* Lower Set */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-mono font-bold text-cyan-300">
                  {geometry === 'octahedral' ? 't₂g (−0.4 Δₒ)' : 'e (−0.6 Δₜ)'}
                </div>
                <div className="text-[10px] font-mono text-white/50">
                  {geometry === 'octahedral' ? 'd_xy, d_xz, d_yz' : 'd_z², d_x²−y²'}
                </div>
              </div>
              <div className="flex gap-1.5">
                {lowerBoxes.map((cnt, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-lg border border-cyan-400/40 bg-cyan-500/10 flex items-center justify-center font-mono text-sm font-bold text-amber-300"
                  >
                    {renderArrows(cnt)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
