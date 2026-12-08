import React from 'react';
import { getBezierPath, type EdgeProps } from '@xyflow/react';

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

  const strokeColor = style.stroke || '#06B6D4';

  return (
    <>
      {/* Outer blurred glow path */}
      <path
        id={`${id}-glow`}
        d={edgePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={4}
        strokeOpacity={0.25}
        className="pointer-events-none transition-all duration-300"
      />
      {/* Core crisp edge path */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.8}
        strokeOpacity={0.85}
        markerEnd={markerEnd}
        className="transition-all duration-300"
      />
    </>
  );
}
