import { ImpQuestionsBank } from '../shared/ImpQuestionsBank';
import { CHEM_IMP_QUESTIONS } from '../shared/chemImpQuestions';

export function PracticeTab({ onBackToRead }: { onBackToRead?: () => void }) {
  const bank = CHEM_IMP_QUESTIONS['chem-electrochemistry'];
  return (
    <ImpQuestionsBank
      subject="Chemistry"
      chapterLabel={bank.chapterLabel}
      title={bank.title}
      subtitle={bank.subtitle}
      storageKey={bank.storageKey}
      questions={bank.questions}
      onBackToRead={onBackToRead}
    />
  );
}
