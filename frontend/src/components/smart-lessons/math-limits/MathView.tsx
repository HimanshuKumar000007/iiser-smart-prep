import React from 'react';
import katex from 'katex';

function renderLatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return tex;
  }
}

export const InlineMath: React.FC<{ math: string; className?: string }> = ({
  math,
  className = '',
}) => (
  <span
    className={`inline-block align-middle ${className}`}
    dangerouslySetInnerHTML={{ __html: renderLatex(math, false) }}
  />
);

export const BlockMath: React.FC<{ math: string; className?: string }> = ({
  math,
  className = '',
}) => (
  <div
    className={`my-4 overflow-x-auto py-2 px-3 rounded-xl bg-white/[0.025] border border-white/10 text-center ${className}`}
    dangerouslySetInnerHTML={{ __html: renderLatex(math, true) }}
  />
);

/** Renders mixed plain text and $...$ or $$...$$ segments cleanly via KaTeX */
export const FormattedMathText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = text.split(/(\$\$[\s\S]*?\$\$|\$[^$]*?\$)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          return <BlockMath key={idx} math={part.slice(2, -2).trim()} />;
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          return <InlineMath key={idx} math={part.slice(1, -1).trim()} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
