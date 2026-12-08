'use client';

import React from 'react';
import { BaseEdge, getBezierPath, type EdgeProps } from '@xyflow/react';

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
      {/* Background glow stroke */}
      <path
        d={edgePath}
        fill="none"
        stroke={style?.stroke || '#06B6D4'}
        strokeWidth={5}
        strokeOpacity={0.15}
        strokeLinecap="round"
      />
      {/* Main crisp bezier stroke */}
      <BaseEdge
        id={id}
        path={edgePath}
        markerEnd={markerEnd}
        style={{
          ...style,
          strokeWidth: style?.strokeWidth || 1.8,
          strokeOpacity: style?.strokeOpacity || 0.7,
          strokeDasharray: style?.strokeDasharray || undefined
        }}
      />
    </>
  );
}
