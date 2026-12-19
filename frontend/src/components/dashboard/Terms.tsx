import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import './accountPages.css';

interface TermsProps {
  onNavigate?: (view: string) => void;
}

export function Terms({ onNavigate }: TermsProps) {
  return (
    <div className="is-home ac-page">
      <section className="ac-hero" aria-labelledby="terms-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Legal &amp; Billing
            <span>Last Updated: May 2026</span>
          </div>
          <h1 id="terms-heading">
            Terms &amp; <em>conditions.</em>
          </h1>
          <p>
            Service rules, account guidelines, digital access terms, and Razorpay purchase policy for IISER SmartPrep.
          </p>
        </div>

        <div className="ac-hero-meta">
          {onNavigate && (
            <>
              <button type="button" className="ac-btn" onClick={() => onNavigate('privacy')}>
                <Shield size={15} aria-hidden="true" />
                Privacy policy
              </button>
              <button type="button" className="ac-btn ac-btn--ghost" onClick={() => onNavigate('dashboard')}>
                <ArrowLeft size={15} aria-hidden="true" />
                Back to home
              </button>
            </>
          )}
        </div>
      </section>

      <article className="is-card ac-legal-body" aria-labelledby="terms-heading">
        <p className="ac-legal-lead">
          Welcome to <strong>IISER Smart Prep</strong> (iisersmartprep.space). By accessing or using our platform, you agree to comply with and be bound by the following terms and conditions.
        </p>

        <section className="ac-legal-section">
          <h2>1. Services Provided</h2>
          <p>
            We provide specialized online educational resources, including study material, interactive mock tests, performance analytics, and revision tools tailored for the IISER Aptitude Test (IAT).
          </p>
        </section>

        <section className="ac-legal-section">
          <h2>2. User Accounts</h2>
          <ul>
            <li>You must provide accurate and complete information during the registration process.</li>
            <li>You are solely responsible for maintaining the confidentiality of your account credentials.</li>
            <li>Account sharing is strictly prohibited. Detection of simultaneous logins may result in account suspension.</li>
          </ul>
        </section>

        <section className="ac-legal-section">
          <h2>3. Payments &amp; Subscriptions</h2>
          <ul>
            <li>All payments are processed securely via our payment partner, Razorpay.</li>
            <li>Purchased plans and mock test series are non-transferable and tied to a single user account.</li>
          </ul>
        </section>

        <section className="ac-legal-section ac-legal-callout">
          <h2>4. No-Refund Policy</h2>
          <p style={{ fontWeight: 600 }}>
            IISER Smart Prep operates a strict No-Refund Policy. By completing a purchase on our platform, you explicitly acknowledge and agree to the following terms:
          </p>
          <ul>
            <li><strong>All Sales Are Final:</strong> Once a payment is successfully processed, it is non-refundable under any circumstances.</li>
            <li><strong>Instant Digital Access:</strong> Our products grant immediate, unrestricted access to premium content upon purchase completion. Due to the instantaneous delivery of digital services, refunds are not applicable.</li>
            <li><strong>No Chargebacks:</strong> Initiating an unauthorized chargeback or payment dispute with your bank or payment provider after purchasing a subscription constitutes a breach of these Terms, resulting in permanent termination.</li>
            <li><strong>Pre-Purchase Evaluation:</strong> We strongly encourage prospective users to evaluate the platform thoroughly via the free mock test previews.</li>
          </ul>
        </section>

        <section className="ac-legal-section">
          <h2>5. Usage Restrictions</h2>
          <ul>
            <li>All content provided is for personal, non-commercial educational use only.</li>
            <li>Reproduction, screen recording, reselling, or redistribution of questions, notes, or analytics is strictly prohibited.</li>
            <li>Any attempt to bypass payment gateways or security protocols will lead to immediate legal action.</li>
          </ul>
        </section>

        <section className="ac-legal-section">
          <h2>6. Legal Disclaimer</h2>
          <p>
            IISER Smart Prep is an independent educational platform. We are <strong>not affiliated</strong>, associated, authorized, endorsed by, or in any way officially connected with any of the Indian Institutes of Science Education and Research (IISERs) or the Joint Admissions Committee.
          </p>
        </section>

        <section className="ac-legal-section">
          <h2>7. Contact Us</h2>
          <p>
            If you have questions regarding these terms, please contact our support team at{' '}
            <a href="mailto:weborbitsolutions0@gmail.com" style={{ color: 'var(--blue)', fontWeight: 600 }}>
              weborbitsolutions0@gmail.com
            </a>.
          </p>
        </section>
      </article>

      <footer className="is-home-foot">
        <span>IISER SmartPrep · Terms &amp; Conditions</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            support: 'Help',
            feedback_full: 'Feedback',
            contact: 'Contact',
            privacy: 'Privacy',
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
