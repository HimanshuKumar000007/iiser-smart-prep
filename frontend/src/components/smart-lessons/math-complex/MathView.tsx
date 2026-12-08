import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathProps {
  math: string;
  className?: string;
}

/**
 * Inline KaTeX math renderer.
 * Formats mathematical expressions inline seamlessly with surrounding text.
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
      <div
        className={`my-3 sm:my-4 py-2 px-3 sm:px-4 rounded-xl bg-[#090D22]/80 border border-white/5 overflow-x-auto text-amber-300 font-sans text-center no-scrollbar ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return (
      <pre className={`my-3 p-3 rounded-xl bg-black/40 text-amber-300 font-mono text-xs overflow-x-auto ${className}`}>
        {math}
      </pre>
    );
  }
}

/**
 * Utility component to render mixed text and inline KaTeX math.
 * Text inside $...$ delimiters is rendered as InlineMath.
 */
export function FormattedMathText({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null;

  // Split by single dollar sign delimiter: $...$
  const parts = text.split(/(\$[^$]+\$)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$')) {
          const formula = part.slice(1, -1);
          return <InlineMath key={index} math={formula} />;
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}
