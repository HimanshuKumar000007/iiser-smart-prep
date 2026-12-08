import { MathMatricesRedesign } from './math-matrices/MathMatricesRedesign';

interface Props {
  progress?: number;
  isCompleted?: boolean;
  onNavigate?: (view: string) => void;
}

export default function MatricesDeterminantsDetail({ isCompleted, onNavigate }: Props) {
  return <MathMatricesRedesign isCompleted={isCompleted} onNavigate={onNavigate} />;
}
