'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ZiweiChart } from '@/lib/ziwei/types';
import { VI } from '@/lib/i18n/vi';
import { UX_AI } from '@/lib/i18n/vi-ux-ai';
import { assertAiResponse, readAiStream, toAiFailure, aiFailureMessage, AiRequestError, type AiFailure } from '@/lib/sse-client';
import AiMarkdown from './AiMarkdown';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  interrupted?: boolean;  // luồng bị đứt giữa chừng: hiện ghi chú ở cuối câu trả lời
  failure?: AiFailure;    // tin báo lỗi (không gửi lại cho API)
}

interface ChatPanelProps {
  chart: ZiweiChart;
}

/** Danh sách gửi lên API: bỏ tin báo lỗi và tin người dùng đã bị lỗi. */
function toApiMessages(list: Message[]) {
  return list
    .filter((m, i) => !m.failure && !(m.role === 'user' && list[i + 1]?.failure))
    .map(m => ({ role: m.role, content: m.content }));
}

export default function ChatPanel({ chart }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true); // chỉ tự cuộn xuống khi người dùng đang ở gần cuối
  const tc = VI.chat;
  const ti = VI.insight;

  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el) stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  const sendMessage = async (text: string, base: Message[] = messages) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: text };
    stickToBottom.current = true;
    setMessages([...base, userMsg]);
    setInput('');
    setLoading(true);

    let placeholderAdded = false;
    const patchLast = (patch: Partial<Message>) => setMessages(prev => {
      const updated = [...prev];
      updated[updated.length - 1] = { ...updated[updated.length - 1], ...patch };
      return updated;
    });

    try {
      const res = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chart, messages: toApiMessages([...base, userMsg]) }),
      });
      const body = await assertAiResponse(res);

      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      placeholderAdded = true;

      const { text: answer, interrupted } = await readAiStream(body, {
        onText: full => patchLast({ content: full }),
        onInterrupted: () => patchLast({ interrupted: true }),
      });
      if (!answer && !interrupted) throw new AiRequestError({ kind: 'generic' });
    } catch (e) {
      const failure = toAiFailure(e);
      const hadPlaceholder = placeholderAdded;
      setMessages(prev => {
        const last = prev[prev.length - 1];
        const errorMsg: Message = { role: 'assistant', content: '', failure };
        if (hadPlaceholder && last?.role === 'assistant' && !last.content) return [...prev.slice(0, -1), errorMsg];
        // Đứt giữa chừng khi đã có chữ: giữ phần đã nhận, thêm ghi chú gián đoạn
        if (hadPlaceholder && last?.role === 'assistant') return [...prev.slice(0, -1), { ...last, interrupted: true }];
        return [...prev, errorMsg];
      });
    } finally {
      setLoading(false);
    }
  };

  // Thử lại: bỏ tin báo lỗi cùng tin người dùng đã gây lỗi rồi gửi lại
  const retryLast = () => {
    const last = messages[messages.length - 1];
    const prevUser = messages[messages.length - 2];
    if (loading || !last?.failure || prevUser?.role !== 'user') return;
    sendMessage(prevUser.content, messages.slice(0, -2));
  };

  const lastMsg = messages[messages.length - 1];
  const waitingFirstChunk = loading && lastMsg?.role === 'user';

  return (
    <div className="flex flex-col h-full min-h-[70dvh] min-w-0 lg:h-[min(52rem,calc(100dvh-6rem))] rounded-xl overflow-hidden card-glass">
      <div className="px-4 py-3 flex-shrink-0" style={{ borderBottom: '1px solid var(--t-border)' }}>
        <h3 className="text-[14px] font-medium tracking-widest" style={{ color: 'var(--ac-dim)' }}>{tc.title}</h3>
        <p className="text-[13px] mt-0.5 leading-snug" style={{ color: 'var(--t-faint)' }}>{tc.sub}</p>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        role="log"
        aria-live="polite"
        aria-busy={loading}
        aria-label={UX_AI.chat.answersLabel}
        className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 space-y-3 min-h-0"
      >
        {messages.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center pt-6 pb-4">
            <div aria-hidden="true" className="text-4xl mb-3" style={{ color: 'var(--t-gold)', opacity: 0.2 }}>✦</div>
            <p className="text-[15px] leading-[1.7] mx-auto max-w-[28rem]" style={{ color: 'var(--t-faint)' }}>
              {tc.empty}
            </p>
            <div role="group" aria-label={UX_AI.chat.presetsLabel} className="mt-5 flex flex-wrap justify-center gap-2">
              {tc.presets.map((q, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => sendMessage(q)}
                  disabled={loading}
                  className="ai-focus min-h-[40px] max-w-full text-left text-[14px] leading-snug rounded-xl px-3.5 py-2 transition-colors hover:border-[var(--ac)] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    color: 'var(--t-text2)',
                    border: '1px solid var(--bdr-med)',
                    background: 'transparent',
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            const isLast = i === messages.length - 1;
            if (msg.role === 'user') {
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                  <div
                    className="max-w-[88%] min-w-0 rounded-xl px-3.5 py-2.5 text-[15px] leading-[1.7] whitespace-pre-wrap [overflow-wrap:anywhere]"
                    style={{
                      background: 'rgba(212,168,67,0.1)',
                      border: '1px solid rgba(212,168,67,0.22)',
                      color: 'var(--ac-dim)',
                    }}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              );
            }

            if (msg.failure) {
              const canRetry = msg.failure.kind === 'generic' && isLast;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <div role="alert" className="ai-error">
                    <span aria-hidden="true" style={{ color: 'var(--ac)' }}>⚠</span>
                    <span className="ai-error-text">
                      {aiFailureMessage(msg.failure, { apiMissing: ti.apiMissing, generic: ti.failed })}
                    </span>
                    {canRetry && (
                      <button type="button" onClick={retryLast} disabled={loading} className="ai-retry ai-focus">
                        {UX_AI.errors.retry}
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
                <div
                  className="w-full max-w-full min-w-0 rounded-xl px-3.5 py-3"
                  style={{ background: 'var(--t-card)', border: '1px solid var(--t-border)' }}
                >
                  <div className="text-[12px] mb-2 flex items-center gap-1.5" style={{ color: 'var(--t-faint)' }}>
                    <span aria-hidden="true" style={{ color: 'var(--t-gold)', opacity: 0.5 }}>✦</span>
                    <span>{tc.sage}</span>
                    {loading && isLast && (
                      <span className="ml-auto inline-flex items-center gap-1.5" style={{ color: 'var(--ac-dim)' }}>
                        <span className="ai-spinner" aria-hidden="true" />
                        {ti.typing}
                      </span>
                    )}
                  </div>
                  <AiMarkdown text={msg.content} streaming={loading && isLast} />
                  {msg.interrupted && <p role="status" className="ai-note">{UX_AI.interrupted}</p>}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {waitingFirstChunk && (
          <div role="status" className="flex items-center gap-2.5 py-2 text-[14px]" style={{ color: 'var(--t-faint)' }}>
            <span className="ai-spinner" aria-hidden="true" />
            {UX_AI.chat.waiting}
          </div>
        )}
      </div>

      <form
        onSubmit={e => { e.preventDefault(); sendMessage(input); }}
        className="px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex-shrink-0"
        style={{ borderTop: '1px solid var(--t-border)' }}
      >
        <div className="flex gap-2 items-stretch">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onFocus={e => {
              const el = e.currentTarget;
              setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 300); // tránh bị bàn phím ảo che
            }}
            placeholder={tc.placeholder}
            aria-label={UX_AI.chat.inputLabel}
            enterKeyHint="send"
            autoComplete="off"
            disabled={loading}
            className="ai-input min-w-0 flex-1 min-h-[44px] rounded-lg px-3.5 py-2.5 text-[16px] leading-snug transition-colors disabled:opacity-60"
            style={{
              background: 'var(--t-card)',
              border: '1px solid var(--t-border)',
              color: 'var(--t-text)',
            }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="ai-focus inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[76px] px-4 rounded-lg text-[14px] font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            style={{
              background: 'rgba(212,168,67,0.15)',
              border: '1px solid rgba(212,168,67,0.3)',
              color: 'var(--ac-dim)',
            }}
          >
            {loading && <span className="ai-spinner" aria-hidden="true" />}
            {loading ? ti.typing : tc.send}
          </button>
        </div>
      </form>
    </div>
  );
}
