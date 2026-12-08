import { ImpQuestionsBank } from '../shared/ImpQuestionsBank';
import { PHYSICS_IMP_QUESTIONS } from '../shared/physicsImpQuestions';

export function PracticeTab() {
  const bank = PHYSICS_IMP_QUESTIONS.chapter27;
  return (
    <ImpQuestionsBank
      subject="Physics"
      chapterLabel={bank.chapterLabel}
      title={bank.title}
      subtitle={bank.subtitle}
      storageKey={bank.storageKey}
      questions={bank.questions}
    />
  );
}

export default PracticeTab;
