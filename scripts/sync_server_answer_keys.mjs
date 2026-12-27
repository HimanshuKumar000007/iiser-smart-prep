/**
 * Synchronizes authoritative full-mock answer keys and chapter/topic metadata from
 * frontend/src/data/mockTests/iat_full_*.json into backend/data/mockPapersAnswerKey.json
 * so Railway (backend-only deploy without frontend/ directory) always grades full mocks
 * strictly against server-side answer keys.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const MOCK_TESTS_DIR = path.join(ROOT, "frontend/src/data/mockTests");
const OUT_PATH = path.join(ROOT, "backend/data/mockPapersAnswerKey.json");

function normalizeStem(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(/\$+/g, "")
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function buildServerAnswerKeyPayload() {
  const files = fs.readdirSync(MOCK_TESTS_DIR).filter((f) => /^iat_full_\d+\.json$/i.test(f)).sort();
  const papers = {};
  for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(path.join(MOCK_TESTS_DIR, file), "utf8"));
    const matchNum = file.match(/\d+/)[0];
    const testId = `IAT_FULL_${String(Number(matchNum)).padStart(2, "0")}`;
    const questions = Array.isArray(raw) ? raw : (raw.questions || []);
    const qMap = {};
    for (const q of questions) {
      if (!q || q.id === undefined || q.id === null) continue;
      const stemHash = crypto.createHash("sha256").update(normalizeStem(q.question)).digest("hex").slice(0, 16);
      qMap[String(q.id)] = {
        id: q.id,
        correct: q.correct,
        subject: q.subject || "General",
        chapterId: q.chapterId || "unknown_chapter",
        topicId: q.topicId || "unknown-topic",
        difficulty: q.difficulty || "Medium",
        questionVersion: q.questionVersion || raw.paperVersion || "v1",
        stemHash,
      };
    }
    papers[testId] = {
      testId,
      paperVersion: raw.paperVersion || "v1",
      duration: raw.duration || 180,
      questionCount: questions.length,
      totalMarks: raw.totalMarks || questions.length * 4,
      questions: qMap,
    };
  }
  return {
    generatedFrom: "frontend/src/data/mockTests/iat_full_*.json",
    paperCount: Object.keys(papers).length,
    papers,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const payload = buildServerAnswerKeyPayload();
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(`Synced backend/data/mockPapersAnswerKey.json: ${payload.paperCount} papers`);
}
