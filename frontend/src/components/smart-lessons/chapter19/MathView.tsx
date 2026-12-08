import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathProps {
  math: string;
  className?: string;
}

/**
 * Inline KaTeX math renderer for Chapter 18 (Moving Charges and Magnetism).
 */
export function InlineMath({ math, className = '' }: MathProps) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      output: 'html'
    });
    return (
      <span
        className={`inline-block text-amber-300 font-sans mx-0.5 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code className={`font-mono text-amber-300 ${className}`}>{math}</code>;
  }
}

/**
 * Block (display mode) KaTeX math renderer with horizontal scroll protection for mobile.
 */
export function BlockMath({ math, className = '' }: MathProps) {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false,
      output: 'html'
    });
    return (
      <div className={`w-full overflow-x-auto py-2 my-1 text-center ${className}`}>
        <div
          className="inline-block text-amber-300 font-sans text-sm sm:text-base"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  } catch {
    return (
      <div className={`w-full overflow-x-auto py-2 my-1 text-center font-mono text-amber-300 text-xs sm:text-sm ${className}`}>
        <code>{math}</code>
      </div>
    );
  }
}

/**
 * Renders text containing inline math enclosed in $...$ or pure text.
 */
export function MixedMath({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, i) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          const math = part.slice(1, -1);
          return <InlineMath key={i} math={math} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

/**
 * Helper to render math string directly to HTML
 */
export function renderKatex(latex: string, isBlock = true): string {
  try {
    return katex.renderToString(latex, {
      displayMode: isBlock,
      throwOnError: false,
      output: 'html'
    });
  } catch {
    return `<code class="font-mono text-amber-300">${latex}</code>`;
  }
}
