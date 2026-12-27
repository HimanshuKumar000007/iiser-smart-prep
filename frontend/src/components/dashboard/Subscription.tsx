import React, { useState } from 'react';
import {
  Check,
  ShieldCheck,
  AlertCircle,
  Calendar,
  CreditCard,
  Loader2,
  Crown,
  BookOpen,
  FileText,
  Sparkles,
  BarChart3,
  Clock,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { useEntitlement } from '../../hooks/useEntitlement';
import { getApiBase } from '../../lib/utils';
import { Analytics } from '../../lib/analytics';
import { CATALOGUE_STATS } from '../../data/catalogueStats';
import './accountPages.css';

interface SubscriptionProps {
  returnTo?: string;
  onNavigate?: (view: string) => void;
}

const PRO_PLAN = {
  id: 'annual',
  name: 'IAT 2027 Pro Pass',
  price: 599,
  period: 'One-time payment',
  validityHeadline: '365 days of access, at least through 15 July 2027.',
  validityNote: 'No monthly subscription. No automatic renewal.',
  ctaLabel: 'Unlock Pro Pass — ₹599',
  description: 'Complete access to mocks, past papers, Smart Notes, and AI study support.',
};

const { fullMocks, dashboardQuickMocks: qmStats, webQuickLibrary: libStats, pyqs, smartLessons } = CATALOGUE_STATS;

const STARTER_FEATURES = [
  `${fullMocks.freePapers} free full-length IAT mock test (Full Mock 01)`,
  `Quick Mock Set 1 across ${qmStats.activeChapters} active chapters (plus ${libStats.freeDrills} library drills)`,
  `IAT ${pyqs.verifiedYears[0]} paper with all ${pyqs.freeQuestions} questions`,
  'Master Formula Sheet across PCMB',
  `First starter chapter per subject (${smartLessons.freeStarterChapters} free chapters of ${smartLessons.totalChapters})`,
];

const PRO_HIGHLIGHTS = [
  `All ${fullMocks.totalPapers} full-length IAT mock tests (180 min · 60 questions)`,
  `${qmStats.activeSets} active chapter sets (${qmStats.plannedSetSlots} planned across ${qmStats.totalSyllabusChapters} chapters) & ${libStats.totalDrills} Quick Library drills`,
  `${pyqs.verifiedQuestions} interactive IAT PYQs across ${pyqs.verifiedPapers} papers (${pyqs.verifiedYears[0]}–${pyqs.verifiedYears[pyqs.verifiedYears.length - 1]})`,
  `Detailed Smart Notes, revision notes & interactive concept maps (${smartLessons.totalChapters} chapters · ${smartLessons.chapterQuizQuestions.toLocaleString()} quiz Qs)`,
  'Exam Readiness Engine, weak-chapter flags & mock score trends',
  'AI Doubt Solver & Smart Coach (30 requests/IP/day UTC shared pool)',
];

const PRO_PILLARS = [
  {
    title: 'Full & chapter mock suite',
    desc: `${fullMocks.totalPapers} full-length tests, ${qmStats.activeSets} active dashboard chapter sets (${qmStats.plannedSetSlots} planned across ${qmStats.totalSyllabusChapters} chapters), and ${libStats.totalDrills} Quick Library drills (${libStats.mixedQuickMocks} mixed + ${libStats.chapterDrills} topic sets).`,
    tone: 'sky',
    Icon: FileText,
  },
  {
    title: `Past IAT papers (${pyqs.verifiedYears[0]}–${pyqs.verifiedYears[pyqs.verifiedYears.length - 1]})`,
    desc: `${pyqs.verifiedQuestions} previous-year questions across ${pyqs.verifiedPapers} papers in a timed or chapter-focused practice mode with mark review.`,
    tone: 'violet',
    Icon: Clock,
  },
  {
    title: 'Smart Notes & Concept Maps',
    desc: 'Detailed Read chapters, essential formulas, and concept maps (available formats vary by chapter).',
    tone: 'mint',
    Icon: BookOpen,
  },
  {
    title: 'Readiness & accuracy trends',
    desc: 'Track subject scores, identify weak chapters from mock history, and save revision check-ins.',
    tone: 'peach',
    Icon: BarChart3,
  },
  {
    title: 'AI Doubt Solver & Coach',
    desc: 'Step-by-step explanations and revision suggestions (Free & Pro share 30 requests/IP/day UTC).',
    tone: 'sky',
    Icon: Sparkles,
  },
  {
    title: 'Clear historical context',
    desc: 'Use historical rank ranges in the College Predictor as context while preparing for IAT 2027.',
    tone: 'mint',
    Icon: Compass,
  },
] as const;

const PRICING_FAQS = [
  {
    q: 'How long is Pro Pass access valid for?',
    a: 'Your Pro Pass includes 365 days of access and remains active at least through 15 July 2027, covering the IAT 2027 examination window without monthly renewals.',
  },
  {
    q: 'Why is there a single ₹599 Pro Pass instead of monthly tiers?',
    a: 'One transparent payment avoids mid-preparation expirations right before exam season. You pay ₹599 once and keep access until IAT 2027.',
  },
  {
    q: 'What does Free Starter already include?',
    a: `Every registered student gets Full Mock 01, Quick Mock Set 1 across ${qmStats.activeChapters} active chapters (plus ${libStats.freeDrills} library drills), the IAT ${pyqs.verifiedYears[0]} paper, the first Smart Lessons chapter in each subject and the Master Formula Sheet.`,
  },
  {
    q: 'What AI limits apply after upgrading?',
    a: 'Both Free and Pro accounts include AI Doubt Solver, Smart Coach weakness analysis, and adaptive revision suggestions sharing a 30 AI requests per IP address per day (UTC) limit.',
  },
  {
    q: 'Is payment one-time and processed securely?',
    a: 'Yes. Payments are processed once via Razorpay with zero auto-debits or hidden renewal fees. Contact weborbitsolutions0@gmail.com for any billing help.',
  },
];

function formatReturnLabel(raw?: string): string {
  if (!raw) return 'Pro Pass features';
  const clean = raw.replace(/^\/+/, '').split(':')[0].split('/')[0];
  const map: Record<string, string> = {
    smart_lessons: 'Smart Lessons',
    mock_tests: 'Mock Tests',
    pyqs: 'Previous Year Papers',
    analytics: 'Performance Insights',
    path: 'My Path to IISER',
    ai_doubt_solver: 'AI Doubt Solver',
  };
  return map[clean] || clean.replace(/_/g, ' ');
}

function formatExpiryDate(expiresAt?: string | null): string | null {
  if (!expiresAt) return null;
  const parsed = new Date(expiresAt);
  if (Number.isNaN(parsed.getTime())) return expiresAt;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function Subscription({ returnTo, onNavigate }: SubscriptionProps) {
  const { isPro, planId, expiresAt, daysRemaining, refresh } = useEntitlement();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const isCurrentPlan = isPro && (planId === PRO_PLAN.id || planId?.toUpperCase() === 'PRO' || !planId);

  const handleSubscribe = async (selectedPlanId: string) => {
    setLoadingPlan(selectedPlanId);
    setErrorMessage(null);
    Analytics.trackUpgradeClicked('subscription_component', selectedPlanId);
    const token = localStorage.getItem('IAT_TOKEN');

    if (!token) {
      setErrorMessage('Authentication session missing. Please log out and sign back in before paying.');
      setLoadingPlan(null);
      return;
    }

    try {
      const API_BASE = getApiBase();

      // 1. Create Razorpay order
      const orderRes = await fetch(`${API_BASE}/api/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ planId: selectedPlanId }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || orderData.error) {
        throw new Error(orderData.error || 'Failed to create payment order');
      }

      const RazorpayCtor = (window as any).Razorpay;
      if (!RazorpayCtor) {
        throw new Error('Razorpay checkout could not load. Please refresh the page and try again.');
      }

      // 2. Open Razorpay Checkout Modal
      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,
        name: 'IISER Smart Prep',
        description: `Pro Plan — ${selectedPlanId === 'annual' ? 'Valid Until IAT 2027' : selectedPlanId === 'monthly' ? '1 Month' : '6 Months'}`,
        image: 'https://iisersmartprep.space/apple-touch-icon.png',

        handler: async function (response: any) {
          try {
            setLoadingPlan(selectedPlanId);
            const verifyRes = await fetch(`${API_BASE}/api/verify-payment`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify(response),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              Analytics.trackPaymentSuccess(
                selectedPlanId,
                (orderData.amount || 0) / 100,
                response.razorpay_payment_id
              );
              await refresh(true);
              if (returnTo && onNavigate) {
                onNavigate(returnTo);
              } else if (onNavigate) {
                onNavigate('dashboard');
              }
            } else {
              setErrorMessage(verifyData.error || 'Payment verification failed.');
            }
          } catch (verifyErr) {
            console.error('Payment verification error:', verifyErr);
            setErrorMessage(
              'Payment completed, but verification could not finish automatically. Please contact support with Payment ID: ' +
                (response?.razorpay_payment_id || 'unavailable')
            );
          } finally {
            setLoadingPlan(null);
          }
        },
        modal: {
          ondismiss: function () {
            Analytics.track('Checkout Dismissed', { plan: selectedPlanId });
            setLoadingPlan(null);
          },
        },
        theme: { color: '#006dce' },
      };

      const rzp = new RazorpayCtor(options);
      rzp.open();
    } catch (err: any) {
      console.error('Subscription purchase error:', err);
      setErrorMessage(err?.message || 'Unable to initialize payment process.');
      setLoadingPlan(null);
    }
  };

  const formattedExpiry = formatExpiryDate(expiresAt);
  const backTarget = returnTo || 'dashboard';
  const backLabel = returnTo ? `Back to ${formatReturnLabel(returnTo)}` : 'Back to home';

  return (
    <div className="is-home ac-page">
      {/* Header Banner */}
      <section className="ac-hero" aria-labelledby="pricing-heading">
        <div className="ac-hero-copy">
          <div className="is-kicker">
            Membership &amp; Pricing
            <span>IISER IAT 2027</span>
          </div>
          <h1 id="pricing-heading">
            {isPro ? (
              <>
                Your Pro Pass is <em>active.</em>
              </>
            ) : (
              <>
                One clear plan, <em>until exam day.</em>
              </>
            )}
          </h1>
          <p>
            {returnTo && !isPro
              ? `Upgrade to the IAT 2027 Pro Pass to continue to ${formatReturnLabel(returnTo)} and unlock all full mocks, PYQs, and Smart Lessons.`
              : 'Explore SmartPrep free with starter tests and sample notes, or unlock the full IAT 2027 preparation library with a single ₹599 Pro Pass.'}
          </p>
        </div>

        <div className="ac-hero-meta">
          <span className={isPro ? 'ac-pill ac-pill--pro' : 'ac-pill ac-pill--free'}>
            {isPro ? <Crown size={14} aria-hidden="true" /> : <Sparkles size={14} aria-hidden="true" />}
            {isPro
              ? daysRemaining === 9999
                ? 'Pro Pass · Lifetime'
                : daysRemaining != null
                  ? `Pro Pass · ${daysRemaining} days left`
                  : 'Pro Pass · Active'
              : 'Free Starter'}
          </span>
          {onNavigate && (
            <button
              type="button"
              className="ac-btn"
              onClick={() => onNavigate(backTarget)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              {backLabel}
            </button>
          )}
        </div>
      </section>

      {/* Active Membership Banner */}
      {isPro && (
        <section className="ac-alert ac-alert--ok" role="status" aria-live="polite" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShieldCheck size={18} aria-hidden="true" style={{ flexShrink: 0 }} />
            <span>
              <strong>Active Membership:</strong> {(planId || 'annual').toUpperCase()} Pro Pass
              {formattedExpiry ? ` · Valid through ${formattedExpiry}` : ''}
            </span>
          </div>
          <span className="ac-pill ac-pill--ok">
            {daysRemaining === 9999 ? 'Lifetime access' : `${daysRemaining ?? 365} days remaining`}
          </span>
        </section>
      )}

      {/* Payment Error Banner */}
      {errorMessage && (
        <div className="ac-alert ac-alert--err" role="alert">
          <AlertCircle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Two-Plan Comparison: Free Starter vs IAT 2027 Pro Pass */}
      <div className="ac-plans-grid" aria-label="SmartPrep plans comparison">
        {/* Free Starter Plan */}
        <article className="is-card ac-plan" aria-labelledby="plan-starter-title">
          <div className="ac-plan-top">
            <div>
              <h2 id="plan-starter-title">Free Starter</h2>
              <p>Experience SmartPrep before you decide.</p>
            </div>
            <span className={!isPro ? 'ac-pill ac-pill--free' : 'ac-pill'}>
              {!isPro ? 'Current plan' : 'Included'}
            </span>
          </div>

          <div className="ac-price-row">
            <span className="ac-price-amount">₹0</span>
            <span className="ac-price-period">No payment required</span>
          </div>

          <div>
            <p className="ac-subhead">What is included</p>
            <ul className="ac-feature-list">
              {STARTER_FEATURES.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 8 }}>
            {onNavigate ? (
              <button
                type="button"
                className="ac-btn ac-btn--ghost"
                style={{ width: '100%' }}
                onClick={() => onNavigate('mock_tests')}
              >
                Explore starter mock tests
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ) : (
              <div className="ac-alert">Included on every registered account.</div>
            )}
          </div>
        </article>

        {/* IAT 2027 Pro Pass */}
        <article className="is-card ac-plan ac-plan--pro" aria-labelledby="plan-pro-title">
          <div className="ac-plan-top">
            <div>
              <h2 id="plan-pro-title">{PRO_PLAN.name}</h2>
              <p>{PRO_PLAN.description}</p>
            </div>
            <span className={isCurrentPlan ? 'ac-pill ac-pill--ok' : 'ac-pill ac-pill--pro'}>
              <Crown size={13} aria-hidden="true" />
              {isCurrentPlan ? 'Active' : 'Recommended'}
            </span>
          </div>

          <div className="ac-price-row">
            <span className="ac-price-amount">₹{PRO_PLAN.price}</span>
            <span className="ac-price-period">{PRO_PLAN.period}</span>
          </div>

          <div className="ac-plan-validity">
            <Calendar size={17} aria-hidden="true" />
            <span>
              <strong>{PRO_PLAN.validityHeadline}</strong>
              <small>{PRO_PLAN.validityNote}</small>
            </span>
          </div>

          <div>
            <button
              type="button"
              disabled={loadingPlan !== null || isCurrentPlan}
              onClick={() => handleSubscribe(PRO_PLAN.id)}
              className={
                isCurrentPlan
                  ? 'ac-btn ac-btn--ghost'
                  : 'ac-btn ac-btn--primary'
              }
              style={{ width: '100%' }}
            >
              {loadingPlan === PRO_PLAN.id ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Opening Checkout...
                </>
              ) : isCurrentPlan ? (
                <>
                  <ShieldCheck size={16} aria-hidden="true" />
                  Pro Pass Active
                </>
              ) : isPro ? (
                <>
                  <Calendar size={16} aria-hidden="true" />
                  Extend Pro Pass — ₹{PRO_PLAN.price}
                </>
              ) : (
                <>
                  <CreditCard size={16} aria-hidden="true" />
                  {PRO_PLAN.ctaLabel}
                </>
              )}
            </button>
            <p className="ac-secure-note">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Secure checkout via Razorpay · Zero auto-renewals</span>
            </p>
          </div>

          <div>
            <p className="ac-subhead">Everything included in Pro Pass</p>
            <ul className="ac-feature-list">
              {PRO_HIGHLIGHTS.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <details className="ac-details">
            <summary>
              <span>See complete breakdown &amp; study limits</span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="ac-details-body">
              <div>
                <h4>Examination practice</h4>
                <ul className="ac-feature-list">
                  <li><Check size={15} aria-hidden="true" /><span>{fullMocks.totalPapers} full-length IAT mocks (60 questions in 180 minutes)</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>{qmStats.activeSets} active chapter sets ({qmStats.plannedSetSlots} planned) &amp; {libStats.totalDrills} Quick Library drills ({libStats.mixedQuickMocks} mixed + {libStats.chapterDrills} topic)</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>{pyqs.verifiedQuestions} interactive PYQs across {pyqs.verifiedPapers} past IAT papers</span></li>
                </ul>
              </div>
              <div>
                <h4>Smart Notes &amp; Performance Tracking</h4>
                <ul className="ac-feature-list">
                  <li><Check size={15} aria-hidden="true" /><span>Detailed Read lessons, revision notes, formulas, and concept maps</span></li>
                  <li><Check size={15} aria-hidden="true" /><span>Readiness Engine, weak-chapter tracking, and attempt history</span></li>
                </ul>
                <p className="ac-details-note">
                  Smart Notes formats vary by chapter. Rank estimates in the College Predictor use historical data and cannot guarantee an exam result or admission.
                </p>
              </div>
            </div>
          </details>
        </article>
      </div>

      {/* Included Study Modules Overview */}
      <section className="is-card" aria-labelledby="pillars-heading">
        <div className="ac-card-head">
          <div>
            <h2 id="pillars-heading">Built around the full IAT preparation loop</h2>
            <p>Combine structured chapter reading, timed practice, PYQs, and revision review in one workspace.</p>
          </div>
        </div>

        <div className="ac-value-grid">
          {PRO_PILLARS.map(({ title, desc, tone, Icon }) => (
            <div key={title} className="ac-value-item">
              <span className={`is-tile ${tone}`} aria-hidden="true">
                <Icon size={20} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing FAQ Accordion */}
      <section className="is-card" aria-labelledby="pricing-faq-heading">
        <div className="ac-card-head">
          <div>
            <h2 id="pricing-faq-heading">Membership &amp; billing questions</h2>
            <p>Clear answers on validity, Starter vs Pro Pass, AI quotas, and checkout safety.</p>
          </div>
        </div>

        <div className="ac-faq-list">
          {PRICING_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="ac-faq-item">
                <button
                  type="button"
                  className="ac-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
                {isOpen && <div className="ac-faq-answer">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Security & Support Trust Bar */}
      <section className="is-card ac-trust-card" aria-labelledby="checkout-trust-heading">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0, flex: '1 1 320px' }}>
          <span className="is-tile mint" aria-hidden="true">
            <ShieldCheck size={21} />
          </span>
          <div>
            <h2 id="checkout-trust-heading" style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>
              Protected checkout via Razorpay
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--muted)' }}>
              Card and UPI details are handled by Razorpay and never stored on SmartPrep servers. Need payment help? Email{' '}
              <a href="mailto:weborbitsolutions0@gmail.com" style={{ color: 'var(--blue)', fontWeight: 600 }}>
                weborbitsolutions0@gmail.com
              </a>.
            </p>
          </div>
        </div>

        {onNavigate && (
          <div className="ac-trust-links">
            <button type="button" className="ac-btn" onClick={() => onNavigate('support')}>
              Help &amp; support
            </button>
            <button type="button" className="ac-btn ac-btn--ghost" onClick={() => onNavigate('terms')}>
              Terms &amp; refund policy
            </button>
          </div>
        )}
      </section>

      <footer className="is-home-foot">
        <span>IISER SmartPrep · IAT 2027 Pro Pass</span>
        <nav aria-label="Student support">
          {Object.entries({
            dashboard: 'Home',
            support: 'Help',
            feedback_full: 'Feedback',
            terms: 'Terms',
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
