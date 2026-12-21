const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const { resolveActionState } = require('../services/actionCompletionResolver');
const { buildStudentActionPlan } = require('../services/studentActionOrchestrator');
const { presentStudyCoach } = require('../services/studyCoachPresenter');

test('Phase 3.1 orchestrator excludes completed chapter from activeLessons and never emits 100% Complete prompt', () => {
  const plan = buildStudentActionPlan({
    activeLessons: [
      { chapterId: 'math_sets', progress: 100, lastOpened: 1700000000000 },
      { chapterId: 'phy_units', progress: 50, lastOpened: 1700000001000 },
    ],
    completedChapterIds: ['math_sets'],
    evidence: {
      quizAttempts: [],
      mockResults: [],
      lessonSessions: [
        { chapter_id: 'math_sets', status: 'completed', scroll_progress: 100, started_at: '2026-12-21T08:00:00Z' },
        { chapter_id: 'phy_units', status: 'in_progress', scroll_progress: 50, started_at: '2026-12-21T09:00:00Z' },
      ],
      revisions: [],
    },
  });

  assert.equal(plan.primaryAction.chapterId, 'phy_units');
  assert.equal(plan.primaryAction.type, 'RESUME_ACTIVE_LESSON');
  assert.ok(!plan.primaryAction.description.includes('100% through this lesson'));
  assert.ok(plan.dailyMissions.every(a => !(a.chapterId === 'math_sets' && a.type === 'RESUME_ACTIVE_LESSON')));
});

test('Phase 3.1 orchestrator turns 100% uncompleted session into honest quiz check, never "Complete it to unlock"', () => {
  const plan = buildStudentActionPlan({
    activeLessons: [{ chapterId: 'math_sets', progress: 100, lastOpened: 1700000000000 }],
    completedChapterIds: [],
    evidence: {
      quizAttempts: [],
      mockResults: [],
      lessonSessions: [{ chapter_id: 'math_sets', status: 'viewed_to_end', scroll_progress: 100, started_at: '2026-12-21T08:00:00Z' }],
      revisions: [],
    },
  });

  assert.equal(plan.primaryAction.type, 'COMPLETE_PENDING_QUIZ');
  assert.equal(plan.primaryAction.ctaLabel, 'Take chapter quiz');
  assert.ok(!plan.primaryAction.description.includes('Complete it to unlock'));
});

test('Phase 3.1 actionCompletionResolver treats completedChapterIds as COMPLETED even without session status', () => {
  const state = resolveActionState(
    { id: 'active-lesson::math_sets::123', type: 'RESUME_ACTIVE_LESSON', chapterId: 'math_sets' },
    { lessonSessions: [{ chapter_id: 'math_sets', status: 'viewed_to_end', scroll_progress: 100 }], completedChapterIds: ['math_sets'] },
  );
  assert.equal(state, 'COMPLETED');
});

test('Phase 3.1 studyCoachPresenter drops COMPLETED actions and never leaks raw chapterId', () => {
  const presented = presentStudyCoach({
    actionPlan: {
      primaryAction: { id: 'a1', type: 'RESUME_ACTIVE_LESSON', state: 'COMPLETED', chapterId: 'math_sets', title: 'Resume: Sets' },
      secondaryActions: [
        { id: 'a2', type: 'COMPLETE_PENDING_QUIZ', state: 'AVAILABLE', chapterId: 'math_sets', chapterTitle: 'Sets, Relations and Functions', subject: 'Mathematics', title: 'Check understanding', description: 'Short quiz', ctaLabel: 'Take chapter quiz' },
      ],
    },
    quizAttempts: [{ chapter_id: 'x', completed_at: '2026-12-21T08:00:00Z' }, { chapter_id: 'x', completed_at: '2026-12-21T08:10:00Z' }, { chapter_id: 'x', completed_at: '2026-12-21T08:20:00Z' }, { chapter_id: 'x', completed_at: '2026-12-21T08:30:00Z' }, { chapter_id: 'x', completed_at: '2026-12-21T08:40:00Z' }],
  });
  assert.equal(presented.plan.actions.length, 1);
  assert.equal(presented.plan.actions[0].id, 'a2');
  assert.ok(!presented.coachSummary.message.includes('math_sets'));
});

test('Phase 3.1 backend HTTP lifecycle: idempotent completion, no downgrade, no fake attempts, free/Pro gate', async () => {
  const jwt = require('jsonwebtoken');
  const stubPort = 5198;
  const apiPort = 5199;
  const secret = 'phase31-test-jwt-secret';
  const freeUserId = '00000000-0000-0000-0000-000000000311';
  const token = jwt.sign({ userId: freeUserId, id: freeUserId, email: 'phase31@test.local' }, secret);

  // Spin up an in-memory Supabase-compatible REST server inside this test process
  const http = require('node:http');
  const tables = {
    users: [{ id: freeUserId, name: 'Phase31 Student', email: 'phase31@test.local' }],
    student_lesson_sessions: [],
    mock_results: [],
    mock_question_attempts: [],
    chapter_quiz_attempts: [],
    chapter_quiz_question_attempts: [],
    student_revisions: [],
    subscriptions: [],
  };

  function filterRows(rows, params) {
    return rows.filter(row => {
      for (const [k, v] of params.entries()) {
        if (['select', 'order', 'on_conflict', 'limit'].includes(k)) continue;
        if (v.startsWith('eq.')) {
          if (String(row[k]) !== v.slice(3)) return false;
        }
      }
      return true;
    });
  }

  const stub = http.createServer((req, res) => {
    const url = new URL(req.url, `http://127.0.0.1:${stubPort}`);
    const table = url.pathname.replace(/^\/rest\/v1\//, '');
    const rows = tables[table] || [];
    let body = '';
    req.on('data', c => { body += c; });
    req.on('end', () => {
      const accept = req.headers.accept || '';
      const prefer = req.headers.prefer || '';
      const isSingle = accept.includes('vnd.pgrst.object');

      if (req.method === 'GET') {
        const matched = filterRows(rows, url.searchParams);
        res.setHeader('Content-Type', 'application/json');
        if (isSingle) {
          if (!matched.length) {
            res.statusCode = 406;
            return res.end(JSON.stringify({ code: 'PGRST116', message: 'No rows' }));
          }
          return res.end(JSON.stringify(matched[0]));
        }
        return res.end(JSON.stringify(matched));
      }

      if (req.method === 'POST') {
        const parsed = body ? JSON.parse(body) : [];
        const list = Array.isArray(parsed) ? parsed : [parsed];
        const onConflict = url.searchParams.get('on_conflict');
        const out = [];
        for (const item of list) {
          if (onConflict && prefer.includes('merge-duplicates')) {
            const keys = onConflict.split(',');
            const existing = rows.find(r => keys.every(k => String(r[k]) === String(item[k])));
            if (existing) {
              Object.assign(existing, item);
              out.push(existing);
              continue;
            }
          }
          if (table === 'mock_results' && item.mock_id?.startsWith('lesson_')) {
            const dup = rows.find(r => r.user_id === item.user_id && r.mock_id === item.mock_id);
            if (dup) {
              res.statusCode = 409;
              res.setHeader('Content-Type', 'application/json');
              return res.end(JSON.stringify({ code: '23505', message: 'duplicate key value' }));
            }
          }
          const created = { id: `row_${rows.length + 1}`, created_at: new Date().toISOString(), ...item };
          rows.push(created);
          out.push(created);
        }
        tables[table] = rows;
        res.statusCode = 201;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify(out));
      }

      if (req.method === 'PATCH') {
        const patch = body ? JSON.parse(body) : {};
        const matched = filterRows(rows, url.searchParams);
        matched.forEach(r => Object.assign(r, patch));
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify(matched));
      }

      if (req.method === 'DELETE') {
        const keep = rows.filter(r => !filterRows([r], url.searchParams).length);
        tables[table] = keep;
        res.statusCode = 204;
        return res.end();
      }

      res.statusCode = 404;
      res.end('{}');
    });
  });

  await new Promise(resolve => stub.listen(stubPort, '127.0.0.1', resolve));

  const serverPath = path.join(__dirname, '..', 'server.js');
  const child = spawn(process.execPath, [serverPath], {
    env: {
      ...process.env,
      PORT: String(apiPort),
      JWT_SECRET: secret,
      SUPABASE_URL: `http://127.0.0.1:${stubPort}`,
      SUPABASE_SERVICE_ROLE_KEY: 'stub-service-key',
      SUPABASE_SERVICE_KEY: 'stub-service-key',
      RAZORPAY_KEY_ID: 'rzp_test_stub',
      RAZORPAY_KEY_SECRET: 'rzp_secret_stub',
      NODE_ENV: 'test',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let childErr = '';
  child.stderr.on('data', d => { childErr += d.toString(); });

  try {
    await new Promise((resolve, reject) => {
      const deadline = Date.now() + 10000;
      const poll = async () => {
        try {
          const r = await fetch(`http://127.0.0.1:${apiPort}/health`);
          if (r.ok) return resolve();
        } catch {}
        if (Date.now() > deadline) return reject(new Error(`API failed to start: ${childErr}`));
        setTimeout(poll, 120);
      };
      poll();
    });

    const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
    const base = `http://127.0.0.1:${apiPort}`;

    // 1. Pro lesson stays blocked for free account
    const lockedRes = await fetch(`${base}/api/lesson/session/complete`, {
      method: 'POST', headers, body: JSON.stringify({ chapterId: 'phy_rotation', subject: 'Physics', completed: true }),
    });
    assert.equal(lockedRes.status, 403);

    // 2. Concurrent duplicate completion on math_sets is idempotent (exactly 1 mock_results row, time_taken: 0)
    const [c1, c2] = await Promise.all([
      fetch(`${base}/api/lesson/session/complete`, { method: 'POST', headers, body: JSON.stringify({ chapterId: 'math_sets', subject: 'Mathematics', completed: true, scrollProgress: 100 }) }),
      fetch(`${base}/api/lesson/session/complete`, { method: 'POST', headers, body: JSON.stringify({ chapterId: 'math_sets', subject: 'Mathematics', completed: true, scrollProgress: 100 }) }),
    ]);
    assert.equal(c1.status, 200);
    assert.equal(c2.status, 200);
    assert.equal(tables.mock_results.filter(r => r.mock_id === 'lesson_math_sets').length, 1);
    assert.equal(tables.mock_results[0].time_taken, 0);

    // 3. Reopening completed lesson never downgrades status back to started
    const reopen = await fetch(`${base}/api/lesson/session`, {
      method: 'POST', headers, body: JSON.stringify({ chapterId: 'math_sets', subject: 'Mathematics', scrollProgress: 10, status: 'started' }),
    });
    assert.equal(reopen.status, 200);
    const reopenBody = await reopen.json();
    assert.equal(reopenBody.session.status, 'completed');
    assert.equal(reopenBody.session.scroll_progress, 100);

    // 4. Dashboard summary counts 1 lesson, 1 streak day, 0 mocks, 0 pyqs, 0 study time
    const sum = await (await fetch(`${base}/api/dashboard-summary`, { headers })).json();
    assert.equal(sum.completed_lessons.length, 1);
    assert.equal(sum.completed_lessons[0], 'lesson_math_sets');
    assert.equal(sum.total_attempts, 0);
    assert.equal(sum.pyq_attempts, 0);
    assert.equal(sum.total_study_time, 0);
    assert.equal(sum.streak_days, 1);

    // 5. Action plan never emits RESUME_ACTIVE_LESSON for math_sets
    const plan = await (await fetch(`${base}/api/student/action-plan`, { headers })).json();
    assert.ok(![plan.primaryAction, ...plan.dailyMissions, ...plan.secondaryActions].some(a => a && a.chapterId === 'math_sets' && a.type === 'RESUME_ACTIVE_LESSON'));

    // 6. Legacy mock_results row with viewed_to_end session cannot downgrade or show up as active
    tables.student_lesson_sessions = [{ user_id: freeUserId, chapter_id: 'math_sets', subject: 'Mathematics', status: 'viewed_to_end', scroll_progress: 100, last_active_at: new Date().toISOString() }];
    const patchRes = await fetch(`${base}/api/lesson/session/progress`, {
      method: 'PATCH', headers, body: JSON.stringify({ chapterId: 'math_sets', scrollProgress: 50 }),
    });
    assert.equal(patchRes.status, 200);
    assert.equal(tables.student_lesson_sessions[0].status, 'completed');
    assert.equal(tables.student_lesson_sessions[0].scroll_progress, 100);

    // 7. Second lesson completion on the same day keeps streak_days === 1
    const cPhy = await fetch(`${base}/api/lesson/session/complete`, { method: 'POST', headers, body: JSON.stringify({ chapterId: 'phy_units', subject: 'Physics', completed: true, scrollProgress: 100 }) });
    assert.equal(cPhy.status, 200);
    const sum2 = await (await fetch(`${base}/api/dashboard-summary`, { headers })).json();
    assert.equal(sum2.completed_lessons.length, 2);
    assert.equal(sum2.streak_days, 1);
  } finally {
    child.kill();
    await new Promise(resolve => stub.close(resolve));
  }
});
