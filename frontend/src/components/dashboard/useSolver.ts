import { daysToTarget } from './studyTarget';
import { useEffect, useRef, useState } from 'react';
import type { DashboardData } from '../../hooks/useDashboardData';
import { getApiBase } from '../../lib/utils';
import {
  account, historyLimit, newChat, payload, readReply, recent, ReplyError, restore, storageKey, switchChat,
  type Conversation, type Turn,
} from './solverChat';

function loadChats() {
  try {
    return restore(sessionStorage.getItem(storageKey), account(localStorage.getItem('IAT_TOKEN')));
  } catch { return restore(null, null); }
}

function studyContext(data: DashboardData | null, daysLeft: number) {
  if (!data) return undefined;
  return {
    overallAccuracy: Math.round(data.accuracy), totalAttempts: data.total_attempts,
    streakDays: data.streak_days, overallReadiness: Math.round(data.overallReadiness || 0),
    level: data.level, subjectPerformance: data.subjectMap,
    weakAreas: data.weakAreas?.map(w => (w.chapter || w.subject) + ' (' + Math.round(w.accuracy) + '% accuracy)'),
    completedLessons: data.completed_lessons, daysLeft,
  };
}

// The dashboard card and full workspace share one tab-local conversation and one stream parser.
export function useSolver(data: DashboardData | null, daysLeft = Math.max(0, daysToTarget())) {
  const [owner] = useState(() => account(localStorage.getItem('IAT_TOKEN')));
  const [chats, setChats] = useState(loadChats);
  const [saved, setSaved] = useState(true);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const request = useRef<AbortController | null>(null);
  const { active } = chats;
  const { messages } = active;
  const unfinished = !busy && messages.at(-1)?.role === 'user';

  useEffect(() => {
    try {
      if (!owner || owner !== account(localStorage.getItem('IAT_TOKEN'))) { setSaved(false); return; }
      if (recent(chats).length) sessionStorage.setItem(storageKey, JSON.stringify({ owner, ...chats }));
      else sessionStorage.removeItem(storageKey);
      setSaved(true);
    } catch { setSaved(false); }
  }, [chats, owner]);

  useEffect(() => () => {
    request.current?.abort();
    request.current = null;
  }, []);

  function change(fields: Partial<Conversation>) {
    setChats(prev => {
      const active = { ...prev.active, ...fields };
      const earlier = active.messages.length || active.draft.trim() ? prev.earlier.slice(0, historyLimit - 1) : prev.earlier;
      return { active, earlier };
    });
  }
  function open(target = newChat()) {
    if (request.current) return;
    setError('');
    setAnswer('');
    setChats(prev => switchChat(prev, target));
  }
  function remove(id: string) {
    if (request.current) return;
    if (id === active.id) {
      setError('');
      setAnswer('');
      setChats({ ...chats, active: newChat() });
    } else setChats({ ...chats, earlier: chats.earlier.filter(t => t.id !== id) });
  }

  async function ask(text: string, retry = false) {
    const content = text.trim();
    if (request.current || !content || !localStorage.getItem('IAT_TOKEN')) return;
    if (account(localStorage.getItem('IAT_TOKEN')) !== owner) return;
    const base = unfinished ? messages.slice(0, -1) : messages;
    const turn: Turn = retry && unfinished ? messages[messages.length - 1] :
      { role: 'user', content, subject: active.subject, style: active.style };
    const pending = [...base, turn];
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setError('');
    setAnswer('');
    change({ messages: pending, draft: '', updated: Date.now() });
    let timeout: number | undefined;
    let expired = false;
    function touch() {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => { expired = true; controller.abort(); }, 75000);
    }
    touch();
    try {
      const response = await fetch(getApiBase() + '/api/ai-chat', {
        method: 'POST', signal: controller.signal, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payload(pending),
          style: turn.style ?? active.style,
          subject: turn.subject ?? active.subject,
          userContext: studyContext(data, daysLeft),
        }),
      });
      const reply = await readReply(response, value => {
        if (request.current === controller) setAnswer(value);
      }, touch);
      if (controller.signal.aborted) throw new Error();
      if (request.current === controller && owner === account(localStorage.getItem('IAT_TOKEN'))) {
        change({ messages: [...pending, { role: 'assistant', content: reply }] });
        setAnswer('');
      }
    } catch (err) {
      if (request.current !== controller) return;
      setError(expired ? 'The tutor took too long to reply.' : controller.signal.aborted ? 'Answer stopped.' :
        err instanceof ReplyError ? err.message : 'Connection interrupted. Please check your network and try again.');
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) {
        request.current = null;
        setBusy(false);
      }
    }
  }
  function edit() {
    if (!unfinished) return;
    change({ draft: messages.at(-1)!.content, messages: messages.slice(0, -1) });
    setAnswer('');
    setError('');
  }
  return {
    active, change, open, remove, saved, recent: recent(chats), ask, busy, answer, unfinished,
    error: error || (unfinished ? 'This question has no answer yet.' : ''),
    retry: () => ask(messages.at(-1)?.content || '', true), edit, stop: () => request.current?.abort(),
  };
}
