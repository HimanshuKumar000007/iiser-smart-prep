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
  return text
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, math) => {
      try {
        return `<div class="block-math my-2 overflow-x-auto">${katex.renderToString(math.trim(), { displayMode: true, throwOnError: false })}</div>`;
      } catch {
        return math;
      }
    })
    .replace(/\$([^\$\n]+?)\$/g, (_, math) => {
      try {
        return `<span class="inline-math">${katex.renderToString(math.trim(), { displayMode: false, throwOnError: false })}</span>`;
      } catch {
        return math;
      }
    });
}

export const MixedMath: React.FC<{ content: string; className?: string }> = ({
  content,
  className = '',
}) => {
  const html = useMemo(() => renderKatex(content), [content]);
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};
