import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Lightbulb, ListChecks, Maximize2, Sparkles, Trash2 } from 'lucide-react';
import type { DashboardData } from '../../hooks/useDashboardData';
import { FormattedAnswer } from './AiTutorHub';

type AssistantProps = {
  data: DashboardData | null;
  daysUntilExam: number;
  topic: string;
  onNavigate: (view: string) => void;
};

export function StudyAssistant({ data, topic, daysUntilExam, onNavigate }: AssistantProps) {
  const [draft, setDraft] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>(() => {
    try {
      const saved = sessionStorage.getItem('smartprep_active_chat');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return [];
  });
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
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
  }, [chatMessages.length]);

  const handleSendInlineChat = async (queryText?: string) => {
    const q = (queryText || '').trim();
    if (!q || isStreaming) return;

    const newMsgs = [...chatMessages, { role: 'user' as const, content: q }];
    setChatMessages(newMsgs);
    setIsStreaming(true);
    isChatNearBottomRef.current = true;
    try {
      sessionStorage.setItem('smartprep_active_chat', JSON.stringify(newMsgs));
    } catch {}
    setTimeout(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }, 20);

    // Append placeholder for assistant
    setChatMessages([...newMsgs, { role: 'assistant', content: '' }]);

    // Construct userContext from student's live dashboard data
    const userContext = data ? {
      studentName: data.displayName || "Student",
      overallAccuracy: Math.round(data.accuracy || 0),
      totalAttempts: data.total_attempts || 0,
      streakDays: data.streak_days || 0,
      overallReadiness: Math.round(data.overallReadiness || 0),
      level: data.level || "Intermediate",
      subjectPerformance: data.subjectMap || {},
      weakAreas: data.weakAreas?.map(w => `${w.chapter || w.subject} (${Math.round(w.accuracy)}% accuracy)`),
      completedLessons: data.completed_lessons || [],
      daysLeft: daysUntilExam
    } : undefined;

    try {
      const apiUrl = (import.meta as any).env?.VITE_API_URL ?? 'https://api.iisersmartprep.space';
      const res = await fetch(`${apiUrl}/api/ai-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMsgs.map(m => ({ role: m.role, content: m.content })),
          userContext
        })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Error ${res.status}`);
      }

      if (!res.body) throw new Error('No stream available');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullAns = '';
      let lastRenderTime = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed === 'data: [DONE]') continue;
          if (trimmed.startsWith('data: ')) {
            try {
              const data = JSON.parse(trimmed.slice(6));
              const delta = data.choices?.[0]?.delta?.content || '';
              if (delta) {
                fullAns += delta;
                const now = performance.now();
                if (now - lastRenderTime > 60) {
                  lastRenderTime = now;
                  const currentText = fullAns;
                  setChatMessages(prev => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { role: 'assistant', content: currentText };
                    return updated;
                  });
                  if (isChatNearBottomRef.current && chatContainerRef.current) {
                    chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
                  }
                }
              }
            } catch {}
          }
        }
      }

      // Final flush to ensure complete response is rendered
      setChatMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: 'assistant', content: fullAns };
        return updated;
      });
      if (isChatNearBottomRef.current && chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
      try {
        const finalChat = [...newMsgs, { role: 'assistant' as const, content: fullAns }];
        sessionStorage.setItem('smartprep_active_chat', JSON.stringify(finalChat));
      } catch {}
    } catch (err: any) {
      setChatMessages(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: 'assistant',
          content: `⚠️ ${err.message || 'Unable to connect to AI assistant. Please try again.'}`
        };
        return updated;
      });
    } finally {
      setIsStreaming(false);
    }
  };

  const handleOpenFullScreen = () => {
    try {
      sessionStorage.setItem('smartprep_active_chat', JSON.stringify(chatMessages));
    } catch {}
    onNavigate?.('ai_doubt_solver');
  };

  function reset() {
    setChatMessages([]);
    sessionStorage.removeItem('smartprep_active_chat');
    inlineInputRef.current?.focus();
  }

  return (
    <section className="is-card is-assistant" aria-labelledby="is-assistant-name">
      <div className="is-section-heading">
        <h2 id="is-assistant-name"><span className="is-stars"><Sparkles size={21}/></span> AI Doubt Solver</h2>
        {chatMessages.length > 0 &&
          <button className="is-icon" disabled={isStreaming} aria-label="Clear chat" title="Clear chat" onClick={reset}><Trash2 /></button>}
        <button className="is-icon" disabled={isStreaming} aria-label="Open full chat" title="Open full chat" onClick={handleOpenFullScreen}><Maximize2/></button>
      </div>
      {!chatMessages.length && (
        <p className="is-assistant-copy">Ask about a concept or get a step-by-step solution to an IAT question.</p>
      )}
      {chatMessages.length > 0 && (
        <div className="is-messages" role="log" aria-label="Chat messages" aria-busy={isStreaming}
          ref={chatContainerRef} onScroll={handleChatScroll}>
          {chatMessages.map(({ role, content }, i) => role === 'user' ?
            <p key={i}>{content}</p> : <div key={i}>{content ? <FormattedAnswer content={content}/> : 'Thinking…'}</div>)}
        </div>
      )}
      <form onSubmit={event => {
        event.preventDefault();
        if (!draft.trim() || isStreaming) return;
        handleSendInlineChat(draft);
        setDraft('');
      }}>
        <textarea rows={2} enterKeyHint="send" aria-label="Ask an IAT question" placeholder="Ask an IAT question…" value={draft}
          onKeyDown={event => {
            if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          onChange={event => setDraft(event.target.value)} ref={inlineInputRef} />
        <button type="submit" aria-label="Send question" disabled={isStreaming || !draft.trim()}><ArrowUp size={20} /></button>
      </form>
      {!chatMessages.length && <div className="is-prompts">
        <button onClick={() => { setDraft('Explain ' + topic + ' with an example for the IAT.'); inlineInputRef.current?.focus(); }}><Lightbulb size={16}/>Explain a concept</button>
        <button onClick={() => { setDraft('Give me a practice question on ' + topic + ' for the IAT.'); inlineInputRef.current?.focus(); }}><ListChecks size={16}/>Quiz me</button>
      </div>}
    </section>
  );
}
