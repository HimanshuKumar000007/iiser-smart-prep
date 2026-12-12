/**
 * Deterministic IISER IAT Preparation Platform Selector
 * Unrigged multi-match recommendation engine based on publicly verified features & pricing (Dec 12, 2026).
 * UMD-compatible: window.IAT_PLATFORM_SELECTOR + CommonJS module.exports.
 */
(function (global) {
  'use strict';

  var PLATFORMS = [
    {
      id: 'iiseradmission',
      name: 'Official IISER Admissions Portal',
      shortName: 'Official Portal',
      url: 'https://iiseradmission.in/',
      isExternal: true,
      priceLabel: '₹0 (Completely Free)',
      minPriceInr: 0,
      hasFreeTier: true,
      hasLiveClasses: false,
      hasMentorship: false,
      hasCbtMocks: true,
      hasChapterDrills: false,
      hasNotes: false,
      hasAnalytics: false,
      pcmPcbBridge: false,
      category: 'Official Examination Authority',
      gstNote: 'No cost',
      summary: 'Mandatory official baseline for IAT bulletins, official FAQs, syllabus announcements, and pre-exam interface sample links.',
      limitations: 'Offers interface familiarization only — no full mock test series, solution explanations, or score analytics.'
    },
    {
      id: 'smartprep',
      name: 'IISER SmartPrep',
      shortName: 'SmartPrep',
      url: '/mock_test/full_mock_test_homepage',
      secondaryUrl: '/news/iiser-iat-mock-test',
      isExternal: false,
      priceLabel: '₹0 Free Tier / ₹599 Pro (valid until IAT 2027)',
      minPriceInr: 599,
      hasFreeTier: true,
      hasLiveClasses: false,
      hasMentorship: false,
      hasCbtMocks: true,
      hasChapterDrills: true,
      hasNotes: true,
      hasAnalytics: true,
      pcmPcbBridge: true,
      category: 'Self-Study Mocks, Chapter Drills & Revision Hub',
      gstNote: 'Listed ₹599 charged directly via Razorpay (no extra surcharge added)',
      summary: 'Built for independent practice: 1 free full CBT mock + 10 free quick mocks + 8 free Physics drills + 71 free short notes + 420 2017–2024 PYQs, expanding to 45 full mocks and 319 quick/chapter tests under ₹599 Pro.',
      limitations: 'No live video lectures, no classroom batch teaching, and no 1-on-1 human mentor calls.'
    },
    {
      id: 'prep4iiser',
      name: 'Prep4IISER (AIITS & ELITE)',
      shortName: 'Prep4IISER',
      url: 'https://prep4iiser.com/aiits',
      isExternal: true,
      priceLabel: 'Free Trial + Mega Mocks / ₹999 AIITS or ELITE 1.0 / ₹1,999–₹5,000 ELITE 2.0',
      minPriceInr: 999,
      hasFreeTier: true,
      hasLiveClasses: true,
      hasMentorship: true,
      hasCbtMocks: true,
      hasChapterDrills: true,
      hasNotes: true,
      hasAnalytics: true,
      pcmPcbBridge: true,
      category: 'Dedicated IAT Test Series & Tiered Prep Batches',
      gstNote: 'Tax treatment at checkout not explicitly itemized on course cards; verify before payment',
      summary: 'AIITS (₹999) gives 20 full mocks, 5-year PYQ CBT replicas, video solutions, and 2 free Grand Mega Mocks; ELITE 2.0 (₹1,999) and Premium Kit (₹5,000) add full lectures, live doubts, physical books, and MentoraX.',
      limitations: 'Course validity tied to target exam year; MentoraX 1-on-1 mentorship and physical books require higher tiers (₹1,999–₹5,000).'
    },
    {
      id: 'classpe',
      name: 'ClassPe',
      shortName: 'ClassPe',
      url: 'https://www.classpeiat.com/iiser-mock-test',
      isExternal: true,
      priceLabel: '₹999–₹1,499 Test Series / ₹3,999–₹29,998 Batches (+18% GST extra)',
      minPriceInr: 999,
      hasFreeTier: false,
      hasLiveClasses: true,
      hasMentorship: true,
      hasCbtMocks: true,
      hasChapterDrills: true,
      hasNotes: false,
      hasAnalytics: true,
      pcmPcbBridge: true,
      category: 'Alumni-Led Live Coaching & Mega Mock Series',
      gstNote: '18% GST explicitly excluded from headline prices on checkout cards',
      summary: 'Run by IISER alumni with spaced re-testing; Mega Mock Test Series (100+ tests including 81+ chapter-wise, 20 AITS, 5 PYQ replicas) is ₹999 (₹1,499 with video solutions & live discussions) + 18% GST, alongside Doppler/Kepler batches.',
      limitations: 'No prominent free mock trial without enrolling; 18% GST increases ₹999 mock series to ₹1,179 and ₹3,999+ batches proportionally.'
    },
    {
      id: 'pw',
      name: 'Physics Wallah (Pragyan Batch)',
      shortName: 'PW Pragyan',
      url: 'https://www.pw.live/',
      isExternal: true,
      priceLabel: 'Approx. ₹1,499–₹1,999 (app promotional offers vary)',
      minPriceInr: 1499,
      hasFreeTier: false,
      hasLiveClasses: true,
      hasMentorship: false,
      hasCbtMocks: true,
      hasChapterDrills: true,
      hasNotes: true,
      hasAnalytics: true,
      pcmPcbBridge: true,
      category: 'Budget Live & Recorded Coaching Batch',
      gstNote: 'Check final app checkout invoice for batch pricing/taxes',
      summary: 'Pragyan 2027 batch covers PCMB lectures (live + recorded), daily practice problems (DPPs), AITS mocks, chapter PYQs, and 24x7 doubt support at mass-market pricing.',
      limitations: 'Large lecture batch format with less individualized 1-on-1 IISER research mentorship compared to boutique research-only institutes.'
    },
    {
      id: 'sciastra',
      name: 'SciAstra',
      shortName: 'SciAstra',
      url: 'https://www.sciastra.com/courses',
      isExternal: true,
      priceLabel: 'Free Library / ₹1,495 CBT Series / ₹4,999–₹89,500 Live Batches',
      minPriceInr: 1495,
      hasFreeTier: true,
      hasLiveClasses: true,
      hasMentorship: true,
      hasCbtMocks: true,
      hasChapterDrills: true,
      hasNotes: true,
      hasAnalytics: true,
      pcmPcbBridge: true,
      category: 'Full-Ecosystem Research Institute Coaching & Books',
      gstNote: 'Verify final tax & bundle terms on SciAstra checkout',
      summary: 'Large IAT/NEST community with mentors from IISc, IISERs & NISER; free mock library, standalone ₹1,495 AITS CBT series, ₹647 physical mock book, and full live batches (Vikram 1.0–3.0 & Homi 1.0–3.0) with dedicated non-bio/non-maths bridge in higher tiers.',
      limitations: 'Highest full-tier cost when upgrading into mentorship + books packages (Vikram 2.0 ₹9,900; Vikram 3.0 ₹42,000; Homi 3.0 ₹78,000–₹89,500).'
    },
    {
      id: 'educato',
      name: 'Educato',
      shortName: 'Educato',
      url: 'https://www.educato.com/in/university/iat',
      isExternal: true,
      priceLabel: 'Freemium Entry (Paid INR tiers: Not publicly confirmed before sign-up)',
      minPriceInr: 0,
      priceUnconfirmed: true,
      hasFreeTier: true,
      hasLiveClasses: false,
      hasMentorship: false,
      hasCbtMocks: false,
      hasChapterDrills: true,
      hasNotes: true,
      hasAnalytics: true,
      pcmPcbBridge: false,
      category: 'Flashcards, Micro-Lessons & PYQ Revision App',
      gstNote: 'Paid subscription INR price not publicly confirmed without account creation',
      summary: 'Mobile-friendly self-study app offering 2017–2024 IAT past questions, short topic lessons, spaced-repetition flashcards, and AI summary recaps between full-length mocks.',
      limitations: 'Not a dedicated full-length 180-minute Indian CBT simulator; full question bank and paid plans sit behind account sign-up.'
    }
  ];

  function budgetCeiling(budgetKey) {
    switch (budgetKey) {
      case 'free': return 0;
      case 'under-1000': return 1000;
      case '1000-5000': return 5000;
      case 'above-5000': return 200000;
      default: return 200000;
    }
  }

  function evaluatePlatforms(criteria) {
    var input = Object.assign({
      budget: 'under-1000',
      stream: 'pcm',
      goal: 'mocks-self-study',
      liveClasses: 'no',
      mentorship: 'no',
      analytics: 'yes'
    }, criteria || {});

    var cap = budgetCeiling(input.budget);

    var scored = PLATFORMS.map(function (p) {
      var reasons = [];
      var gaps = [];
      var score = 0;

      // 1. Official portal is always a baseline recommendation, especially for free / official checks
      if (p.id === 'iiseradmission') {
        score += input.goal === 'official-baseline' ? 110 : (input.budget === 'free' ? 95 : 40);
        reasons.push('Mandatory official source for authentic syllabus notices, eligibility rules, and CBT familiarity.');
        if (input.goal === 'mocks-self-study' || input.analytics === 'yes') {
          gaps.push('Does not provide a multi-test practice series or performance analytics.');
        }
        return { platform: p, score: score, badge: input.budget === 'free' ? 'Essential Free Baseline' : 'Essential Official Reference', reasons: reasons, gaps: gaps };
      }

      // 2. Budget gate: fair & transparent
      if (input.budget === 'free') {
        if (!p.hasFreeTier) {
          score -= 50;
          gaps.push('Requires paid enrollment for main test/batch access (no zero-cost tier highlighted).');
        } else {
          score += 35;
          reasons.push('Offers genuine ₹0 entry access before paying anything.');
        }
      } else if (p.minPriceInr > cap && !p.priceUnconfirmed) {
        score -= 40;
        gaps.push('Headline entry price (' + p.priceLabel + ') exceeds your selected ₹' + cap.toLocaleString('en-IN') + ' budget ceiling.');
      } else if (p.priceUnconfirmed) {
        score += 5;
        gaps.push('Exact paid INR pricing is not publicly confirmed without creating an account.');
      } else {
        score += 20;
        reasons.push('Fits inside your budget filter (' + p.priceLabel + ').');
      }

      // 3. Hard requirements: Live classes & mentorship must override self-study bias
      if (input.liveClasses === 'yes') {
        if (p.hasLiveClasses) {
          score += 40;
          reasons.push('Includes scheduled live or recorded faculty lectures.');
        } else {
          score -= 45;
          gaps.push('Self-study tool only — does not include live video teaching classes.');
        }
      } else if (input.liveClasses === 'no' && !p.hasLiveClasses) {
        score += 18;
        reasons.push('Built for lean self-paced practice without paying for live class schedules.');
      }

      if (input.mentorship === 'yes') {
        if (p.hasMentorship) {
          score += 32;
          reasons.push('Offers mentor/alumni guidance tiers.');
        } else {
          score -= 30;
          gaps.push('Does not include 1-on-1 or counselor-led human mentorship.');
        }
      }

      // 4. Learning Goal alignment
      if (input.goal === 'mocks-self-study') {
        if (p.hasCbtMocks) {
          score += 28;
          reasons.push('Provides timed computer-based IAT mocks (+4/−1 interface).');
        } else {
          score -= 20;
          gaps.push('Primarily structured around lessons/flashcards rather than full 180-minute CBT mock exams.');
        }
        if (p.hasChapterDrills) {
          score += 10;
        }
      } else if (input.goal === 'quick-notes') {
        if (p.hasNotes && p.hasChapterDrills) {
          score += 35;
          reasons.push('Combines structured revision notes/flashcards with topic-level practice drills.');
        } else if (p.hasNotes) {
          score += 20;
        } else {
          score -= 25;
          gaps.push('Focuses mainly on mock tests rather than standalone chapter revision notes.');
        }
      } else if (input.goal === 'live-coaching') {
        if (p.hasLiveClasses) {
          score += 38;
          reasons.push('Delivers full structured syllabus teaching across PCMB.');
        } else {
          score -= 40;
          gaps.push('Lacks structured multi-month faculty lecture batches.');
        }
      } else if (input.goal === 'official-baseline') {
        if (p.hasFreeTier) score += 20;
      }

      // 5. Analytics preference
      if (input.analytics === 'yes') {
        if (p.hasAnalytics) {
          score += 12;
          reasons.push('Includes post-test accuracy, score breakdown, or progress tracking.');
        } else {
          score -= 10;
        }
      }

      // 6. Stream nuance (4th subject bridge for PCM & PCB students)
      if ((input.stream === 'pcm' || input.stream === 'pcb') && p.pcmPcbBridge) {
        score += 8;
        var extraSubj = input.stream === 'pcm' ? 'Biology' : 'Mathematics';
        reasons.push('Supports catching up on ' + extraSubj + ' with focused practice or stream-specific guidance.');
      }

      // Honest caveat on ClassPe GST when under-1000 selected
      if (p.id === 'classpe' && input.budget === 'under-1000') {
        gaps.push('Base mock series is ₹999 + 18% GST (~₹1,179 total at checkout).');
      }

      var badge = score >= 60 ? 'Strong Match' : (score >= 25 ? 'Viable Alternative' : 'Partial / Needs Companion');
      return { platform: p, score: score, badge: badge, reasons: reasons, gaps: gaps };
    });

    // Deterministic sort: highest score first, tie-break alphabetically by id (fair & reproducible)
    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.platform.id.localeCompare(b.platform.id);
    });

    var topMatches = scored.slice(0, 4);
    var coachingNeeded = input.liveClasses === 'yes' || input.goal === 'live-coaching' || input.mentorship === 'yes';

    return {
      criteria: input,
      topMatches: topMatches,
      allScored: scored,
      companionAdvice: coachingNeeded
        ? 'Pair a structured batch or mentor program with Official iiseradmission.in updates and frequent timed CBT mock reviews.'
        : 'Combine official iiseradmission.in notices & past papers with one timed CBT mock platform so every mistake gets fixed weekly.'
    };
  }

  var api = {
    PLATFORMS: PLATFORMS,
    evaluatePlatforms: evaluatePlatforms
  };
  global.IAT_PLATFORM_SELECTOR = api;
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
