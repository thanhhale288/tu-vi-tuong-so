'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ZiweiChart, Palace } from '@/lib/ziwei/types';
import { type TimeView, type TimeFocus, getYearStemIndex, toFocusPayload } from './TimeNav';
import { VI, STEM_VI, BRANCH_VI, palaceShort, starShort, siHuaLabel } from '@/lib/i18n/vi';
import { UX_AI } from '@/lib/i18n/vi-ux-ai';
import { assertAiResponse, readAiStream, toAiFailure, aiFailureMessage, AiRequestError, type AiFailure } from '@/lib/sse-client';
import AiMarkdown from './AiMarkdown';
import AiChatInput from './AiChatInput';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  hidden?: boolean;       // không hiện bong bóng người dùng cho tin tự sinh / chọn chủ đề
  interrupted?: boolean;  // luồng bị đứt giữa chừng: hiện ghi chú ở cuối câu trả lời
  failure?: AiFailure;    // tin báo lỗi (không gửi lại cho API)
  focus?: TimeFocus;      // vận hạn đang xem lúc gửi (dùng lại khi thử lại)
}

interface SelectedSiHua {
  starName: string;
  siHua: string;
  view: TimeView;
}

interface InsightPanelProps {
  chart: ZiweiChart;
  selectedPalace?: Palace | null;
  selectedSiHua?: SelectedSiHua | null;
  /** Vận hạn đang xem trên lá số (bản mệnh / đại hạn / lưu niên + năm), gửi kèm mọi yêu cầu */
  focus?: TimeFocus;
}

const TOPICS = [
  { key: 'overview',     label: VI.insight.topics.overview },
  { key: 'love',        label: VI.insight.topics.love },
  { key: 'career',      label: VI.insight.topics.career },
  { key: 'wealth',      label: VI.insight.topics.wealth },
  { key: 'health',      label: VI.insight.topics.health },
  { key: 'personality', label: VI.insight.topics.personality },
] as const;

const TOPIC_PROMPTS: Record<string, string> = {
  overview: `Hãy lập bản tổng quan mệnh cách dựa trên lá số. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Định tính mệnh cách】**
Một câu khái quát cục diện và khí chất mệnh chủ.

**【Chủ tinh Mệnh cung】**
Đặc chất chủ tinh Mệnh, dẫn lời Nghê Hải Hạ khi phù hợp.

**【Tam phương tứ chính】**
Liên động Tài · Quan · Thiên di và cục diện tổng thể.

**【Đại hạn hiện tại】**
Hướng vận đại hạn và việc đáng chú ý nhất.

**【Ưu thế và lưu ý】**
Thiên phú cùng rủi ro/công án cần giữ.`,

  love: `Hãy phân tích sâu về tình cảm và hôn nhân. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Cục diện tình cảm】**
**【Phân tích Phu thê cung】**
**【Liên động tam phương】**
**【Vận tình cảm đại hạn hiện tại】**
**【Gợi ý thực tế】**`,

  career: `Hãy phân tích sâu về sự nghiệp. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Cục diện sự nghiệp】**
**【Phân tích Quan lộc cung】**
**【Liên động Tài bạch】**
**【Vận sự nghiệp đại hạn hiện tại】**
**【Gợi ý thực tế】**`,

  wealth: `Hãy phân tích sâu về tài vận. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Cục diện tài vận】**
**【Phân tích Tài bạch cung】**
**【Điền trạch（tài khố）】**
**【Tài vận đại hạn hiện tại】**
**【Gợi ý quản lý tài chính】**`,

  health: `Hãy phân tích xu hướng sức khỏe (chỉ mang tính tham khảo, không chẩn đoán bệnh). Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Chủ tinh Tật ách cung】**
**【Rủi ro chính】**
**【Xu hướng sức khỏe đại hạn】**
**【Gợi ý phòng ngừa】**`,

  personality: `Hãy phân tích sâu về tính cách. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Tính cách chủ tinh Mệnh】**
**【Tổng hợp tính cách tam phương】**
**【Mẫu tương tác nhân tế】**
**【Ưu thế và công án đời người】**`,
};

const PALACE_ROLES: Record<string, string> = {
  '命宫':   'bản ngã, tính cách, cục diện tiên thiên',
  '兄弟宫': 'huynh đệ, cộng sự',
  '夫妻宫': 'tình cảm, hôn nhân',
  '子女宫': 'duyên tử nữ, cấp dưới',
  '财帛宫': 'nguồn tài, cách kiếm tiền',
  '疾厄宫': 'sức khỏe, tai nạn',
  '迁移宫': 'cơ hội bên ngoài, nhân tế',
  '交友宫': 'bạn bè, quý nhân, tiểu nhân',
  '官禄宫': 'sự nghiệp, địa vị xã hội',
  '田宅宫': 'bất động sản, môi trường gia đình',
  '福德宫': 'hưởng thụ tinh thần, phúc nội tâm',
  '父母宫': 'quan hệ phụ mẫu, văn thư khế ước',
};

const DEFAULT_FOCUS: TimeFocus = { view: 'mingpan' };
const TIME_TOPIC = 'time';

/** Can chi của năm dương lịch (Hán Việt), vd: Bính Ngọ */
function yearGanzhi(year: number): string {
  return `${STEM_VI[getYearStemIndex(year)]} ${BRANCH_VI[(((year - 4) % 12) + 12) % 12]}`;
}

/** Năm đang chọn (hợp lệ 1900–2100), mặc định năm hiện tại của thiết bị */
function focusYear(focus: TimeFocus): number {
  return toFocusPayload(focus).year ?? new Date().getFullYear();
}

/** Prompt chủ đề + mục ngắn "Vận năm nay" theo năm đang chọn */
function topicPrompt(key: string, focus: TimeFocus): string {
  const year = focusYear(focus);
  return `${TOPIC_PROMPTS[key]}\n\n${UX_AI.time.thisYearSection(year, yearGanzhi(year))}`;
}

/** Prompt nút vận hạn: đại hạn hiện tại khi đang xem đại hạn, ngược lại luận lưu niên năm đang chọn */
function timePrompt(chart: ZiweiChart, focus: TimeFocus): string {
  if (focus.view === 'daxian') {
    const dx = chart.daXians[chart.currentDaXianIndex];
    return UX_AI.time.daxianPrompt(
      dx ? VI.board.age(dx.startAge, dx.endAge) : null,
      dx ? palaceShort(dx.palaceName) : null,
    );
  }
  const year = focusYear(focus);
  return UX_AI.time.yearPrompt(year, yearGanzhi(year));
}

/** Danh sách gửi lên API: bỏ tin báo lỗi và tin người dùng đã bị lỗi. */
function toApiMessages(list: Message[]) {
  return list
    .filter((m, i) => !m.failure && !(m.role === 'user' && list[i + 1]?.failure))
    .map(m => ({ role: m.role, content: m.content }));
}

export default function InsightPanel({ chart, selectedPalace, selectedSiHua, focus = DEFAULT_FOCUS }: InsightPanelProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string>('overview');
  const messagesRef = useRef<Message[]>([]); // bản luôn mới nhất cho các closure
  const loadingRef = useRef(false);
  const focusRef = useRef<TimeFocus>(focus); // vận hạn mới nhất cho các closure
  const autoLoaded = useRef(false);
  const lastPalaceBranch = useRef<number | undefined>(undefined);
  const lastSiHuaKey = useRef<string | undefined>(undefined);
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true); // chỉ tự cuộn xuống khi người dùng đang ở gần cuối

  // Đồng bộ ref
  useEffect(() => { messagesRef.current = messages; }, [messages]);
  useEffect(() => { loadingRef.current = loading; }, [loading]);
  useEffect(() => { focusRef.current = focus; }, [focus]);

  // Tự cuộn xuống cuối (trừ khi người dùng đã cuộn lên đọc)
  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el) stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  // Ô nhập cao lên thì vùng tin nhắn co lại: giữ vị trí cuối nếu đang ở cuối
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const obs = new ResizeObserver(() => {
      if (stickToBottom.current) el.scrollTop = el.scrollHeight;
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Tự sinh phần tổng quan khi mở panel
  useEffect(() => {
    if (autoLoaded.current) return;
    autoLoaded.current = true;
    sendMessage(topicPrompt('overview', focusRef.current), true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Chèn phân tích cung khi chọn một cung
  useEffect(() => {
    if (!selectedPalace || selectedPalace.branch === lastPalaceBranch.current) return;
    lastPalaceBranch.current = selectedPalace.branch;

    const majorStars = selectedPalace.stars.filter(s => s.type === 'major');
    const starDesc = majorStars.length > 0
      ? majorStars.map(s => `${starShort(s.name)}${s.siHua ? ' hóa ' + siHuaLabel(s.siHua) : ''}`).join(', ')
      : 'Cung không (mượn đối cung)';
    const role = PALACE_ROLES[selectedPalace.name] ?? '';
    const palaceVi = palaceShort(selectedPalace.name);

    const prompt = `Hãy phân tích trọng tâm cung ${palaceVi} (chủ về: ${role}); chính tinh của cung này là: ${starDesc}. Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【Định tính cung ${palaceVi}】**
**【Chủ tinh】**
**【Liên động tam phương tứ chính】**
**【Gợi ý thực tế】**`;

    sendMessage(prompt, true);
  }, [selectedPalace]); // eslint-disable-line react-hooks/exhaustive-deps

  // Phân tích phi hóa tứ hóa
  useEffect(() => {
    if (!selectedSiHua) return;
    const key = `${selectedSiHua.starName}-${selectedSiHua.siHua}-${selectedSiHua.view}`;
    if (key === lastSiHuaKey.current) return;
    lastSiHuaKey.current = key;

    const palaceOfStar = chart.palaces.find(p =>
      p.stars.some(s => s.name === selectedSiHua.starName)
    );
    const palaceName = palaceOfStar?.name;
    const viewLabel = selectedSiHua.view === 'daxian' ? 'Đại hạn' : 'Lưu niên';
    const starVi = starShort(selectedSiHua.starName);
    const shVi = siHuaLabel(selectedSiHua.siHua);
    const palaceVi = palaceName ? palaceShort(palaceName) : 'chưa xác định';

    const prompt = `Hãy phân tích ảnh hưởng phi hóa của ${starVi} hóa ${shVi} (${viewLabel}). Trình bày đúng theo các đề mục sau, giữ nguyên tiêu đề:

**【${starVi} hóa ${shVi} — ý nghĩa】**
**【Ảnh hưởng cung ${palaceVi}】**
**【Đường bay tam phương tứ chính】**
**【Ảnh hưởng vận ${viewLabel}】**
**【Gợi ý thực tế】**`;

    sendMessage(prompt, true);
  }, [selectedSiHua]); // eslint-disable-line react-hooks/exhaustive-deps

  const streamResponse = async (apiMessages: { role: 'user' | 'assistant'; content: string }[], reqFocus: TimeFocus) => {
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
        body: JSON.stringify({ chart, messages: apiMessages, focus: toFocusPayload(reqFocus) }),
      });
      const body = await assertAiResponse(res);

      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      placeholderAdded = true;

      const { text, interrupted } = await readAiStream(body, {
        onText: full => patchLast({ content: full }),
        onInterrupted: () => patchLast({ interrupted: true }),
      });
      if (!text && !interrupted) throw new AiRequestError({ kind: 'generic' });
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
      loadingRef.current = false;
    }
  };

  const sendMessage = (text: string, hidden = false, reqFocus: TimeFocus = focusRef.current) => {
    if (!text.trim() || loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    stickToBottom.current = true;

    const userMsg: Message = { role: 'user', content: text, hidden, focus: reqFocus };
    const apiMessages = toApiMessages([...messagesRef.current, userMsg]);

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    streamResponse(apiMessages, reqFocus);
  };

  // Thử lại: bỏ tin báo lỗi cùng tin người dùng đã gây lỗi rồi gửi lại
  const retryLast = () => {
    if (loadingRef.current) return;
    const list = messagesRef.current;
    const last = list[list.length - 1];
    const prevUser = list[list.length - 2];
    if (!last?.failure || prevUser?.role !== 'user') return;
    const rest = list.slice(0, -2);
    messagesRef.current = rest;
    setMessages(rest);
    sendMessage(prevUser.content, prevUser.hidden, prevUser.focus);
  };

  const handleTopicClick = (topicKey: string) => {
    if (loadingRef.current) return;
    setActiveTopic(topicKey);
    sendMessage(topicPrompt(topicKey, focusRef.current), true);
  };

  // Nút vận hạn: gửi theo đại hạn / lưu niên đang chọn (chỉ gửi khi bấm, không tự gửi khi đổi năm)
  const handleTimeClick = () => {
    if (loadingRef.current) return;
    setActiveTopic(TIME_TOPIC);
    sendMessage(timePrompt(chart, focusRef.current), true);
  };
  const timeLabel = focus.view === 'daxian' ? UX_AI.time.daxianButton : UX_AI.time.yearButton(focusYear(focus));

  const handleSend = () => {
    sendMessage(input);
  };

  const lastMsg = messages[messages.length - 1];
  const waitingFirstChunk = loading && (!lastMsg || lastMsg.role === 'user');
  const hasAssistant = messages.some(m => m.role === 'assistant');

  return (
    <div className="flex flex-col h-[min(52rem,calc(100dvh-6rem))] max-lg:min-h-[70dvh] min-h-0 min-w-0 rounded-xl overflow-hidden card-glass">

      {/* ── Chủ đề luận giải ── */}
      <div className="flex-shrink-0 px-3 pt-3 pb-2.5" style={{ borderBottom: '1px solid var(--t-border)' }}>
        <div
          role="group"
          aria-label={UX_AI.insight.topicsLabel}
          className="grid grid-cols-3 md:max-lg:grid-cols-6 gap-1.5"
        >
          {TOPICS.map(t => {
            const isActive = activeTopic === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => handleTopicClick(t.key)}
                disabled={loading}
                aria-pressed={isActive}
                className={`ai-focus min-h-[40px] px-1.5 py-1.5 text-[13px] leading-tight font-medium rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed`}
                style={{
                  background: isActive ? 'rgba(212,168,67,0.12)' : 'transparent',
                  border: `1px solid ${isActive ? 'rgba(212,168,67,0.35)' : 'var(--t-border)'}`,
                  color: isActive ? 'var(--ac-dim)' : 'var(--t-text2)',
                }}
              >
                {t.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleTimeClick}
            disabled={loading}
            aria-pressed={activeTopic === TIME_TOPIC}
            className="ai-focus col-span-full min-h-[40px] px-2 py-1.5 text-[13px] leading-tight font-medium rounded-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: activeTopic === TIME_TOPIC ? 'rgba(212,168,67,0.12)' : 'transparent',
              border: `1px ${activeTopic === TIME_TOPIC ? 'solid' : 'dashed'} ${activeTopic === TIME_TOPIC ? 'rgba(212,168,67,0.35)' : 'var(--bdr-med)'}`,
              color: activeTopic === TIME_TOPIC ? 'var(--ac-dim)' : 'var(--t-text2)',
            }}
          >
            <span aria-hidden="true" style={{ color: 'var(--t-gold)', opacity: 0.7 }}>✦ </span>
            {timeLabel}
          </button>
        </div>
      </div>

      {/* ── Tin nhắn ── */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        role="log"
        aria-live="polite"
        aria-busy={loading}
        aria-label={UX_AI.insight.answersLabel}
        className="flex-1 overflow-y-auto overscroll-contain p-3 sm:p-4 space-y-3 sm:space-y-4 min-h-0"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => {
            if (msg.role === 'user' && msg.hidden) return null;

            if (msg.role === 'user') {
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <div
                    className="max-w-[88%] min-w-0 rounded-xl px-3.5 py-2.5 text-[15px] leading-[1.7] whitespace-pre-wrap [overflow-wrap:anywhere]"
                    style={{
                      background: 'rgba(212,168,67,0.08)',
                      border: '1px solid rgba(212,168,67,0.18)',
                      color: 'var(--ac-dim)',
                    }}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              );
            }

            if (msg.failure) {
              const canRetry = msg.failure.kind === 'generic' && i === messages.length - 1;
              return (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                  <div role="alert" className="ai-error">
                    <span aria-hidden="true" style={{ color: 'var(--ac)' }}>⚠</span>
                    <span className="ai-error-text">
                      {aiFailureMessage(msg.failure, { apiMissing: VI.insight.apiMissing, generic: VI.insight.failed })}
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

            const isLastMsg = i === messages.length - 1;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div
                  className="rounded-xl px-3.5 py-3 min-w-0"
                  style={{
                    background: 'var(--t-card)',
                    border: '1px solid var(--t-border)',
                  }}
                >
                  <div
                    className="text-[12px] tracking-widest mb-2.5 flex items-center gap-1.5"
                    style={{ color: 'var(--t-faint)' }}
                  >
                    <span aria-hidden="true" style={{ color: 'var(--t-gold)', opacity: 0.5 }}>✦</span>
                    {VI.insight.title}
                    {loading && isLastMsg && (
                      <span className="ml-auto inline-flex items-center gap-1.5 text-[12px]" style={{ color: 'var(--ac-dim)' }}>
                        <span className="ai-spinner" aria-hidden="true" />
                        {VI.insight.typing}
                      </span>
                    )}
                  </div>
                  <AiMarkdown text={msg.content} streaming={loading && isLastMsg} />
                  {msg.interrupted && <p role="status" className="ai-note">{UX_AI.interrupted}</p>}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {(waitingFirstChunk || (messages.length === 0 && !loading)) && (
          <div
            role="status"
            className="flex items-center justify-center gap-2.5 py-6 text-[14px]"
            style={{ color: 'var(--t-faint)' }}
          >
            <span className="ai-spinner" aria-hidden="true" />
            {hasAssistant ? VI.insight.composing : VI.insight.generating}
          </div>
        )}
      </div>

      {/* ── Ô nhập ── */}
      <AiChatInput
        value={input}
        onChange={setInput}
        onSubmit={handleSend}
        placeholder={VI.insight.placeholder}
        ariaLabel={UX_AI.insight.inputLabel}
        submitLabel={VI.insight.ask}
        busyLabel={VI.insight.typing}
        disabled={loading}
        maxLength={6000}
        className="flex-shrink-0 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        style={{ borderTop: '1px solid var(--t-border)' }}
      />

    </div>
  );
}
