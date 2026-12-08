'use client';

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

  const strokeColor = (style.stroke as string) || '#06B6D4';

  return (
    <g className="react-flow__edge-organic group">
      {/* Outer ambient glow */}
      <path
        d={edgePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={6}
        strokeOpacity={0.12}
        className="transition-all duration-300 group-hover:stroke-opacity-25"
      />
      {/* Core line */}
      <path
        id={id}
        d={edgePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={1.75}
        strokeOpacity={0.7}
        className="transition-all duration-300 group-hover:stroke-opacity-100 group-hover:stroke-[2.2px]"
        markerEnd={markerEnd}
      />
      {/* Animated signal pulse for high-yield paths */}
      <circle r={2} fill={strokeColor} opacity={0.8}>
        <animateMotion dur="4s" repeatCount="indefinite" path={edgePath} />
      </circle>
    </g>
  );
}

export default OrganicCurvedEdge;
