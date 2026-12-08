import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathProps {
  math: string;
  className?: string;
}

/**
 * Inline KaTeX math renderer.
 * Renders mathematics inline seamlessly with surrounding text.
 */
export function InlineMath({ math, className = '' }: MathProps) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      output: 'html',
    });
    return (
      <span
        className={`inline-block text-cyan-300 font-sans mx-0.5 align-middle ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code className={`font-mono text-cyan-300 ${className}`}>{math}</code>;
  }
}

/**
 * Block (display mode) KaTeX math renderer with horizontal scroll protection for narrow mobile screens.
 */
export function BlockMath({ math, className = '' }: MathProps) {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false,
      output: 'html',
    });
    return (
      <div
        className={`my-3 sm:my-4 py-2.5 px-3 sm:px-4 rounded-xl bg-[#070A16] border border-white/10 overflow-x-auto text-cyan-200 font-sans text-center no-scrollbar touch-pan-x ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return (
      <pre className={`my-3 p-3 rounded-xl bg-black/40 text-cyan-300 font-mono text-xs overflow-x-auto ${className}`}>
        {math}
      </pre>
    );
  }
}

/**
 * Utility component for mixed text and $...$ math inside data structures (e.g. SolvedExampleCard).
 * Never use raw $...$ directly in JSX prose; use <InlineMath /> there.
 */
export function FormattedMathText({ text, className = '' }: { text: string; className?: string }) {
  if (!text) return null;
  const parts = text.split(/(\$[^$]+\$)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
          return <InlineMath key={index} math={part.slice(1, -1)} />;
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}
