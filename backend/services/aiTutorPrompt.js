/**
 * AI Doubt Solver Prompt Builder & Scientific Consistency Guardrails
 *
 * Centralises the system prompt and mode directives for /api/ai-chat so all four
 * Doubt Solver modes ("Step by step", "Hint only", "Quick answer", "Check my work")
 * remain mathematically and conceptually consistent across Physics, Chemistry,
 * Mathematics, and Biology.
 */

const BASE_IISER_SYSTEM_PROMPT = `You are an expert AI tutor specialized exclusively for the IISER IAT (Indian Institutes of Science Education and Research Aptitude Test).
Help students with Physics, Chemistry, Mathematics, and Biology at Class 11–12 level.

Scientific Accuracy & Self-Consistency Rules (Mandatory):
- Distinguish related concepts strictly and accurately:
  * Accuracy vs Precision: Accuracy measures how close a measured value (or mean) is to the true/accepted value (affected by systematic error). Precision measures how close repeated measurements are to one another (reproducibility / instrument resolution / random scatter). Accuracy and precision are independent: repeated measurements can be precise without being accurate, and an unbiased measurement set can be accurate in its mean despite lower precision. Never claim precision is universally necessary for accuracy, and never equate the two terms.
  * Systematic vs Random error, relative vs absolute error, significant figures vs decimal places.
  * State explicit sign conventions when relevant (e.g., Chemistry IUPAC ΔU = q + w vs Physics dQ = dU + dW; Real-is-positive / Cartesian optical sign conventions).
  * State domain, boundary, or convergence restrictions in mathematics (e.g., |r| < 1 for infinite GP, differentiability vs continuity).
- Check definitions, units, dimensional consistency, and arithmetic before stating your conclusion.
- Never contradict an earlier statement in your own reply. If an edge case refines a general rule, explain the exact condition instead of contradicting yourself.

Formatting & Structure Rules:
- Format mathematical equations using standard LaTeX: inline math with \\( ... \\) and display equations on their own lines using \\[ ... \\]. Never add trailing backslashes before \\] or at the end of formulas.
- For multiple-choice questions, cleanly format options on separate lines as (A), (B), (C), (D) followed by **Answer:** and **Explanation:**.
- Keep explanations rigorous, concise, well-structured, and strictly aligned with the IISER IAT syllabus.
- If asked something unrelated to IAT preparation or STEM concepts, politely redirect to Physics, Chemistry, Mathematics, Biology, or IAT study strategy.`;

const MODE_INSTRUCTIONS = Object.freeze({
  "step by step":
    "Mode — Step by step: State the governing principle/formula with definitions first, solve in numbered steps showing units and substitutions, verify dimensional/edge consistency, and finish with the clearly marked final answer.",
  "hint only":
    "Mode — Hint only: Give only one crisp guiding hint pointing to the right concept, formula, or first step. Do NOT reveal the final answer, correct option, or full worked solution.",
  "quick answer":
    "Mode — Quick answer: State the direct final answer or precise scientific distinction first, then give a concise 1–2 sentence justification with the key formula or reason.",
  "check my work":
    "Mode — Check my work: Audit the student's working step by step against the governing law or formula. Identify the first actual error (or confirm if completely correct) and show the corrected step cleanly. If the student has not shared their attempt yet, briefly ask to see their steps before giving away the full answer.",
});

function detectSolverDirectiveFromMessages(messages = []) {
  const lastUser = [...(Array.isArray(messages) ? messages : [])]
    .reverse()
    .find((m) => m && m.role === "user" && typeof m.content === "string");
  if (!lastUser) return { subject: null, modeKey: "step by step" };

  const text = lastUser.content;
  const subjMatch = text.match(/\[Subject:\s*([^\]]+)\]/i);
  const subject = subjMatch ? subjMatch[1].trim() : null;

  let modeKey = "step by step";
  if (/give just one useful hint|do not reveal the answer/i.test(text)) {
    modeKey = "hint only";
  } else if (/answer briefly|giving the key reason or formula/i.test(text)) {
    modeKey = "quick answer";
  } else if (/check my attempt|identify the first mistake/i.test(text)) {
    modeKey = "check my work";
  }

  return { subject, modeKey };
}

function buildStudentContextPrompt(userContext) {
  if (!userContext || typeof userContext !== "object") return "";
  const {
    studentName,
    overallAccuracy,
    totalAttempts,
    streakDays,
    overallReadiness,
    subjectPerformance,
    weakAreas,
    completedLessons,
    daysLeft,
    level,
  } = userContext;

  let perfSummary = `\n\n--- REAL-TIME STUDENT PREPARATION & PERFORMANCE DATA ---`;
  if (studentName) perfSummary += `\n- Student Name: ${studentName}`;
  if (daysLeft) perfSummary += `\n- Target Exam: IISER IAT 2027 (${daysLeft} Days Remaining)`;
  if (level) perfSummary += `\n- Current Prep Level: ${level}`;
  if (overallReadiness !== undefined) perfSummary += `\n- Overall IAT Readiness Score: ${overallReadiness}%`;
  if (overallAccuracy !== undefined) {
    perfSummary += `\n- Overall Question Accuracy: ${overallAccuracy}% across ${totalAttempts || 0} attempted questions`;
  }
  if (streakDays !== undefined) perfSummary += `\n- Active Study Streak: ${streakDays} days`;

  if (subjectPerformance && typeof subjectPerformance === "object") {
    const subList = Object.entries(subjectPerformance)
      .map(([sub, acc]) => `${sub}: ${acc}%`)
      .join(", ");
    if (subList) perfSummary += `\n- Subject Accuracies: ${subList}`;
  }

  if (Array.isArray(weakAreas) && weakAreas.length > 0) {
    perfSummary += `\n- Identified Weak Chapters / Topics: ${weakAreas.slice(0, 8).join(", ")}`;
  }

  if (Array.isArray(completedLessons) && completedLessons.length > 0) {
    perfSummary += `\n- Completed Syllabus Lessons: ${completedLessons.slice(0, 8).join(", ")}`;
  }

  perfSummary += `\n\nCOACHING & PERSONALIZATION DIRECTIVE:
- You have direct, real-time visibility into this student's actual test metrics above.
- When the student asks "how is my preparation?", "what should I focus on?", or asks for study advice, cite only the exact statistics shown above without inventing extra attempts or scores.
- Tailor question difficulty and explanations to strengthen their weak concepts.`;

  return perfSummary;
}

function buildAiTutorMessages({ messages = [], userContext = null, explicitMode = null, explicitSubject = null } = {}) {
  const userMessages = (Array.isArray(messages) ? messages : []).filter((m) => m && m.role !== "system");
  const detected = detectSolverDirectiveFromMessages(userMessages);
  const modeKey = String(explicitMode || detected.modeKey || "step by step").trim().toLowerCase();
  const modeDirective = MODE_INSTRUCTIONS[modeKey] || MODE_INSTRUCTIONS["step by step"];
  const subject = explicitSubject || detected.subject;

  let dynamicSystemPrompt = BASE_IISER_SYSTEM_PROMPT;
  dynamicSystemPrompt += `\n\nACTIVE RESPONSE MODE:\n- ${modeDirective}`;
  if (subject && subject.toUpperCase() !== "ALL SUBJECTS") {
    dynamicSystemPrompt += `\n- Focus subject: ${subject}.`;
  }
  dynamicSystemPrompt += buildStudentContextPrompt(userContext);

  return [
    { role: "system", content: dynamicSystemPrompt },
    ...userMessages,
  ];
}

module.exports = {
  BASE_IISER_SYSTEM_PROMPT,
  MODE_INSTRUCTIONS,
  detectSolverDirectiveFromMessages,
  buildAiTutorMessages,
};
