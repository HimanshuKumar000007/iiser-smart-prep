import React from 'react';
import { type EdgeProps, getBezierPath } from '@xyflow/react';

export function OrganicCurvedEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd
}: EdgeProps) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    curvature: 0.35
  });

  return (
    <>
      {/* Outer subtle glow line */}
      <path
        id={`${id}-glow`}
        d={edgePath}
        fill="none"
        stroke={style.stroke || '#38BDF8'}
        strokeWidth={4}
        strokeOpacity={0.15}
        className="transition-all duration-300"
      />
      {/* Core line */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={style.stroke || '#38BDF8'}
        strokeWidth={1.75}
        strokeOpacity={0.65}
        markerEnd={markerEnd}
        className="transition-all duration-300"
      />
    </>
  );
}
