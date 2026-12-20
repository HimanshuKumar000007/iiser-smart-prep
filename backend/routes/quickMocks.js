const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET;

function authMiddleware(req, res, next) {
  if (req.method === "OPTIONS") {
    return next();
  }

  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Malformed token" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

const { createClient } = require("@supabase/supabase-js");
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function requirePro(req, res, next) {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized access" });
    }

    const { data: user, error } = await supabase
      .from("users")
      .select("plan, is_pro, plan_expiry")
      .eq("id", userId)
      .single();

    if (error || !user) {
      return res.status(403).json({
        success: false,
        code: "PRO_REQUIRED",
        message: "SmartPrep Pro subscription required."
      });
    }

    const plan = (user.plan || "").toUpperCase();
    const isProPlan = plan === "PRO" || plan === "MONTHLY" || plan === "SIX_MONTH" || plan === "ANNUAL";
    const isPro = user.is_pro === true || isProPlan;
    
    // Expiration check
    const now = new Date();
    const hasExpired = user.plan_expiry && new Date(user.plan_expiry).getTime() <= now.getTime();

    if (!isPro || hasExpired) {
      return res.status(403).json({
        success: false,
        code: "PRO_REQUIRED",
        message: "SmartPrep Pro subscription required."
      });
    }

    next();
  } catch (err) {
    console.error("requirePro middleware error in quickMocks:", err);
    return res.status(500).json({ error: "Internal server error during entitlement check" });
  }
}

// Load production compiled datasets
const crypto = require('crypto');
const quickMockCatalog = require('../data/quickMockCatalog.json');
const quickMockQuestions = require('../data/quickMockQuestions.json');
const learningCatalog = require('../data/learningCatalog.json');
const { isFreeQuick } = require('../services/starterAccess');
const { invalidateAttemptDataCache } = require('../services/attemptCache');

function getQuickMockMeta(chapterId) {
  const fromLearning = learningCatalog && learningCatalog[chapterId];
  if (fromLearning) {
    return {
      chapterTitle: fromLearning.chapterTitle || chapterId,
      subject: fromLearning.subject || null
    };
  }
  const allCatalogChapters = Object.values(quickMockCatalog || {}).flat();
  const fromCatalog = allCatalogChapters.find(c => c && c.chapterId === chapterId);
  if (fromCatalog) {
    return {
      chapterTitle: fromCatalog.chapterTitle || chapterId,
      subject: fromCatalog.subject || null
    };
  }
  return { chapterTitle: chapterId, subject: null };
}

// 1. GET /api/quick-mocks/catalog?subject=Physics
router.get('/api/quick-mocks/catalog', authMiddleware, async (req, res) => {
  try {
    const { subject } = req.query;
    if (!subject) {
      return res.status(400).json({ error: "Missing subject query parameter" });
    }

    const subKey = subject.toLowerCase();
    const validSubjects = ['physics', 'chemistry', 'biology', 'mathematics'];
    if (!validSubjects.includes(subKey)) {
      return res.status(400).json({ error: "Invalid subject. Must be one of Physics, Chemistry, Biology, or Mathematics" });
    }

    const chaptersList = quickMockCatalog[subKey] || [];
    const userId = req.user.id || req.user.userId;
    const statsByMockId = new Map();

    if (userId) {
      const { data: qmResults, error: qmErr } = await supabase
        .from('mock_results')
        .select('mock_id, score, correct, wrong, total_questions, created_at')
        .eq('user_id', userId)
        .like('mock_id', 'qm_%');

      if (!qmErr && Array.isArray(qmResults)) {
        for (const r of qmResults) {
          if (!r || !r.mock_id) continue;
          const prev = statsByMockId.get(r.mock_id);
          const score = Number(r.score) || 0;
          const correct = Number(r.correct) || 0;
          const total = Number(r.total_questions) || 16;
          if (!prev) {
            statsByMockId.set(r.mock_id, { attempts: 1, bestScore: score, bestCorrect: correct, bestTotal: total, lastAttemptAt: r.created_at || null });
          } else {
            prev.attempts += 1;
            if (score > prev.bestScore || (score === prev.bestScore && correct > prev.bestCorrect)) {
              prev.bestScore = score;
              prev.bestCorrect = correct;
              prev.bestTotal = total;
            }
          }
        }
      }
    }

    const enrichedChapters = chaptersList.map(ch => {
      let completedSets = 0;
      let chapterBestScore = null;
      let chapterBestCorrect = null;
      let chapterBestTotal = 16;

      const mocks = (ch.mocks || []).map(m => {
        const st = statsByMockId.get(m.id);
        if (st) {
          completedSets += 1;
          if (chapterBestScore === null || st.bestScore > chapterBestScore) {
            chapterBestScore = st.bestScore;
            chapterBestCorrect = st.bestCorrect;
            chapterBestTotal = st.bestTotal;
          }
          return { ...m, attempts: st.attempts, bestScore: st.bestScore, bestCorrect: st.bestCorrect, bestTotal: st.bestTotal, completed: true };
        }
        return { ...m, attempts: 0, completed: false };
      });

      const bestPct = chapterBestCorrect !== null && chapterBestTotal > 0
        ? Math.round((chapterBestCorrect / chapterBestTotal) * 100)
        : null;

      return {
        ...ch,
        mocks,
        completedSets,
        ...(chapterBestScore !== null ? { bestScore: chapterBestScore, bestCorrect: chapterBestCorrect, bestTotal: chapterBestTotal, bestPct } : {})
      };
    });

    res.json({
      success: true,
      subject,
      chapters: enrichedChapters
    });
  } catch (err) {
    console.error("GET /api/quick-mocks/catalog error:", err);
    res.status(500).json({ error: "Internal server error loading catalog" });
  }
});

function quickAccess(req, res, next) {
  return isFreeQuick(req.body?.quickMockId) ? next() : requirePro(req, res, next);
}

// 2. POST /api/quick-mock/session/start
router.post('/api/quick-mock/session/start', authMiddleware, quickAccess, async (req, res) => {
  try {
    const { quickMockId } = req.body;
    if (!quickMockId) {
      return res.status(400).json({ error: "Missing quickMockId parameter" });
    }

    const match = quickMockId.match(/^qm_([a-zA-Z0-9_]+)_(\d{2})$/);
    if (!match) {
      return res.status(400).json({ error: "Invalid quickMockId format. Must be qm_<chapterId>_<01-04>" });
    }

    const questionsList = quickMockQuestions[quickMockId];
    if (!questionsList) {
      return res.status(400).json({ error: "This Quick Mock variant is currently unavailable" });
    }

    if (questionsList.length !== 16) {
      return res.status(400).json({ error: "Quick mock dataset does not contain exactly 16 questions" });
    }

    // Dynamic sanitization of correct answer and explanation to block client leakage
    const sanitizedQuestions = questionsList.map(q => {
      const { correct, explanation, ...rest } = q;
      return rest;
    });

    res.json({
      success: true,
      quickMockId,
      questions: sanitizedQuestions
    });
  } catch (err) {
    console.error("POST /api/quick-mock/session/start error:", err);
    res.status(500).json({ error: "Internal server error starting session" });
  }
});

// 3. POST /api/quick-mock/session/submit
router.post('/api/quick-mock/session/submit', authMiddleware, quickAccess, async (req, res) => {
  try {
    const userId = req.user.id || req.user.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { quickMockId, answers, timeTaken, submissionId, questionTimes } = req.body;
    if (!quickMockId) {
      return res.status(400).json({ error: "Missing quickMockId parameter" });
    }
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ error: "Missing or invalid answers parameter" });
    }

    const match = quickMockId.match(/^qm_([a-zA-Z0-9_]+)_(\d{2})$/);
    if (!match) {
      return res.status(400).json({ error: "Invalid quickMockId format. Must be qm_<chapterId>_<01-04>" });
    }

    const chapterId = match[1];
    const chapterMeta = getQuickMockMeta(chapterId);

    const questionsList = quickMockQuestions[quickMockId];
    if (!questionsList) {
      return res.status(400).json({ error: "This Quick Mock variant is currently unavailable" });
    }

    if (questionsList.length !== 16) {
      return res.status(400).json({ error: "Quick mock dataset does not contain exactly 16 questions" });
    }

    const chapterSubject = chapterMeta.subject || questionsList[0]?.subject || "General";

    // Idempotency check when client retries with the same submissionId
    const parentId = submissionId || crypto.randomUUID();
    if (submissionId) {
      const { data: existingParent, error: parentErr } = await supabase
        .from("mock_results")
        .select("*")
        .eq("id", submissionId)
        .maybeSingle();

      if (parentErr) throw parentErr;

      if (existingParent) {
        if (existingParent.user_id !== userId || existingParent.mock_id !== quickMockId) {
          return res.status(409).json({ error: "This submission ID is already in use." });
        }
        const { data: existingAttempts } = await supabase
          .from("mock_question_attempts")
          .select("*")
          .eq("mock_result_id", existingParent.id)
          .order("question_order", { ascending: true });
        const attemptByQ = new Map((existingAttempts || []).map(a => [a.question_id, a]));
        const existingResults = questionsList.map(q => {
          const a = attemptByQ.get(q.id);
          const studentAnswer = a && a.selected_answer !== null && a.selected_answer !== undefined ? a.selected_answer : -1;
          const isSkipped = studentAnswer === -1;
          const isCorrect = !isSkipped && studentAnswer === q.correct;
          return {
            id: q.id,
            question: q.question,
            image: q.image || q.imageUrl || null,
            subject: q.subject || chapterSubject,
            difficulty: q.difficulty || "Medium",
            options: q.options,
            studentAnswer,
            correctAnswer: q.correct,
            explanation: q.explanation,
            isCorrect,
            isSkipped
          };
        });
        const answered = (existingParent.correct || 0) + (existingParent.wrong || 0);
        const existingAccuracy = answered > 0
          ? parseFloat((((existingParent.correct || 0) / answered) * 100).toFixed(2))
          : null;

        return res.json({
          success: true,
          mockResultId: existingParent.id,
          assessmentType: "QUICK_MOCK",
          quickMockId,
          chapterId,
          questionCount: 16,
          correct: existingParent.correct || 0,
          wrong: existingParent.wrong || 0,
          skipped: existingParent.skipped || 0,
          accuracy: existingAccuracy,
          timeTaken: existingParent.time_taken || 0,
          results: existingResults
        });
      }
    }

    // Map canonical questions by ID for strict lookup
    const canonicalMap = {};
    questionsList.forEach(q => {
      canonicalMap[q.id] = q;
    });

    const submittedAnswersMap = {};
    const submittedTimesMap = {};
    const seenQuestionIds = new Set();

    // Validate incoming answers payload parameters
    for (let i = 0; i < answers.length; i++) {
      const ans = answers[i];
      if (!ans || ans.questionId === undefined) {
        return res.status(400).json({ error: "Malformed answer element inside payload" });
      }

      // Reject foreign question IDs
      if (!canonicalMap[ans.questionId]) {
        continue;
      }

      // Detect duplicate question submissions
      if (seenQuestionIds.has(ans.questionId)) {
        continue;
      }
      seenQuestionIds.add(ans.questionId);

      submittedAnswersMap[ans.questionId] = ans.selectedAnswer;
      if (ans.timeTakenSeconds !== undefined && ans.timeTakenSeconds !== null) {
        submittedTimesMap[ans.questionId] = Math.max(0, Number(ans.timeTakenSeconds) || 0);
      }
    }

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    let summedQuestionTime = 0;
    const questionAttemptRows = [];

    const results = questionsList.map((q, idx) => {
      const studentAnswer = submittedAnswersMap[q.id] !== undefined ? submittedAnswersMap[q.id] : -1;
      const isSkipped = studentAnswer === -1 || studentAnswer === null || studentAnswer === undefined;
      const isCorrect = !isSkipped && studentAnswer === q.correct;

      if (isSkipped) {
        skippedCount++;
      } else if (isCorrect) {
        correctCount++;
      } else {
        wrongCount++;
      }

      const rawQTime = submittedTimesMap[q.id] !== undefined
        ? submittedTimesMap[q.id]
        : (questionTimes && questionTimes[q.id] !== undefined ? Number(questionTimes[q.id]) || 0 : 0);
      const qTime = Math.max(0, Math.round(rawQTime));
      summedQuestionTime += qTime;

      questionAttemptRows.push({
        mock_result_id: parentId,
        user_id: userId,
        mock_id: quickMockId,
        question_id: q.id,
        chapter_id: chapterId,
        topic_id: q.topicId || null,
        subject: q.subject || chapterSubject,
        difficulty: q.difficulty || "Medium",
        selected_answer: isSkipped ? null : studentAnswer,
        correct_answer: q.correct,
        is_correct: isCorrect,
        time_taken_seconds: qTime,
        estimated_time_seconds: 90,
        question_order: idx + 1
      });

      return {
        id: q.id,
        question: q.question,
        image: q.image || q.imageUrl || null,
        subject: q.subject || chapterSubject,
        difficulty: q.difficulty || "Medium",
        options: q.options,
        studentAnswer,
        correctAnswer: q.correct,
        explanation: q.explanation,
        isCorrect,
        isSkipped
      };
    });

    const resolvedTimeTaken = Math.max(0, Number(timeTaken) || summedQuestionTime || 0);
    const mockTitle = chapterMeta.chapterTitle && chapterMeta.chapterTitle !== chapterId
      ? `Quick Mock: ${chapterMeta.chapterTitle}`
      : quickMockId;

    const { error: insertParentErr } = await supabase
      .from("mock_results")
      .insert([{
        id: parentId,
        user_id: userId,
        mock_id: quickMockId,
        mock_title: mockTitle,
        score: correctCount,
        total_questions: questionsList.length,
        correct: correctCount,
        wrong: wrongCount,
        skipped: skippedCount,
        time_taken: resolvedTimeTaken,
        subject: chapterSubject,
        difficulty: "Mixed"
      }]);

    if (insertParentErr) throw insertParentErr;

    const { error: insertAttemptsErr } = await supabase
      .from("mock_question_attempts")
      .insert(questionAttemptRows);

    if (insertAttemptsErr) {
      await supabase.from("mock_results").delete().eq("id", parentId);
      throw insertAttemptsErr;
    }

    invalidateAttemptDataCache(userId);

    const totalAnswered = correctCount + wrongCount;
    // All skipped returns null accuracy
    const accuracy = totalAnswered > 0
      ? parseFloat(((correctCount / totalAnswered) * 100).toFixed(2))
      : null;

    res.json({
      success: true,
      mockResultId: parentId,
      assessmentType: "QUICK_MOCK",
      quickMockId,
      chapterId,
      questionCount: 16,
      correct: correctCount,
      wrong: wrongCount,
      skipped: skippedCount,
      accuracy,
      timeTaken: resolvedTimeTaken,
      results
    });
  } catch (err) {
    console.error("POST /api/quick-mock/session/submit error:", err);
    res.status(500).json({ error: "Internal server error submitting session" });
  }
});

module.exports = router;
