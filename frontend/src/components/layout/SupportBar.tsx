import React from 'react';
import '../dashboard/accountPages.css';

interface SupportBarProps {
  onNavigate?: (view: string) => void;
}

export function SupportBar({ onNavigate }: SupportBarProps) {
  return (
    <div className="ac-support-bar" role="contentinfo" aria-label="Student support">
      <span>Need help with IISER SmartPrep or want to suggest an improvement?</span>
      <div className="ac-support-bar-links">
        <button type="button" onClick={() => onNavigate?.('support')}>
          Help &amp; support
        </button>
        <button type="button" onClick={() => onNavigate?.('terms')}>
          Terms
        </button>
        <button type="button" onClick={() => onNavigate?.('privacy')}>
          Privacy
        </button>
        <button type="button" className="ac-support-cta" onClick={() => onNavigate?.('feedback')}>
          Send feedback
        </button>
      </div>
    </div>
  );
}
