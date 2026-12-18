import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  account, historyLimit, newChat, payload, readReply, recent, ReplyError, restore, switchChat,
  type Chats, type Turn,
} from '../src/components/dashboard/solverChat';

const question: Turn = { role: 'user', content: 'Explain the range.', subject: 'Physics', style: 'Hint only' };
const listen = (response: Response) => readReply(response, () => {}, () => {});
const event = (text: string) => 'data: ' + JSON.stringify({ choices: [{ delta: { content: text } }] }) + '\r\n\r\n';

test('chat history is scoped to the current student and malformed messages are discarded', () => {
  const owner = account('example.' + btoa(JSON.stringify({ userId: 15 })) + '.example');
  const active = { ...newChat(), messages: [question] };
  const value = JSON.stringify({ owner, active, earlier: [{ ...active, messages: [{ role: 'system' }] }] });
  assert.equal(owner, '15');
  assert.deepEqual(restore(value, owner), { active, earlier: [] });
  assert.equal(restore(value, '16').active.messages.length, 0);
  assert.equal(restore(value, null).active.messages.length, 0);
  assert.equal(restore('bad data', owner).active.messages.length, 0);
  assert.equal(account('malformed'), null);
});

test('switching chats preserves drafts, excludes blank chats and bounds history', () => {
  let chats: Chats = { active: newChat(), earlier: [] };
  assert.equal(recent(chats).length, 0);
  for (let i = 0; i < historyLimit + 2; i++) {
    chats = switchChat(chats, { ...newChat(), draft: 'draft ' + i });
  }
  const list = recent(chats);
  assert.equal(list.length, historyLimit);
  assert.equal(list.at(-1)?.draft, 'draft 2');
  const opened = switchChat(chats, list[2]);
  assert.equal(opened.active.draft, list[2].draft);
  assert.equal(new Set(recent(opened).map(item => item.id)).size, historyLimit);
});

test('each question keeps its own subject and answer style without changing the transcript', () => {
  const answer: Turn = { role: 'assistant', content: 'Use symmetry.' };
  const followUp: Turn = { ...question, subject: 'All subjects', style: 'Quick answer' };
  const result = payload([question, answer, followUp]);
  assert.match(result[0].content, /PHYSICS.*one useful hint/);
  assert.deepEqual(result[1], answer);
  assert.doesNotMatch(result[2].content, /PHYSICS/);
  assert.match(result[2].content, /briefly/);
  assert.equal(question.content, 'Explain the range.');
});

test('network chunks inside UTF-8 symbols and JSON do not lose equation text', async () => {
  const text = ': keepalive\r\n' + event('sin(2θ)') + event(' × π') + 'data: [DONE]';
  const bytes = new TextEncoder().encode(text);
  const stream = new ReadableStream({
    start(controller) {
      for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
      controller.close();
    },
  });
  assert.equal(await listen(new Response(stream)), 'sin(2θ) × π');
});

test('a valid stop event ends the stream without requiring a second terminator', async () => {
  const text = event('42') + 'data: {"choices":[{"finish_reason":"stop"}]}\n';
  assert.equal(await listen(new Response(text)), '42');
});

test('empty, truncated, refused and rate-limited responses never become completed answers', async () => {
  await assert.rejects(listen(new Response('data: [DONE]\n')), ReplyError);
  await assert.rejects(listen(new Response(event('Half an answer'))), ReplyError);
  await assert.rejects(listen(new Response(event('Too long') + 'data: {"choices":[{"finish_reason":"length"}]}\n')), ReplyError);
  await assert.rejects(listen(new Response(null, { status: 503 })), /unavailable/);
  await assert.rejects(listen(new Response(null, { status: 429 })), /limit/);
});
