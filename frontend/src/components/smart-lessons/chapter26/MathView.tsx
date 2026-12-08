import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathProps {
  math: string;
  className?: string;
}

export const InlineMath: React.FC<MathProps> = ({ math, className = '' }) => {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
    });
    return (
      <span
        className={`inline-math ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch (error) {
    return <code className={`text-amber-400 ${className}`}>{math}</code>;
  }
};

export const BlockMath: React.FC<MathProps> = ({ math, className = '' }) => {
  try {
    const html = katex.renderToString(math, {
      displayMode: true,
      throwOnError: false,
    });
    return (
      <div
        className={`my-3 overflow-x-auto text-center ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch (error) {
    return (
      <pre className={`my-3 overflow-x-auto text-amber-400 text-center ${className}`}>
        {math}
      </pre>
    );
  }
};

export const MixedMath: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  if (!text) return null;
  const parts = text.split('$');
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (index % 2 === 1) {
          return <InlineMath key={index} math={part} />;
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </span>
  );
};

export const renderKatex = (math: string, displayMode: boolean = false): string => {
  try {
    return katex.renderToString(math, {
      displayMode,
      throwOnError: false,
    });
  } catch (e) {
    return math;
  }
};
