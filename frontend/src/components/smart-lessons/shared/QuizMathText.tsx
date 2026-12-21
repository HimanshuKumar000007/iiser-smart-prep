import React, { memo } from 'react';
import { splitQuizMathSegments, renderLatexSafe } from './quizMathFormatter';

interface QuizMathTextProps {
  text: string;
  className?: string;
}

/**
 * Context-aware math & science rich text renderer for Chapter Quiz questions,
 * options, explanations, and missed-question reviews.
 */
export const QuizMathText: React.FC<QuizMathTextProps> = memo(function QuizMathText({
  text,
  className,
}) {
  if (!text) return null;
  const segments = splitQuizMathSegments(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'block-math') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto text-center"
              aria-label={seg.readable || undefined}
              dangerouslySetInnerHTML={{ __html: renderLatexSafe(seg.content, true) }}
            />
          );
        }
        if (seg.type === 'inline-math') {
          return (
            <span
              key={idx}
              className="inline-block align-baseline"
              aria-label={seg.readable || undefined}
              dangerouslySetInnerHTML={{ __html: renderLatexSafe(seg.content, false) }}
            />
          );
        }
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      })}
    </span>
  );
});
