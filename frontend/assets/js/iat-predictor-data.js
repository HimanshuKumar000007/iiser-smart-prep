(function (root, factory) {
  root.IAT_ADMISSION_DATA = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const LAST_VERIFIED_DATE = '2026-12-11';

  const INSTITUTES = {
    Pune: {
      id: 'Pune',
      name: 'IISER Pune',
      short: 'Pune',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: '5-Year BS-MS Dual Degree; historically closes earliest among IISER campuses.'
    },
    Kolkata: {
      id: 'Kolkata',
      name: 'IISER Kolkata',
      short: 'Kolkata',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: '5-Year BS-MS Dual Degree plus separate-cutoff 5-Year BS-MS in Computational & Data Sciences (Math required).'
    },
    Mohali: {
      id: 'Mohali',
      name: 'IISER Mohali',
      short: 'Mohali',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: '5-Year BS-MS Dual Degree (also notes Geology and Environmental Sciences tracks on iiseradmission.in FAQs).'
    },
    Bhopal: {
      id: 'Bhopal',
      name: 'IISER Bhopal',
      short: 'Bhopal',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: 'Offers 5-Year BS-MS plus Math-mandatory 4-Year B.Tech (EECS, DSE, Chem) and 4-Year BS Economic Sciences.'
    },
    TVM: {
      id: 'TVM',
      name: 'IISER Thiruvananthapuram',
      short: 'TVM',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: '5-Year BS-MS Dual Degree; host coordinating institute for the IISER Admissions 2027 portal.'
    },
    Tirupati: {
      id: 'Tirupati',
      name: 'IISER Tirupati',
      short: 'Tirupati',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: 'Offers 5-Year BS-MS Dual Degree and Math-mandatory 4-Year BS in Economic & Statistical Sciences.'
    },
    Berhampur: {
      id: 'Berhampur',
      name: 'IISER Berhampur',
      short: 'Berhampur',
      isIISER: true,
      femaleQuota: false,
      officialPortal: 'https://www.iiseradmission.in/',
      summary: '5-Year BS-MS Dual Degree; typically remains open into the final counselling rounds.'
    },
    IISc: {
      id: 'IISc',
      name: 'IISc Bengaluru (Separate Portal)',
      short: 'IISc',
      isIISER: false,
      femaleQuota: true,
      officialPortal: 'https://admissions.iisc.ac.in/',
      cutoffSourceUrl: 'https://bs-ug.iisc.ac.in/admissions/previous-year-cutoff',
      summary: 'Not an IISER campus. Independent application on admissions.iisc.ac.in; Class 12 PCM mandatory.'
    },
    IITM: {
      id: 'IITM',
      name: 'IIT Madras (Separate Portal)',
      short: 'IITM',
      isIISER: false,
      femaleQuota: true,
      officialPortal: 'https://ugadmissions.iitm.ac.in/bsiat/',
      cutoffSourceUrl: 'https://ugadmissions.iitm.ac.in/bsiat/seatallotment/orcr.php',
      summary: 'Not an IISER campus. Offers 4-Year BS Medical Sciences & Engineering and 4-Year BS Chemistry via separate IITM allotment.'
    }
  };

  // Source provenance URLs
  const SRC_IISER_PORTAL = 'https://www.iiseradmission.in/closing-ranks';
  const SRC_IISER_FAQS = 'https://www.iiseradmission.in/faqs';
  const SRC_IISER_SEAT = 'https://www.iiseradmission.in/seat';
  const SRC_IISC_CUTOFF = 'https://bs-ug.iisc.ac.in/admissions/previous-year-cutoff';
  const SRC_IISC_PROCESS = 'https://bs-ug.iisc.ac.in/admissions/selection-process';
  const SRC_IITM_ORCR = 'https://ugadmissions.iitm.ac.in/bsiat/seatallotment/orcr.php';
  const SRC_IITM_BROCHURE = 'https://ugadmissions.iitm.ac.in/bsiat/pdf/SeatAllotmentBrochure_2026.pdf';

  function makeIISERRecord({
    year, instituteId, programmeId, programmeName, mathMandatory = false,
    category, round, closingRank, openingRank = null, rankType = 'overall',
    programmeClosedAfterRound = null, verificationStatus = 'reported_official_archive',
    notes = ''
  }) {
    return {
      id: `${year}-${instituteId}-${programmeId}-${category}-ALL-${round}`,
      year,
      instituteId,
      instituteName: INSTITUTES[instituteId].name,
      isIISER: true,
      programmeId,
      programmeName,
      mathMandatory,
      category,
      reservationSubtype: 'All Candidates',
      rankType,
      round,
      openingRank,
      closingRank,
      programmeClosedAfterRound,
      sourceUrl: SRC_IISER_PORTAL,
      verificationStatus,
      publicationDate: null,
      lastVerifiedDate: LAST_VERIFIED_DATE,
      notes
    };
  }

  const CLOSING_RANK_RECORDS = [];

  // =========================================================================
  // A. IISER 2026 HISTORICAL CLOSING RANKS (OVERALL / AIR IN ALL COLUMNS)
  // Per official IISER FAQ/Seat wording ("Overall category closing ranks")
  // =========================================================================
  const IISER_2026_R1_BSMS = [
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 263, EWS: 2128, OBC: 1524, SC: 5080, ST: 7353 },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 720, EWS: 5038, OBC: 3464, SC: 9065, ST: 15599 },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, GEN: 443, EWS: 3297, OBC: 2304, SC: 5540, ST: 20000 },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 1225, EWS: 5768, OBC: 5214, SC: 11775, ST: 18472 },
    { instituteId: 'Bhopal', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 1482, EWS: 6515, OBC: 5941, SC: 12646, ST: 19678 },
    { instituteId: 'Bhopal', programmeId: 'BS_ECON', programmeName: '4-Year BS in Economic Sciences', mathMandatory: true, GEN: 2241, EWS: 6327, OBC: 7542, SC: 16279, ST: 31870 },
    { instituteId: 'TVM', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 1795, EWS: 8305, OBC: 6449, SC: 14743, ST: 25272 },
    { instituteId: 'Tirupati', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 2122, EWS: 9111, OBC: 7443, SC: 15736, ST: 27191 },
    { instituteId: 'Tirupati', programmeId: 'BS_ECON_STAT', programmeName: '4-Year BS in Economic & Statistical Sciences', mathMandatory: true, GEN: 2498, EWS: null, OBC: null, SC: null, ST: null },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, GEN: 2474, EWS: 10214, OBC: 8531, SC: 16388, ST: 28693 }
  ];

  IISER_2026_R1_BSMS.forEach(row => {
    ['GEN', 'EWS', 'OBC', 'SC', 'ST'].forEach(cat => {
      CLOSING_RANK_RECORDS.push(makeIISERRecord({
        year: 2026,
        instituteId: row.instituteId,
        programmeId: row.programmeId,
        programmeName: row.programmeName,
        mathMandatory: row.mathMandatory,
        category: cat,
        round: 'Round 1',
        closingRank: row[cat],
        rankType: 'overall',
        verificationStatus: row[cat] === null ? 'unavailable_in_archive' : 'reported_official_archive',
        notes: '2026 Round 1 closing rank using Overall IAT rank (AIR) inside category columns.'
      }));
    });
  });

  // Additional verified 2026 multi-round progression records (Rounds 2-9)
  const IISER_2026_LATER_ROUNDS = [
    // Pune locked early after Round 3
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 2', val: 715 },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 3', val: 809, closedAfter: 3, note: 'IISER Pune closed early around Round 3 in 2026.' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 9 (Final)', val: null, closedAfter: 3, status: 'programme_closed_earlier', note: 'No new Round 9 seats; admissions closed after earlier rounds.' },

    // Kolkata BS-MS & CDS
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 2', val: 2038 },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 3', val: 2038 },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 4', val: 2184 },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'GEN', round: 'Round 2', val: 1199 },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'GEN', round: 'Round 4', val: 1316 },

    // Mohali BS-MS
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 2', val: 2469 },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 3', val: 2456 },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 4', val: 2606 },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 5', val: 2698 },

    // Bhopal BS-MS & B.Tech (Math Mandatory)
    { instituteId: 'Bhopal', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 2', val: 2854 },
    { instituteId: 'Bhopal', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 3', val: 3099 },
    { instituteId: 'Bhopal', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 4', val: 3240 },

    { instituteId: 'Bhopal', programmeId: 'BTECH_EECS', programmeName: '4-Year B.Tech in Electrical Engineering & Computer Science', mathMandatory: true, cat: 'GEN', round: 'Round 2', val: 2324 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_EECS', programmeName: '4-Year B.Tech in Electrical Engineering & Computer Science', mathMandatory: true, cat: 'GEN', round: 'Round 3', val: 2683 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_EECS', programmeName: '4-Year B.Tech in Electrical Engineering & Computer Science', mathMandatory: true, cat: 'GEN', round: 'Round 4', val: 2805 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_EECS', programmeName: '4-Year B.Tech in Electrical Engineering & Computer Science', mathMandatory: true, cat: 'EWS', round: 'Round 4', val: 6187 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_EECS', programmeName: '4-Year B.Tech in Electrical Engineering & Computer Science', mathMandatory: true, cat: 'SC', round: 'Round 4', val: 19397 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_EECS', programmeName: '4-Year B.Tech in Electrical Engineering & Computer Science', mathMandatory: true, cat: 'ST', round: 'Round 4', val: 43378 },

    { instituteId: 'Bhopal', programmeId: 'BTECH_DSE', programmeName: '4-Year B.Tech in Data Science & Engineering', mathMandatory: true, cat: 'GEN', round: 'Round 2', val: 2452 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_DSE', programmeName: '4-Year B.Tech in Data Science & Engineering', mathMandatory: true, cat: 'GEN', round: 'Round 3', val: 3047 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_DSE', programmeName: '4-Year B.Tech in Data Science & Engineering', mathMandatory: true, cat: 'GEN', round: 'Round 4', val: 3105 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_DSE', programmeName: '4-Year B.Tech in Data Science & Engineering', mathMandatory: true, cat: 'OBC', round: 'Round 4', val: 8581 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_DSE', programmeName: '4-Year B.Tech in Data Science & Engineering', mathMandatory: true, cat: 'SC', round: 'Round 4', val: 20213 },

    { instituteId: 'Bhopal', programmeId: 'BTECH_CHEM', programmeName: '4-Year B.Tech in Chemical Engineering', mathMandatory: true, cat: 'GEN', round: 'Round 2', val: 3497 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_CHEM', programmeName: '4-Year B.Tech in Chemical Engineering', mathMandatory: true, cat: 'GEN', round: 'Round 3', val: 4334 },
    { instituteId: 'Bhopal', programmeId: 'BTECH_CHEM', programmeName: '4-Year B.Tech in Chemical Engineering', mathMandatory: true, cat: 'GEN', round: 'Round 4', val: 4525 },

    // TVM & Tirupati
    { instituteId: 'TVM', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 2', val: 3158 },
    { instituteId: 'TVM', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 3', val: 3327 },
    { instituteId: 'TVM', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 4', val: 3591 },

    { instituteId: 'Tirupati', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 2', val: 3646 },
    { instituteId: 'Tirupati', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 3', val: 3879 },
    { instituteId: 'Tirupati', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 4', val: 4152 },
    { instituteId: 'Tirupati', programmeId: 'BS_ECON_STAT', programmeName: '4-Year BS in Economic & Statistical Sciences', mathMandatory: true, cat: 'GEN', round: 'Round 4', val: 4807 },
    { instituteId: 'Tirupati', programmeId: 'BS_ECON_STAT', programmeName: '4-Year BS in Economic & Statistical Sciences', mathMandatory: true, cat: 'GEN', round: 'Round 9 (Final)', val: 5605 },

    // Berhampur Rounds 6, 7 & Round 9 Final (all main categories overall AIR)
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 6', val: 4872 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 6', val: 15264 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 6', val: 14281 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 6', val: 24137 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 6', val: 44335 },

    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 7', val: 5084 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 7', val: 15364 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 7', val: 14366 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 7', val: 24321 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 7', val: 44624 },

    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 9 (Final)', val: 5433 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 9 (Final)', val: 15796 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 9 (Final)', val: 14671 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 9 (Final)', val: 24962 },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 9 (Final)', val: 45107 }
  ];

  IISER_2026_LATER_ROUNDS.forEach(r => {
    CLOSING_RANK_RECORDS.push(makeIISERRecord({
      year: 2026,
      instituteId: r.instituteId,
      programmeId: r.programmeId,
      programmeName: r.programmeName,
      mathMandatory: r.mathMandatory,
      category: r.cat,
      round: r.round,
      closingRank: r.val,
      rankType: 'overall',
      programmeClosedAfterRound: r.closedAfter || null,
      verificationStatus: r.status || 'reported_official_archive',
      notes: r.note || `2026 ${r.round} Overall IAT closing rank.`
    }));
  });

  // =========================================================================
  // B. IISER 2025 ARCHIVAL TRENDS (IMPORTANT: CATEGORY RANK LIST USED IN RESERVED COLS)
  // =========================================================================
  const IISER_2025_RECORDS = [
    // Pune Final (Round 9)
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 1', val: 355, rt: 'overall' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 9 (Final)', val: 1671, rt: 'overall' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 1', val: 404, rt: 'category' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 9 (Final)', val: 1101, rt: 'category' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 9 (Final)', val: 464, rt: 'category' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 9 (Final)', val: 563, rt: 'category' },
    { instituteId: 'Pune', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 9 (Final)', val: 214, rt: 'category' },

    // Kolkata Final
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 9 (Final)', val: 4758, rt: 'overall' },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 9 (Final)', val: 3516, rt: 'category' },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 9 (Final)', val: 1005, rt: 'category' },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 9 (Final)', val: 1129, rt: 'category' },
    { instituteId: 'Kolkata', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 9 (Final)', val: 675, rt: 'category' },

    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'GEN', round: 'Round 9 (Final)', val: 2745, rt: 'overall' },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'OBC', round: 'Round 9 (Final)', val: 1268, rt: 'category' },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'EWS', round: 'Round 9 (Final)', val: 426, rt: 'category' },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'SC', round: 'Round 9 (Final)', val: 566, rt: 'category' },
    { instituteId: 'Kolkata', programmeId: 'BSMS_CDS', programmeName: '5-Year BS-MS in Computational & Data Sciences', mathMandatory: true, cat: 'ST', round: 'Round 9 (Final)', val: 217, rt: 'category' },

    // Mohali Final
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 9 (Final)', val: 4939, rt: 'overall' },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 9 (Final)', val: 3680, rt: 'category' },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 9 (Final)', val: 1114, rt: 'category' },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 9 (Final)', val: 1186, rt: 'category' },
    { instituteId: 'Mohali', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 9 (Final)', val: 557, rt: 'category' },

    // Berhampur R1 + Final + PwD
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 1', val: 3299, rt: 'overall' },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'OBC', round: 'Round 1', val: 2080, rt: 'category' },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'EWS', round: 'Round 1', val: 767, rt: 'category' },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'SC', round: 'Round 1', val: 856, rt: 'category' },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'ST', round: 'Round 1', val: 409, rt: 'category' },
    { instituteId: 'Berhampur', programmeId: 'BSMS', programmeName: '5-Year BS-MS Dual Degree', mathMandatory: false, cat: 'GEN', round: 'Round 9 (Final)', val: 8769, rt: 'overall' }
  ];

  IISER_2025_RECORDS.forEach(r => {
    CLOSING_RANK_RECORDS.push(makeIISERRecord({
      year: 2025,
      instituteId: r.instituteId,
      programmeId: r.programmeId,
      programmeName: r.programmeName,
      mathMandatory: r.mathMandatory,
      category: r.cat,
      round: r.round,
      closingRank: r.val,
      rankType: r.rt,
      verificationStatus: 'reported_official_archive',
      notes: r.rt === 'category'
        ? '2025 archived cutoff reported as Category Rank for reserved categories (do not compare with Overall AIR).'
        : '2025 archived cutoff (Overall AIR).'
    }));
  });

  // =========================================================================
  // C. OFFICIAL VERIFIED PARTNER INSTITUTIONS (SEPARATE APPLICATIONS & PORTALS)
  // Directly retrieved from official IISc & IITM admission portals (Dec 11, 2026)
  // =========================================================================
  function addIIScYear(year, pubDate, roundName, entries) {
    entries.forEach(e => {
      CLOSING_RANK_RECORDS.push({
        id: `${year}-IISc-BS_RESEARCH-${e.cat}-${e.subtype}-${roundName}`,
        year,
        instituteId: 'IISc',
        instituteName: INSTITUTES.IISc.name,
        isIISER: false,
        programmeId: 'BS_RESEARCH',
        programmeName: '4-Year Bachelor of Science (Research)',
        mathMandatory: true,
        category: e.cat,
        reservationSubtype: e.subtype,
        rankType: e.rt,
        round: roundName,
        openingRank: null,
        closingRank: e.val,
        programmeClosedAfterRound: null,
        sourceUrl: SRC_IISC_CUTOFF,
        verificationStatus: 'official_portal_verified',
        publicationDate: pubDate,
        lastVerifiedDate: LAST_VERIFIED_DATE,
        notes: 'Separate application on admissions.iisc.ac.in; Class 12 PCM (>=60% / pass for SC/ST) mandatory.'
      });
    });
  }

  // Official IISc 2026-27 (Round 2 announced 09 July 2026)
  addIIScYear(2026, '2026-07-09', 'Round 2 (09 Jul 2026)', [
    { cat: 'GEN', subtype: 'Gender-Neutral', rt: 'overall', val: 54 },
    { cat: 'GEN', subtype: 'Female-Only', rt: 'overall', val: 253 },
    { cat: 'EWS', subtype: 'Gender-Neutral', rt: 'category', val: 46 },
    { cat: 'EWS', subtype: 'Female-Only', rt: 'category', val: 161 },
    { cat: 'OBC', subtype: 'Gender-Neutral', rt: 'category', val: 56 },
    { cat: 'OBC', subtype: 'Female-Only', rt: 'category', val: 67 },
    { cat: 'SC', subtype: 'Gender-Neutral', rt: 'category', val: 93 },
    { cat: 'SC', subtype: 'Female-Only', rt: 'category', val: 231 },
    { cat: 'ST', subtype: 'Gender-Neutral', rt: 'category', val: 55 },
    { cat: 'ST', subtype: 'Female-Only', rt: 'category', val: 175 },
    { cat: 'GEN_PWD', subtype: 'All Candidates', rt: 'overall', val: 14780 },
    { cat: 'KM', subtype: 'All Candidates', rt: 'overall', val: 60 }
  ]);

  // Official IISc 2025-26
  addIIScYear(2025, null, '2025-26 Final Published', [
    { cat: 'GEN', subtype: 'Gender-Neutral', rt: 'overall', val: 43 },
    { cat: 'GEN', subtype: 'Female-Only', rt: 'overall', val: 141 },
    { cat: 'EWS', subtype: 'Gender-Neutral', rt: 'category', val: 15 },
    { cat: 'EWS', subtype: 'Female-Only', rt: 'category', val: 58 },
    { cat: 'OBC', subtype: 'Gender-Neutral', rt: 'category', val: 47 },
    { cat: 'OBC', subtype: 'Female-Only', rt: 'category', val: 116 },
    { cat: 'SC', subtype: 'Gender-Neutral', rt: 'category', val: 33 },
    { cat: 'SC', subtype: 'Female-Only', rt: 'category', val: 146 },
    { cat: 'ST', subtype: 'Gender-Neutral', rt: 'category', val: 57 },
    { cat: 'ST', subtype: 'Female-Only', rt: 'category', val: 153 },
    { cat: 'GEN_PWD', subtype: 'All Candidates', rt: 'overall', val: 7063 },
    { cat: 'KM', subtype: 'All Candidates', rt: 'overall', val: 45 }
  ]);

  // Official IISc 2024-25
  addIIScYear(2024, null, '2024-25 Published', [
    { cat: 'GEN', subtype: 'Gender-Neutral', rt: 'overall', val: 38 },
    { cat: 'GEN', subtype: 'Female-Only', rt: 'overall', val: 94 },
    { cat: 'EWS', subtype: 'Gender-Neutral', rt: 'category', val: 13 },
    { cat: 'EWS', subtype: 'Female-Only', rt: 'category', val: 32 },
    { cat: 'OBC', subtype: 'Gender-Neutral', rt: 'category', val: 35 },
    { cat: 'OBC', subtype: 'Female-Only', rt: 'category', val: 56 },
    { cat: 'SC', subtype: 'Gender-Neutral', rt: 'category', val: 30 },
    { cat: 'SC', subtype: 'Female-Only', rt: 'category', val: 61 },
    { cat: 'ST', subtype: 'Gender-Neutral', rt: 'category', val: 46 },
    { cat: 'ST', subtype: 'Female-Only', rt: 'category', val: 69 },
    { cat: 'GEN_PWD', subtype: 'All Candidates', rt: 'overall', val: 20 },
    { cat: 'KM', subtype: 'All Candidates', rt: 'overall', val: 4 }
  ]);

  // Official IIT Madras 2026 Final Round (Round 8) Opening & Closing Ranks (ugadmissions.iitm.ac.in/bsiat/seatallotment/orcr.php)
  const IITM_2026_R8 = [
    // BS Medical Sciences & Engineering
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'GEN', subtype: 'Gender-Neutral', rt: 'overall', open: 34, close: 387 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'GEN', subtype: 'Female-Only', rt: 'overall', open: 155, close: 200 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'EWS', subtype: 'Gender-Neutral', rt: 'category', open: 114, close: 228 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'EWS', subtype: 'Female-Only', rt: 'category', open: 34, close: 34 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'OBC', subtype: 'Gender-Neutral', rt: 'category', open: 65, close: 193 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'OBC', subtype: 'Female-Only', rt: 'category', open: 76, close: 105 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'SC', subtype: 'Gender-Neutral', rt: 'category', open: 109, close: 203 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'SC', subtype: 'Female-Only', rt: 'category', open: 231, close: 231 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'ST', subtype: 'Gender-Neutral', rt: 'category', open: 32, close: 118 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'GEN_PWD', subtype: 'Gender-Neutral', rt: 'common_or_category_pwd', open: 7532, close: 7532 },
    { programmeId: 'IITM_MSE', programmeName: 'B.S. in Medical Sciences & Engineering (4 Years)', cat: 'OBC_PWD', subtype: 'Gender-Neutral', rt: 'common_or_category_pwd', open: 20341, close: 20341 },

    // BS Chemistry (4 Years)
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'GEN', subtype: 'Gender-Neutral', rt: 'overall', open: 89, close: 1390 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'GEN', subtype: 'Female-Only', rt: 'overall', open: 547, close: 1334 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'EWS', subtype: 'Gender-Neutral', rt: 'category', open: 223, close: 292 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'EWS', subtype: 'Female-Only', rt: 'category', open: 334, close: 334 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'OBC', subtype: 'Gender-Neutral', rt: 'category', open: 295, close: 561 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'OBC', subtype: 'Female-Only', rt: 'category', open: 279, close: 544 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'SC', subtype: 'Gender-Neutral', rt: 'category', open: 200, close: 458 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'SC', subtype: 'Female-Only', rt: 'category', open: 333, close: 333 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'ST', subtype: 'Gender-Neutral', rt: 'category', open: 149, close: 354 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'ST', subtype: 'Female-Only', rt: 'category', open: 284, close: 284 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'GEN_PWD', subtype: 'Gender-Neutral', rt: 'common_or_category_pwd', open: 19773, close: 19773 },
    { programmeId: 'IITM_CHEM', programmeName: 'B.S. in Chemistry (4 Years)', cat: 'OBC_PWD', subtype: 'Gender-Neutral', rt: 'common_or_category_pwd', open: 22746, close: 22746 }
  ];

  IITM_2026_R8.forEach(r => {
    CLOSING_RANK_RECORDS.push({
      id: `2026-IITM-${r.programmeId}-${r.cat}-${r.subtype}-R8`,
      year: 2026,
      instituteId: 'IITM',
      instituteName: INSTITUTES.IITM.name,
      isIISER: false,
      programmeId: r.programmeId,
      programmeName: r.programmeName,
      mathMandatory: true,
      category: r.cat,
      reservationSubtype: r.subtype,
      rankType: r.rt,
      round: 'Final Round (Round 8)',
      openingRank: r.open,
      closingRank: r.close,
      programmeClosedAfterRound: null,
      sourceUrl: SRC_IITM_ORCR,
      verificationStatus: 'official_portal_verified',
      publicationDate: null,
      lastVerifiedDate: LAST_VERIFIED_DATE,
      notes: 'Separate IIT Madras BS allotment (not an IISER BS-MS programme); Math required per brochure rules, PwD falls back to CRL/Category rank if separate PwD list absent.'
    });
  });

  // =========================================================================
  // D. ILLUSTRATIVE SCORE-TO-RANK SCENARIOS (PUBLICLY REPORTED, NOT OFFICIAL JAC DATA)
  // IISER does NOT publish official Marks-vs-Rank tables.
  // Models separated by year; monotonic non-increasing ranges only within [100, 240].
  // Below 100 marks ([-60, 99]): explicitly returns insufficient paired observations.
  // =========================================================================
  const MARKS_TO_RANK_SCENARIOS = {
    '2026': {
      key: '2026',
      label: '2026 Reference Curve (Publicly Reported Bands)',
      isOfficial: false,
      rankType: 'overall',
      provenance: 'Publicly compiled student score reports & coaching disclosures for IAT 2026 (unverified, not official IISER data; exact underlying sample size unpublished).',
      supportedMin: 100,
      supportedMax: 240,
      modelMethod: 'Piecewise monotonic log-linear band interpolation across public anchor intervals; no random jitter and no synthetic +/-8% confidence intervals.',
      anchors: [
        { marks: 240, lowRank: 1, highRank: 10 },
        { marks: 220, lowRank: 8, highRank: 30 },
        { marks: 200, lowRank: 35, highRank: 100 },
        { marks: 180, lowRank: 150, highRank: 380 },
        { marks: 170, lowRank: 380, highRank: 850 },
        { marks: 160, lowRank: 1100, highRank: 1600 },
        { marks: 150, lowRank: 1600, highRank: 2300 },
        { marks: 140, lowRank: 3200, highRank: 4200 },
        { marks: 130, lowRank: 5200, highRank: 6800 },
        { marks: 120, lowRank: 7500, highRank: 8800 },
        { marks: 110, lowRank: 11000, highRank: 13500 },
        { marks: 100, lowRank: 15000, highRank: 18500 }
      ]
    },
    '2025': {
      key: '2025',
      label: '2025 Post-Surge Scenario (Publicly Reported Bands)',
      isOfficial: false,
      rankType: 'overall',
      provenance: 'Publicly reported IAT 2025 score-vs-rank clusters reflecting increased test-taker volume (unverified, not official IISER data).',
      supportedMin: 100,
      supportedMax: 240,
      modelMethod: 'Piecewise monotonic log-linear band interpolation separated cleanly from 2024 and 2026 cycles.',
      anchors: [
        { marks: 240, lowRank: 1, highRank: 10 },
        { marks: 220, lowRank: 5, highRank: 25 },
        { marks: 200, lowRank: 25, highRank: 100 },
        { marks: 180, lowRank: 250, highRank: 600 },
        { marks: 160, lowRank: 1300, highRank: 2100 },
        { marks: 150, lowRank: 2400, highRank: 3400 },
        { marks: 140, lowRank: 3800, highRank: 5200 },
        { marks: 130, lowRank: 6000, highRank: 8500 },
        { marks: 120, lowRank: 9500, highRank: 13000 },
        { marks: 110, lowRank: 14000, highRank: 19500 },
        { marks: 100, lowRank: 21000, highRank: 28000 }
      ]
    },
    '2024': {
      key: '2024',
      label: '2024 Pre-Surge Historical Baseline (Publicly Reported)',
      isOfficial: false,
      rankType: 'overall',
      provenance: 'Publicly reported 2024 pre-surge baseline bands (unverified; prior to higher registration volume and separate channel changes).',
      supportedMin: 100,
      supportedMax: 240,
      modelMethod: 'Separate historical comparison curve to illustrate why paper difficulty & applicant counts shift marks-to-rank outcomes.',
      anchors: [
        { marks: 240, lowRank: 1, highRank: 5 },
        { marks: 210, lowRank: 10, highRank: 45 },
        { marks: 180, lowRank: 60, highRank: 220 },
        { marks: 160, lowRank: 280, highRank: 650 },
        { marks: 140, lowRank: 900, highRank: 1700 },
        { marks: 125, lowRank: 1800, highRank: 3200 },
        { marks: 110, lowRank: 3200, highRank: 5200 },
        { marks: 100, lowRank: 5000, highRank: 7500 }
      ]
    }
  };

  // Verified seat-matrix summary without mixing unverified per-campus approximations
  const SEAT_MATRIX_SUMMARY = {
    totalIISERSeatsPublished: 2343,
    sourceUrl: SRC_IISER_SEAT,
    note: 'Total 2,343 seats across all 7 IISERs (inclusive of BS-MS, BS, B.Tech, and supernumerary categories) cited on the official portal; per-campus 2027 distribution is marked "To be updated shortly" on iiseradmission.in/seat.',
    iiscVerified2026Intake: {
      total: 125,
      genderNeutral: 100,
      femaleSupernumerary20Pct: 20,
      foreignOci: 5,
      sourceUrl: SRC_IISC_PROCESS
    },
    reservationNorms: [
      { category: 'GEN-EWS', share: '10%' },
      { category: 'OBC-NCL', share: '27%' },
      { category: 'SC', share: '15%' },
      { category: 'ST', share: '7.5%' },
      { category: 'PwD', share: '5% horizontal within category' }
    ]
  };

  return {
    LAST_VERIFIED_DATE,
    SOURCES: {
      SRC_IISER_PORTAL,
      SRC_IISER_FAQS,
      SRC_IISER_SEAT,
      SRC_IISC_CUTOFF,
      SRC_IISC_PROCESS,
      SRC_IITM_ORCR,
      SRC_IITM_BROCHURE
    },
    INSTITUTES,
    CLOSING_RANK_RECORDS,
    MARKS_TO_RANK_SCENARIOS,
    SEAT_MATRIX_SUMMARY
  };
});
