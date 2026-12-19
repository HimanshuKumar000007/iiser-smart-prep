export const subjects = ['All subjects', 'Physics', 'Chemistry', 'Mathematics', 'Biology'] as const;
export type Subject = typeof subjects[number];
export const styles = {
  'Step by step': 'Explain the reasoning step by step, then give the answer.',
  'Hint only': 'Give just one useful hint. Do not reveal the answer or the complete solution.',
  'Quick answer': 'Answer briefly, giving the key reason or formula.',
  'Check my work': 'Check my attempt. Identify the first mistake and explain the correction. Ask for my working if missing.',
};
export type Style = keyof typeof styles;
export type Turn = { role: 'user' | 'assistant'; content: string; subject?: Subject; style?: Style };
export type Conversation = {
  id: string; updated: number; subject: Subject; style: Style; messages: Turn[]; draft: string;
};
export type Chats = { active: Conversation; earlier: Conversation[] };
export const storageKey = 'smartprep_active_chat';
export const historyLimit = 12;

export function newChat(): Conversation {
  return { id: crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2), updated: Date.now(), messages: [], subject: subjects[0], style: 'Step by step', draft: '' };
}

// A session can outlive the mounted dashboard. Never show a different student's questions.
export function account(token: string | null) {
  try {
    const payload = token?.split('.')[1];
    if (!payload) return null;
    const user = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    const id = String(user.id || user.userId || '');
    return id !== 'anonymous' && /^[\w-]+$/.test(id) ? id : null;
  } catch { return null; }
}

function valid(chat: Conversation) {
  return typeof chat?.id === 'string' && Number.isFinite(chat.updated) && typeof chat.draft === 'string' &&
    subjects.includes(chat.subject) && Object.hasOwn(styles, chat.style) && Array.isArray(chat.messages) &&
    chat.messages.every((turn: Turn, i: number) => turn?.role === (i % 2 ? 'assistant' : 'user') &&
      typeof turn.content === 'string' && !!turn.content.trim() &&
      (!turn.style || Object.hasOwn(styles, turn.style)) && (!turn.subject || subjects.includes(turn.subject)));
}

export function restore(value: string | null, owner: string | null): Chats {
  try {
    const saved = value && JSON.parse(value);
    if (owner && saved?.owner === owner && valid(saved.active) && Array.isArray(saved.earlier)) {
      return { active: saved.active, earlier: saved.earlier.filter(valid).slice(0, historyLimit) };
    }
  } catch { /* A damaged session must not block new questions. */ }
  return { active: newChat(), earlier: [] };
}

export function recent({ active, earlier }: Chats) {
  const conversations = active.messages.length || active.draft.trim() ? [active, ...earlier] : earlier;
  return conversations.slice(0, historyLimit);
}

export function switchChat(chats: Chats, target: Conversation): Chats {
  const earlier = recent(chats).filter(item => item.id !== target.id);
  return { active: target, earlier: earlier.slice(0, historyLimit - (target.messages.length || target.draft ? 1 : 0)) };
}

export function payload(messages: Turn[]) {
  return messages.map(({ role, content, subject, style }) => {
    if (role === 'assistant') return { role, content };
    const focus = subject && subject !== subjects[0] ? '[Subject: ' + subject.toUpperCase() + '] ' : '';
    const mode = style ? '[' + styles[style] + '] ' : '';
    return { role, content: focus + mode + content };
  });
}

export class ReplyError extends Error {}

// The upstream event stream can split a JSON line or a multibyte symbol between reads.
export async function readReply(response: Response, update: (text: string) => void, touch: () => void) {
  if (response.status === 429) throw new ReplyError('Question limit reached. Please try again later.');
  if (!response.ok || !response.body) throw new ReplyError('The tutor is unavailable right now. Please try again.');
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let reply = '';
  let complete = false;
  let lastUpdate = 0;
  const interrupted = 'The answer was interrupted. You can retry your question.';
  function parse(line: string) {
    if (!line.startsWith('data:')) return;
    const event = line.slice(5).trim();
    if (event === '[DONE]') { complete = true; return; }
    if (!event) return;
    const data = JSON.parse(event);
    if (data.error) throw new ReplyError(interrupted);
    const choice = data.choices?.[0];
    const text = choice?.delta?.content;
    if (typeof text === 'string' && text) {
      reply += text;
      if (performance.now() - lastUpdate >= 65) {
        update(reply);
        lastUpdate = performance.now();
      }
    }
    if (choice?.finish_reason === 'stop') complete = true;
    else if (choice?.finish_reason) throw new ReplyError(interrupted);
  }
  try {
    while (!complete) {
      const { done, value } = await reader.read();
      touch();
      buffer += decoder.decode(value, { stream: !done });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) parse(line.trim());
      if (done) { parse(buffer.trim()); break; }
    }
    if (!complete || !reply.trim()) throw new ReplyError(interrupted);
    return reply;
  } finally {
    await reader.cancel().catch(() => {});
  }
}
