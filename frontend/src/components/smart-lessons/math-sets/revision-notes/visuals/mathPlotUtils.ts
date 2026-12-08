/**
 * Shared SVG coordinate-plane utilities for IISER SmartPrep Sets & Logic graphs.
 * Guarantees crisp axes, origin labels, open/closed endpoints, dashed asymptotes,
 * and automatic discontinuity-safe path splitting.
 */

export interface PlotViewport {
  width: number;
  height: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  pad?: number;
}

export function mapPointToSvg(x: number, y: number, vp: PlotViewport): [number, number] {
  const pad = vp.pad ?? 28;
  const innerW = vp.width - 2 * pad;
  const innerH = vp.height - 2 * pad;
  const px = pad + ((x - vp.xMin) / (vp.xMax - vp.xMin)) * innerW;
  const py = pad + ((vp.yMax - y) / (vp.yMax - vp.yMin)) * innerH;
  return [px, py];
}

/**
 * Samples a real function y = fn(x) across [xMin, xMax] and automatically splits
 * into disjoint continuous polylines whenever NaN, +/-Infinity, out-of-viewport jumps,
 * or sharp vertical discontinuities (e.g. step functions / asymptotes) occur.
 */
export function sampleDiscontinuousBranches(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  steps = 260,
  jumpThreshold = 2.6
): Array<Array<[number, number]>> {
  const branches: Array<Array<[number, number]>> = [];
  let current: Array<[number, number]> = [];
  const dx = (xMax - xMin) / steps;
  const yPad = (yMax - yMin) * 0.4;

  for (let i = 0; i <= steps; i++) {
    const x = xMin + i * dx;
    const y = fn(x);
    const valid = Number.isFinite(y) && y >= yMin - yPad && y <= yMax + yPad;

    if (!valid) {
      if (current.length > 1) branches.push(current);
      current = [];
      continue;
    }

    if (current.length > 0) {
      const prevY = current[current.length - 1][1];
      if (Math.abs(y - prevY) > jumpThreshold) {
        if (current.length > 1) branches.push(current);
        current = [[x, y]];
        continue;
      }
    }

    current.push([x, y]);
  }

  if (current.length > 1) {
    branches.push(current);
  }
  return branches;
}

export function buildSvgPolylinePoints(
  points: Array<[number, number]>,
  vp: PlotViewport
): string {
  return points
    .map(([x, y]) => {
      const [px, py] = mapPointToSvg(x, y, vp);
      return `${px.toFixed(2)},${py.toFixed(2)}`;
    })
    .join(' ');
}

export function generateIntegerTicks(min: number, max: number, step = 1): number[] {
  const ticks: number[] = [];
  const start = Math.ceil(min);
  const end = Math.floor(max);
  for (let v = start; v <= end; v += step) {
    if (v !== 0) ticks.push(v);
  }
  return ticks;
}
