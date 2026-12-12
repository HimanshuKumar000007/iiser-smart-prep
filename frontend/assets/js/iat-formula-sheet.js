/**
 * IISER SmartPrep — Public PCMB Formula Sheet Helper
 * Provides deterministic subject/class/query filtering and safe dashboard deep links.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.IAT_FORMULA_SHEET = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var QUERY_ALIASES = {
    shm: ['simple harmonic', 'oscillation', 'pendulum'],
    emf: ['electromotive', 'faraday', 'internal resistance'],
    lcr: ['resonance', 'impedance', 'ac circuit'],
    ydse: ['interference', 'double slit', 'fringe'],
    mot: ['molecular orbital', 'bond order'],
    lmvt: ['mean value', 'lagrange', 'cauchy'],
    ode: ['differential equation', 'variable separable', 'integrating factor'],
    hwe: ['hardy-weinberg', 'allele frequency'],
    gfr: ['renal', 'clearance', 'nephron'],
    pcr: ['amplification', 'cycles', 'tm', 'melting'],
    ksp: ['solubility product', 'sparingly'],
    kev: ['electron volt', 'bohr', 'photoelectric'],
    stp: ['22.4', '22.7', 'molar volume']
  };

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/[×·]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function expandQueryTokens(rawQuery) {
    var norm = normalizeText(rawQuery);
    if (!norm) return [];
    return norm.split(' ').filter(Boolean).map(function (tok) {
      var list = [tok];
      if (QUERY_ALIASES[tok]) {
        for (var i = 0; i < QUERY_ALIASES[tok].length; i++) {
          list.push(QUERY_ALIASES[tok][i]);
        }
      }
      return list;
    });
  }

  function matchesTokenGroups(haystack, tokenGroups) {
    if (!tokenGroups || tokenGroups.length === 0) return true;
    var normHay = normalizeText(haystack);
    for (var i = 0; i < tokenGroups.length; i++) {
      var variants = tokenGroups[i];
      var hit = false;
      for (var j = 0; j < variants.length; j++) {
        if (normHay.indexOf(variants[j]) !== -1) {
          hit = true;
          break;
        }
      }
      if (!hit) return false;
    }
    return true;
  }

  function evaluateCardFilter(cardMeta, itemTexts, state) {
    var subject = (state && state.subject) || 'all';
    var classLevel = (state && state.classLevel) || 'all';
    var query = (state && state.query) || '';

    if (subject !== 'all' && cardMeta.subject !== subject) {
      return {
        visibleCard: false,
        visibleItems: itemTexts.map(function () { return false; }),
        visibleCount: 0
      };
    }

    if (classLevel !== 'all') {
      var cardClasses = String(cardMeta.classLevels || cardMeta.classLevel || '').split(',');
      if (cardClasses.indexOf(classLevel) === -1) {
        return {
          visibleCard: false,
          visibleItems: itemTexts.map(function () { return false; }),
          visibleCount: 0
        };
      }
    }

    var tokenGroups = expandQueryTokens(query);
    if (tokenGroups.length === 0) {
      return {
        visibleCard: true,
        visibleItems: itemTexts.map(function () { return true; }),
        visibleCount: itemTexts.length
      };
    }

    var titleMatch = matchesTokenGroups(
      (cardMeta.title || '') + ' ' + (cardMeta.subtitle || '') + ' ' + (cardMeta.keywords || ''),
      tokenGroups
    );
    var visibleItems = [];
    var count = 0;

    for (var i = 0; i < itemTexts.length; i++) {
      var combined = (cardMeta.title || '') + ' ' + itemTexts[i];
      var itemMatch = titleMatch || matchesTokenGroups(combined, tokenGroups);
      visibleItems.push(itemMatch);
      if (itemMatch) count++;
    }

    return {
      visibleCard: count > 0,
      visibleItems: visibleItems,
      visibleCount: count
    };
  }

  function hasValidAuthToken(tokenValue) {
    if (!tokenValue || typeof tokenValue !== 'string') return false;
    var trimmed = tokenValue.trim();
    return trimmed !== '' && trimmed !== 'undefined' && trimmed !== 'null';
  }

  function sanitizeChapterId(chapterId) {
    var raw = String(chapterId || '').trim();
    return /^(phy|chem|math|bio)_[a-z0-9_]+$/.test(raw) ? raw : '';
  }

  function sanitizeTab(tab) {
    var raw = String(tab || '').trim();
    return ['read', 'notes', 'formulas', 'concept_map', 'practice'].indexOf(raw) !== -1 ? raw : '';
  }

  function buildChapterDashboardUrl(chapterId, tab) {
    var cleanId = sanitizeChapterId(chapterId);
    if (!cleanId) return '/dashboard-react/';
    var cleanTab = sanitizeTab(tab);
    var url = '/dashboard-react/?chapter=' + encodeURIComponent(cleanId);
    if (cleanTab) url += '&tab=' + encodeURIComponent(cleanTab);
    return url;
  }

  function buildLoginRedirectHref(chapterId, tab, mode) {
    var target = buildChapterDashboardUrl(chapterId, tab);
    var authMode = mode === 'login' ? 'login' : 'signup';
    return '/login?mode=' + authMode + '&redirect=' + encodeURIComponent(target);
  }

  return {
    QUERY_ALIASES: QUERY_ALIASES,
    normalizeText: normalizeText,
    expandQueryTokens: expandQueryTokens,
    matchesTokenGroups: matchesTokenGroups,
    evaluateCardFilter: evaluateCardFilter,
    hasValidAuthToken: hasValidAuthToken,
    sanitizeChapterId: sanitizeChapterId,
    sanitizeTab: sanitizeTab,
    buildChapterDashboardUrl: buildChapterDashboardUrl,
    buildLoginRedirectHref: buildLoginRedirectHref
  };
}));
