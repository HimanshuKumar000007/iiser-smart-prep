import { Chapter10Redesign } from './chapter10/Chapter10Redesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

/**
 * Thermal Properties of Matter (Physics Chapter 10)
 * Upgraded to the universal EdTech master learning experience matching Chapters 01-09.
 */
export function ThermalPropertiesLessonDetail({ isCompleted, onNavigate }: Props) {
  return <Chapter10Redesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}

export default ThermalPropertiesLessonDetail;
