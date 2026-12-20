import { LayoutGrid, RotateCcw } from 'lucide-react';
import { ResultReport } from './ResultReport';

interface QuickMockResultsProps {
  resultsPayload: {
    success: boolean;
    assessmentType: string;
    practiceOnly?: boolean;
    quickMockId: string;
    chapterId: string;
    chapterTitle: string;
    questionCount: number;
    correct: number;
    wrong: number;
    skipped: number;
    accuracy: number | null;
    timeTaken?: number;
    results: Array<{
      id: string;
      subject?: string;
      difficulty?: string;
      seconds?: number;
      question: string;
      image?: string | null;
      options: string[];
      studentAnswer: number;
      correctAnswer: number;
      explanation: string;
      isCorrect: boolean;
      isSkipped: boolean;
    }>;
  };
  onRetry: () => void;
  onChooseAnother: () => void;
  onExit: () => void;
}

export function QuickMockResults({ resultsPayload, onRetry, onChooseAnother, onExit }: QuickMockResultsProps) {
  const { chapterTitle, results, timeTaken, wrong, skipped } = resultsPayload;
  return <ResultReport type="Quick mock · Practice only" title={chapterTitle} className="mc-report"
    notice={<div className="rr-box" role="status"><p><strong>Practice only</strong> — instant score and solutions for this session. Quick mocks aren’t saved to test history, accuracy, or mastery.</p></div>}
    counts={{ ...resultsPayload, totalTimeSeconds: timeTaken ?? 0 }}
    back="Back to quick mocks" onBack={onChooseAnother}
    next={wrong || skipped ? undefined : { title: 'Ready for a new set', label: 'Choose another', run: onChooseAnother }}
    actions={<>
      <button className="rr-btn" onClick={onRetry}><RotateCcw/>Retry mock</button>
      <button className="rr-btn" onClick={onExit}><LayoutGrid/>Mock centre</button>
    </>}
    questions={results.map((q, i) => ({
      number: i + 1, question: q.question, image: q.image ?? undefined, subject: q.subject || chapterTitle, difficulty: q.difficulty,
      selected: q.studentAnswer, answer: q.correctAnswer, explanation: q.explanation,
      status: q.isSkipped ? 'Skipped' : q.isCorrect ? 'Correct' : 'Wrong', options: q.options, seconds: q.seconds,
    }))}/>;
}
