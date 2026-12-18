import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import './accountPages.css';

interface PrivacyProps {
  onNavigate?: (view: string) => void;
}

export function Privacy({ onNavigate }: PrivacyProps) {
  return (
    <div className="is-home ac-page">
      <section className="ac-hero" aria-labelledby="privacy-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Data &amp; Privacy
            <span>Last Updated: January 2026</span>
          </div>
          <h1 id="privacy-heading">
            Privacy <em>policy.</em>
          </h1>
          <p>
            How IISER SmartPrep collects, processes, and protects your account credentials, test history, and payment information.
          </p>
        </div>

        <div className="ac-hero-meta">
          {onNavigate && (
            <>
              <button type="button" className="ac-btn" onClick={() => onNavigate('terms')}>
                <FileText size={15} aria-hidden="true" />
                Terms &amp; conditions
              </button>
              <button type="button" className="ac-btn ac-btn--ghost" onClick={() => onNavigate('dashboard')}>
                <ArrowLeft size={15} aria-hidden="true" />
                Back to home
              </button>
            </>
          )}
        </div>
      </section>

      <article className="is-card ac-legal-body" aria-labelledby="privacy-heading">
        <p className="ac-legal-lead">
          Your privacy is important to us. This policy explains how <strong>IISER Smart Prep</strong> collects, uses, and protects your personal and academic data.
        </p>

        <section className="ac-legal-section">
          <h2>1. Information We Collect</h2>
          <p>We only collect the data necessary to provide you with a personalized learning experience:</p>
          <ul>
            <li><strong>Identity:</strong> Email address for secure account credentials.</li>
            <li><strong>Security:</strong> Encrypted login credentials.</li>
            <li><strong>Transactions:</strong> Payment status (e.g. Paid/Unpaid). We do NOT store card or banking credentials.</li>
            <li><strong>Academics:</strong> Mock test scores, time spent per question, and SLS mastery metrics.</li>
          </ul>
        </section>

        <section className="ac-legal-section">
          <h2>2. Payment Security</h2>
          <p>
            All financial transactions are processed securely through <strong>Razorpay</strong>. We do not collect, store, or have access to your credit card numbers, UPI PINs, or banking passwords.
          </p>
        </section>

        <section className="ac-legal-section">
          <h2>3. How We Use Data</h2>
          <ul>
            <li>To evaluate your mock tests and supply analytical metrics.</li>
            <li>To generate personalized smart study pathways.</li>
            <li>To unlock premium features under active subscription tiers.</li>
          </ul>
        </section>

        <section className="ac-legal-section">
          <h2>4. Data Sharing</h2>
          <p>
            We value your trust. We <strong>do not</strong> sell, trade, or rent your personal identification information to third parties.
          </p>
        </section>

        <section className="ac-legal-section">
          <h2>5. User Rights</h2>
          <p>
            You have the right to request the deletion of your account and all associated test data at any time. To request this, email our support team at{' '}
            <a href="mailto:weborbitsolutions0@gmail.com" style={{ color: 'var(--blue)', fontWeight: 600 }}>
              weborbitsolutions0@gmail.com
            </a>.
          </p>
        </section>
      </article>

      <footer className="is-home-foot">
        <span>IISER SmartPrep · Privacy Policy</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            support: 'Help',
            feedback_full: 'Feedback',
            contact: 'Contact',
            terms: 'Terms',
          }).map(([route, label]) => (
            <button key={route} type="button" onClick={() => onNavigate?.(route)}>
              {label}
            </button>
          ))}
        </nav>
      </footer>
    </div>
  );
}
