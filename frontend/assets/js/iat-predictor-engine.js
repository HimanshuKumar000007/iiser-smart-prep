(function (root, factory) {
  root.createIATPredictorEngine = factory;
  if (root.IAT_ADMISSION_DATA) {
    root.IAT_PREDICTOR_ENGINE = factory(root.IAT_ADMISSION_DATA);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (DATA) {
  'use strict';

  const NEAR_CUTOFF_MULTIPLIER = 1.15; // Transparent +15% planning threshold (NOT a statistical probability)

  function validateScoreInput(totalMarksRaw, subjectScores) {
    if (totalMarksRaw === '' || totalMarksRaw === null || totalMarksRaw === undefined) {
      return { valid: false, error: 'Enter your expected IAT score between -60 and 240.' };
    }
    const num = Number(totalMarksRaw);
    if (!Number.isFinite(num) || !Number.isInteger(num) || num < -60 || num > 240) {
      return {
        valid: false,
        error: 'Score must be a whole integer between -60 and 240 (based on 60 questions at +4 / -1).'
      };
    }

    if (subjectScores && typeof subjectScores === 'object') {
      const keys = ['physics', 'chemistry', 'mathematics', 'biology'];
      let sum = 0;
      for (const k of keys) {
        const val = subjectScores[k];
        if (val === '' || val === null || val === undefined) {
          return { valid: false, error: `Enter an integer score (-15 to 60) for ${k} or disable subject breakdown.` };
        }
        const sNum = Number(val);
        if (!Number.isFinite(sNum) || !Number.isInteger(sNum) || sNum < -15 || sNum > 60) {
          return { valid: false, error: `Subject score for ${k} must be an integer between -15 and 60 (15 questions per subject).` };
        }
        sum += sNum;
      }
      if (sum !== num) {
        return {
          valid: false,
          error: `Subject scores sum to ${sum}, which does not match total marks (${num}).`
        };
      }
    }

    return { valid: true, marks: num };
  }

  function validateRankInput(rankRaw) {
    if (rankRaw === '' || rankRaw === null || rankRaw === undefined) {
      return { valid: false, error: 'Enter a valid positive integer rank (1 or higher).' };
    }
    const num = Number(rankRaw);
    if (!Number.isFinite(num) || !Number.isInteger(num) || num < 1 || num > 1000000) {
      return { valid: false, error: 'Rank must be a positive whole number between 1 and 1,000,000.' };
    }
    return { valid: true, rank: num };
  }

  function interpolateBound(marks, upperPt, lowerPt, field) {
    if (marks === upperPt.marks) return upperPt[field];
    if (marks === lowerPt.marks) return lowerPt[field];
    const ratio = (marks - lowerPt.marks) / (upperPt.marks - lowerPt.marks);
    const logL = Math.log(lowerPt[field]);
    const logU = Math.log(upperPt[field]);
    return Math.max(1, Math.round(Math.exp(logL + ratio * (logU - logL))));
  }

  function estimateRankRange(marksRaw, scenarioKey = '2026', subjectScores = null) {
    const validation = validateScoreInput(marksRaw, subjectScores);
    if (!validation.valid) {
      return {
        status: 'invalid_input',
        error: validation.error,
        marks: null,
        lowRank: null,
        highRank: null,
        midpointRank: null
      };
    }

    const marks = validation.marks;
    const scenario = DATA.MARKS_TO_RANK_SCENARIOS[String(scenarioKey)] || DATA.MARKS_TO_RANK_SCENARIOS['2026'];

    if (marks < scenario.supportedMin || marks > scenario.supportedMax) {
      const boundMsg = marks > scenario.supportedMax
        ? `No verified public anchor observations exist above ${scenario.supportedMax} marks in the ${scenario.key} model (do not extrapolate numerically up to 240 without observations).`
        : `No reliable paired student score-to-rank observations are available below ${scenario.supportedMin} marks for the ${scenario.key} model.`;
      return {
        status: 'insufficient_data',
        marks,
        scenarioKey: scenario.key,
        scenarioLabel: scenario.label,
        rankType: 'overall',
        lowRank: null,
        highRank: null,
        midpointRank: null,
        reason: `${boundMsg} Although ${marks} is a mathematically valid IAT score (-60 to 240), SmartPrep stops extrapolating outside verified score intervals. Use the College Predictor tab with your actual overall rank once released.`,
        provenance: scenario.provenance
      };
    }

    const anchors = [...scenario.anchors].sort((a, b) => b.marks - a.marks);
    let upper = anchors[0];
    let lower = anchors[anchors.length - 1];

    for (let i = 0; i < anchors.length - 1; i++) {
      if (marks <= anchors[i].marks && marks >= anchors[i + 1].marks) {
        upper = anchors[i];
        lower = anchors[i + 1];
        break;
      }
    }

    const lowRank = interpolateBound(marks, upper, lower, 'lowRank');
    const highRank = Math.max(lowRank, interpolateBound(marks, upper, lower, 'highRank'));
    const midpointRank = Math.round((lowRank + highRank) / 2);

    return {
      status: 'ok',
      marks,
      scenarioKey: scenario.key,
      scenarioLabel: scenario.label,
      isOfficial: false,
      rankType: 'overall',
      lowRank,
      highRank,
      midpointRank,
      provenance: scenario.provenance,
      uncertaintyNote: 'Illustrative historical planning range only — paper difficulty, score ties, and applicant counts change mark-to-rank mapping every year.'
    };
  }

  function classifyComparison({ rankMin, rankMax, closingRank, rankTypeMatch, mathOk, chemOk = true, record }) {
    if (!mathOk && record.mathMandatory) {
      return {
        code: 'eligibility_review',
        label: 'Eligibility needs review',
        tone: 'amber',
        summary: record.requiredSubjectsRule || 'Class 12 Mathematics required for this programme (2026 reference rule; verify 2027 criteria).'
      };
    }

    if (!chemOk && record.chemistryMandatory) {
      return {
        code: 'eligibility_review',
        label: 'Eligibility needs review',
        tone: 'amber',
        summary: record.requiredSubjectsRule || 'Class 12 Chemistry required for this programme.'
      };
    }

    if (!rankTypeMatch) {
      const basisLabel = record.rankType === 'special_channel_rank'
        ? 'a separate non-IAT special admission channel list (SEA/FACE)'
        : record.rankType === 'undocumented_rank_type'
          ? 'an unverified rank basis (excluded rather than guessed)'
          : record.rankType === 'common_or_category_pwd'
            ? 'a CRL/Category PwD fallback rule rather than a standalone IAT rank'
            : `${record.rankType.replace(/_/g, ' ')} ranks`;
      return {
        code: 'insufficient_data',
        label: 'Insufficient data',
        tone: 'slate',
        summary: `Comparison withheld: This historical column uses ${basisLabel} rather than your selected rank type.`
      };
    }

    if (closingRank === null || closingRank === undefined) {
      return {
        code: 'insufficient_data',
        label: 'Insufficient data',
        tone: 'slate',
        summary: record.programmeClosedAfterRound
          ? `Programme stopped allocating new seats after Round ${record.programmeClosedAfterRound}.`
          : 'No verified historical closing rank recorded for this exact round/category.'
      };
    }

    const nearCeiling = Math.ceil(closingRank * NEAR_CUTOFF_MULTIPLIER);

    if (rankMax <= closingRank) {
      return {
        code: 'within_cutoff',
        label: 'Within historical cutoff',
        tone: 'green',
        summary: `Entire input/range (${rankMin.toLocaleString()}–${rankMax.toLocaleString()}) is <= historical closing rank ${closingRank.toLocaleString()}.`
      };
    }

    if (rankMin <= nearCeiling) {
      return {
        code: 'near_cutoff',
        label: 'Near historical cutoff',
        tone: 'blue',
        summary: `Input or estimated range touches or falls within +15% planning threshold (up to ${nearCeiling.toLocaleString()}) of closing rank ${closingRank.toLocaleString()}.`
      };
    }

    return {
      code: 'outside_cutoff',
      label: 'Outside historical cutoff',
      tone: 'red',
      summary: `Input rank exceeds the ${closingRank.toLocaleString()} historical closing rank and the +15% threshold (${nearCeiling.toLocaleString()}).`
    };
  }

  function compareAgainstCutoffs({
    rankMin,
    rankMax = null,
    userRankType = 'overall',
    category = 'GEN',
    stream = 'PCMB',
    year = 2026,
    round = 'ALL',
    instituteFilter = 'ALL',
    programmeFilter = 'ALL',
    includePartnerInstitutes = false
  }) {
    const rMin = Number(rankMin);
    const rMax = rankMax === null || rankMax === undefined ? rMin : Number(rankMax);
    if (!Number.isFinite(rMin) || rMin < 1 || !Number.isFinite(rMax) || rMax < rMin) {
      return { valid: false, error: 'Provide a valid positive overall rank (or rank range).', results: [] };
    }

    const hasMath = stream === 'PCM' || stream === 'PCMB';
    const hasChem = stream === 'PCM' || stream === 'PCB' || stream === 'PCMB';
    const yr = Number(year);

    let candidates = DATA.CLOSING_RANK_RECORDS.filter(rec => {
      if (rec.year !== yr) return false;
      if (!includePartnerInstitutes && !rec.isIISER) return false;
      if (includePartnerInstitutes === 'ONLY_PARTNERS' && rec.isIISER) return false;
      if (rec.category !== category) return false;
      if (instituteFilter !== 'ALL' && rec.instituteId !== instituteFilter) return false;
      if (programmeFilter !== 'ALL' && rec.programmeId !== programmeFilter) return false;
      if (round !== 'ALL' && rec.round !== round) return false;
      return true;
    });

    // When round === 'ALL', keep each programme's latest round that has a recorded closing rank
    if (round === 'ALL') {
      const grouped = new Map();
      const roundScore = (rnd) => {
        const m = String(rnd).match(/Round\s*(\d+)/i);
        return m ? Number(m[1]) : 0;
      };
      for (const rec of candidates) {
        const key = `${rec.instituteId}__${rec.programmeId}__${rec.category}__${rec.reservationSubtype}`;
        const prev = grouped.get(key);
        if (!prev) {
          grouped.set(key, rec);
          continue;
        }
        const prevValid = prev.closingRank !== null && prev.closingRank !== undefined;
        const currValid = rec.closingRank !== null && rec.closingRank !== undefined;
        if (currValid && !prevValid) {
          grouped.set(key, rec);
        } else if (currValid === prevValid && roundScore(rec.round) >= roundScore(prev.round)) {
          grouped.set(key, rec);
        }
      }
      candidates = Array.from(grouped.values());
    }

    const ORDER = {
      within_cutoff: 1,
      eligibility_review: 2,
      near_cutoff: 3,
      outside_cutoff: 4,
      insufficient_data: 5
    };

    const WITHHELD_RANK_TYPES = new Set([
      'special_channel_rank',
      'undocumented_rank_type',
      'common_or_category_pwd'
    ]);

    const evaluated = candidates.map(rec => {
      const rankTypeMatch = !WITHHELD_RANK_TYPES.has(rec.rankType) && rec.rankType === userRankType;
      const classification = classifyComparison({
        rankMin: rMin,
        rankMax: rMax,
        closingRank: rec.closingRank,
        rankTypeMatch,
        mathOk: hasMath,
        chemOk: hasChem,
        record: rec
      });
      const eligMsg = rec.mathMandatory
        ? (hasMath
            ? 'Class 12 Mathematics rule satisfied under 2026 criteria; verify aggregate % and 2027 updates on official portal.'
            : (rec.requiredSubjectsRule || 'Class 12 Mathematics required for this programme (2026 rule; verify 2027 updates).'))
        : rec.chemistryMandatory
          ? (hasChem
              ? '2026 IITM Brochure (p.11): Requires Chemistry + at least 2 of Biology, Math, Physics — PCB meets this without Math (verify aggregate % & 2027 rules).'
              : 'Class 12 Chemistry mandatory per IITM brochure.')
          : 'Science stream (any 3 of PCMB) accepted historically; verify board aggregate % and year-of-passing criteria.';
      return {
        record: rec,
        classification,
        eligibilityNote: eligMsg
      };
    }).sort((a, b) => {
      const diff = (ORDER[a.classification.code] || 9) - (ORDER[b.classification.code] || 9);
      if (diff !== 0) return diff;
      const crA = a.record.closingRank ?? Number.MAX_SAFE_INTEGER;
      const crB = b.record.closingRank ?? Number.MAX_SAFE_INTEGER;
      return crA - crB;
    });

    return {
      valid: true,
      nearCutoffConvention: '+15% planning threshold above closing rank (illustrative convention, not a probabilistic guarantee)',
      results: evaluated
    };
  }

  function queryCutoffExplorer({
    year = 'ALL',
    instituteId = 'ALL',
    programmeId = 'ALL',
    category = 'ALL',
    reservationSubtype = 'ALL',
    round = 'ALL',
    scope = 'ALL' // 'ALL' | 'IISER' | 'PARTNER'
  } = {}) {
    const filtered = DATA.CLOSING_RANK_RECORDS.filter(rec => {
      if (scope === 'IISER' && !rec.isIISER) return false;
      if (scope === 'PARTNER' && rec.isIISER) return false;
      if (year !== 'ALL' && Number(year) !== rec.year) return false;
      if (instituteId !== 'ALL' && instituteId !== rec.instituteId) return false;
      if (programmeId !== 'ALL' && programmeId !== rec.programmeId) return false;
      if (category !== 'ALL' && category !== rec.category) return false;
      if (reservationSubtype !== 'ALL' && reservationSubtype !== rec.reservationSubtype) return false;
      if (round !== 'ALL' && round !== rec.round) return false;
      return true;
    });

    // Group stats per programme/year/category distinguishing latest recorded vs max recorded
    const summaryMap = new Map();
    const roundNum = (r) => {
      const m = String(r).match(/Round\s*(\d+)/i);
      return m ? Number(m[1]) : 0;
    };

    for (const rec of filtered) {
      if (rec.closingRank === null) continue;
      const key = `${rec.year}__${rec.instituteId}__${rec.programmeId}__${rec.category}__${rec.reservationSubtype}`;
      const existing = summaryMap.get(key) || {
        key,
        year: rec.year,
        instituteName: rec.instituteName,
        programmeName: rec.programmeName,
        category: rec.category,
        rankType: rec.rankType,
        latestRound: rec.round,
        latestClosingRank: rec.closingRank,
        maxRound: rec.round,
        maxClosingRank: rec.closingRank
      };
      if (roundNum(rec.round) >= roundNum(existing.latestRound)) {
        existing.latestRound = rec.round;
        existing.latestClosingRank = rec.closingRank;
      }
      if (rec.closingRank >= existing.maxClosingRank) {
        existing.maxRound = rec.round;
        existing.maxClosingRank = rec.closingRank;
      }
      summaryMap.set(key, existing);
    }

    return {
      records: filtered,
      programmeRoundSummaries: Array.from(summaryMap.values())
    };
  }

  function formatShareSummary({ mode, referenceYear, rankType, inputSummary, results }) {
    const topMatches = (results || [])
      .filter(r => r.classification.code === 'within_cutoff' || r.classification.code === 'near_cutoff')
      .slice(0, 5)
      .map(r => `${r.record.instituteName} (${r.record.programmeName}): ${r.classification.label} [Historical ${r.record.round} closing ${r.record.closingRank}]`);

    return [
      `IISER SmartPrep — Historical Cutoff Planning Summary (${mode})`,
      `Reference Year: ${referenceYear} | Rank Type: ${rankType}`,
      `Input: ${inputSummary}`,
      topMatches.length ? `Top Historical Matches:\n- ${topMatches.join('\n- ')}` : 'Matches: Outside listed historical closing ranks or insufficient data for selected filters.',
      'Disclaimer: Historical closing ranks do not guarantee admission. Official 2027 rules/cutoffs apply once published on iiseradmission.in.',
      'Tool: https://iisersmartprep.space/iiser-iat-college-predictor'
    ].join('\n\n');
  }

  return {
    NEAR_CUTOFF_MULTIPLIER,
    validateScoreInput,
    validateRankInput,
    estimateRankRange,
    classifyComparison,
    compareAgainstCutoffs,
    queryCutoffExplorer,
    formatShareSummary
  };
});
