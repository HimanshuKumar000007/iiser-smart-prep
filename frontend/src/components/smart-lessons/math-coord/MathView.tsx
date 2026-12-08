import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathProps {
  math: string;
  className?: string;
}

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
