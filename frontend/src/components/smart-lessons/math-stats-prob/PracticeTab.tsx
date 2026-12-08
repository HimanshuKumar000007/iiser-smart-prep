import { ImpQuestionsBank } from '../shared/ImpQuestionsBank';
import { MATH_IMP_QUESTIONS } from '../shared/mathImpQuestions';

export function PracticeTab({ onBackToRead }: { onBackToRead?: () => void }) {
  const bank = MATH_IMP_QUESTIONS['math-stats-prob'];
  return (
    <ImpQuestionsBank
      subject="Mathematics"
      chapterLabel={bank.chapterLabel}
      title={bank.title}
      subtitle={bank.subtitle}
      storageKey={bank.storageKey}
      questions={bank.questions}
      onBackToRead={onBackToRead}
    />
  );
}
