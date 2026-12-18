import { useEffect, useRef } from 'react';
import { ArrowUp, Lightbulb, ListChecks, Maximize2, Sparkles, Trash2 } from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import { useSolver } from './useSolver';
import { FormattedAnswer } from './AiTutorHub';

type AssistantProps = {
  data: DashboardData | null;
  daysUntilExam: number;
  topic: string;
  onNavigate: (view: string) => void;
};

export function StudyAssistant({ data, topic, daysUntilExam, onNavigate }: AssistantProps) {
  const chat = useSolver(data, daysUntilExam);
  const { draft, messages: chatMessages } = chat.active;
  const isStreaming = chat.busy;
  const setDraft = (value: string) => chat.change({ draft: value });
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isChatNearBottomRef = useRef<boolean>(true);
  const inlineInputRef = useRef<HTMLTextAreaElement>(null);

  const handleChatScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    isChatNearBottomRef.current = el.scrollHeight - el.scrollTop - el.clientHeight <= 80;
  };

  useEffect(() => {
    if (chatContainerRef.current && isChatNearBottomRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, chat.answer, chat.error]);

  function reset() {
    if (!window.confirm('Delete this chat from this tab?')) return;
    chat.remove(chat.active.id);
    inlineInputRef.current?.focus();
  }

  return (
    <section className="is-card is-assistant" aria-labelledby="is-assistant-name">
      <div className="is-section-heading">
        <h2 id="is-assistant-name"><span className="is-stars"><Sparkles size={21}/></span> AI Doubt Solver</h2>
        {chatMessages.length > 0 &&
          <button className="is-icon" disabled={isStreaming} aria-label="Clear chat" title="Clear chat" onClick={reset}><Trash2 /></button>}
        <button className="is-icon" disabled={isStreaming} aria-label="Open full chat" title="Open full chat" onClick={() => onNavigate('ai_doubt_solver')}><Maximize2/></button>
      </div>
      {!chatMessages.length && (
        <p className="is-assistant-copy">Ask about a concept or get a step-by-step solution to an IAT question.</p>
      )}
      {chatMessages.length > 0 && (
        <div className="is-messages" role="log" aria-label="Chat messages" aria-busy={isStreaming}
          ref={chatContainerRef} onScroll={handleChatScroll}>
          {chatMessages.map(({ role, content }, i) => role === 'user' ?
            <p key={i}>{content}</p> : <div key={i}>{content ? <FormattedAnswer content={content}/> : 'Thinking…'}</div>)}
          {(isStreaming || chat.answer) && <div>{chat.answer ? <FormattedAnswer content={chat.answer}/> : 'Thinking…'}</div>}
          {chat.error && <div role="alert">{chat.error} <button type="button" onClick={chat.retry}>Retry</button> <button type="button" onClick={chat.edit}>Edit</button></div>}
        </div>
      )}
      <form onSubmit={event => {
        event.preventDefault();
        if (!draft.trim() || isStreaming || chat.unfinished) return;
        isChatNearBottomRef.current = true;
        void chat.ask(draft);
      }}>
        <textarea rows={2} disabled={chat.unfinished || isStreaming} enterKeyHint="send" aria-label="Ask an IAT question" placeholder="Ask an IAT question…" value={draft}
          onKeyDown={event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          onChange={event => setDraft(event.target.value)} ref={inlineInputRef} />
        <button type="submit" aria-label="Send question" disabled={isStreaming || chat.unfinished || !draft.trim()}><ArrowUp size={20} /></button>
      </form>
      {!chatMessages.length && <div className="is-prompts">
        <button onClick={() => { setDraft('Explain ' + topic + ' with an example for the IAT.'); inlineInputRef.current?.focus(); }}><Lightbulb size={16}/>Explain a concept</button>
        <button onClick={() => { setDraft('Give me a practice question on ' + topic + ' for the IAT.'); inlineInputRef.current?.focus(); }}><ListChecks size={16}/>Quiz me</button>
      </div>}
    </section>
  );
}
