'use client';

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
      {/* Background glow path */}
      <path
        id={`${id}-glow`}
        d={edgePath}
        fill="none"
        stroke={style.stroke || '#06B6D4'}
        strokeWidth={(Number(style.strokeWidth) || 2) + 3}
        strokeOpacity={0.12}
        className="pointer-events-none transition-all duration-300"
      />
      {/* Main core edge path */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={style.stroke || '#06B6D4'}
        strokeWidth={style.strokeWidth || 1.5}
        strokeDasharray={style.strokeDasharray}
        strokeOpacity={style.opacity !== undefined ? Number(style.opacity) : 0.65}
        markerEnd={markerEnd}
        className="react-flow__edge-path transition-all duration-200"
      />
    </>
  );
}

export default OrganicCurvedEdge;
