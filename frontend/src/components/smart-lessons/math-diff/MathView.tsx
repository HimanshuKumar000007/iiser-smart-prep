import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export const InlineMath: React.FC<{ math: string; className?: string }> = ({ math, className = '' }) => {
  let html = '';
  try {
    html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      strict: false,
      output: 'html',
    });
  } catch {
    html = math;
  }
  return <span className={`inline-block align-middle ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
};

export const BlockMath: React.FC<{ math: string; className?: string }> = ({ math, className = '' }) => {
  let html = '';
  try {
    html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false,
      strict: false,
      output: 'html',
    });
  } catch {
    html = math;
  }
  return (
    <div
      className={`my-4 px-4 py-3.5 rounded-2xl bg-[#070B19] border border-cyan-500/20 overflow-x-auto text-center text-white shadow-inner ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/** Renders prose containing inline `$ ... $` or display `$$ ... $$` LaTeX segments safely. */
export const FormattedMathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const tokens: { type: 'text' | 'inline' | 'display'; val: string }[] = [];
  let i = 0;
  while (i < text.length) {
    if (text[i] === '$' && text[i + 1] === '$') {
      const end = text.indexOf('$$', i + 2);
      if (end !== -1) {
        tokens.push({ type: 'display', val: text.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    if (text[i] === '$' && (i === 0 || text[i - 1] !== '\\')) {
      let end = i + 1;
      while (end < text.length && !(text[end] === '$' && text[end - 1] !== '\\')) {
        end++;
      }
      if (end < text.length) {
        tokens.push({ type: 'inline', val: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    const nextDollar = text.indexOf('$', i + 1);
    const sliceEnd = nextDollar === -1 ? text.length : nextDollar;
    tokens.push({ type: 'text', val: text.slice(i, sliceEnd).replace(/\\\$/g, '$') });
    i = sliceEnd;
  }

  return (
    <span className={className}>
      {tokens.map((tok, idx) =>
        tok.type === 'text' ? (
          <React.Fragment key={idx}>{tok.val}</React.Fragment>
        ) : tok.type === 'display' ? (
          <BlockMath key={idx} math={tok.val} />
        ) : (
          <InlineMath key={idx} math={tok.val} />
        )
      )}
    </span>
  );
};
