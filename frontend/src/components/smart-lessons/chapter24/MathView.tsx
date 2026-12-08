import React, { useMemo } from 'react';
import katex from 'katex';

interface MathProps {
  math: string;
  className?: string;
}

export const InlineMath: React.FC<MathProps> = ({ math, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <span
      className={`inline-math ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export const BlockMath: React.FC<MathProps> = ({ math, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: true,
        throwOnError: false,
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <div
      className={`block-math overflow-x-auto py-2 my-2 text-center ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export function renderKatex(text: string): string {
  if (!text) return '';
  // Replace $$...$$ with block math
  let processed = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
    try {
      return `<div class="block-math overflow-x-auto py-2 my-2 text-center">${katex.renderToString(math.trim(), { displayMode: true, throwOnError: false })}</div>`;
    } catch {
      return math;
    }
  });

  // Replace $...$ with inline math
  processed = processed.replace(/\$([^\$]+?)\$/g, (_, math) => {
    try {
      return `<span class="inline-math">${katex.renderToString(math.trim(), { displayMode: false, throwOnError: false })}</span>`;
    } catch {
      return math;
    }
  });

  return processed;
}

export const MixedMath: React.FC<{ children: string; className?: string }> = ({
  children,
  className = '',
}) => {
  const html = useMemo(() => renderKatex(children), [children]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};
