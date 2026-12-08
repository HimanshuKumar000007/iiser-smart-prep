import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathProps {
  math: string;
  className?: string;
}

/**
 * Inline KaTeX math renderer.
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
 * Block (display mode) KaTeX math renderer with horizontal scroll protection.
 */
export function BlockMath({ math, className = '' }: MathProps) {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false,
      output: 'html'
    });
    return (
      <div className={`w-full overflow-x-auto py-2.5 my-2 text-center ${className}`}>
        <div
          className="inline-block text-amber-300 font-sans text-sm sm:text-base"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    );
  } catch {
    return (
      <div className={`w-full overflow-x-auto py-2.5 my-2 text-center font-mono text-amber-300 text-xs sm:text-sm ${className}`}>
        <code>{math}</code>
      </div>
    );
  }
}

/**
 * Helper to render prose text containing inline math formulas delimited by $...$
 */
export function FormattedMathText({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          const math = part.slice(1, -1);
          return <InlineMath key={index} math={math} />;
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}
